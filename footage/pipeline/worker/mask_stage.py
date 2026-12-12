"""Detect foreground characters and produce keep masks; never inpaint observations."""
import argparse
import json
from pathlib import Path
import numpy as np
import torch
from PIL import Image, ImageFilter
from transformers import AutoProcessor, AutoModelForZeroShotObjectDetection, Sam2Processor, Sam2Model


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    selection = json.loads((args.input / 'manifest.json').read_text())['frames']
    outdir = args.output / 'masks'
    outdir.mkdir(exist_ok=True)
    detector = 'IDEA-Research/grounding-dino-base'
    segmenter = 'facebook/sam2.1-hiera-large'
    revisions = json.loads(Path('/opt/experiment/versions.json').read_text())['model_revisions']
    dp = AutoProcessor.from_pretrained(detector, revision=revisions[detector])
    dm = AutoModelForZeroShotObjectDetection.from_pretrained(detector, revision=revisions[detector]).cuda().eval()
    sp = Sam2Processor.from_pretrained(segmenter, revision=revisions[segmenter])
    sm = Sam2Model.from_pretrained(segmenter, revision=revisions[segmenter]).cuda().eval()
    prompt = 'girl. bear. pig. rabbit. squirrel. hedgehog. wolf. dog. person. stroller. butterfly.'
    stats = []
    for frame in selection:
        im = Image.open(args.input / 'images' / frame['name']).convert('RGB')
        inp = dp(images=im, text=prompt, return_tensors='pt').to('cuda')
        with torch.inference_mode():
            pred = dm(**inp)
        det = dp.post_process_grounded_object_detection(pred, inp.input_ids,
                    threshold=0.3, text_threshold=0.25, target_sizes=[im.size[::-1]])[0]
        keep = np.ones((im.height, im.width), dtype=bool)
        boxes = det['boxes'].tolist()
        if boxes:
            si = sp(images=im, input_boxes=[boxes], return_tensors='pt').to('cuda')
            with torch.inference_mode():
                so = sm(**si, multimask_output=False)
            masks = sp.post_process_masks(so.pred_masks.cpu(), si['original_sizes'].cpu())[0]
            keep &= ~masks.reshape(-1, im.height, im.width).numpy().astype(bool).any(0)
        # Conservative border avoids leaving character outlines in seed points/loss.
        keep_image = Image.fromarray(np.uint8(keep) * 255).filter(ImageFilter.MinFilter(7))
        keep_image.save(outdir / (Path(frame['name']).stem + '.png'))
        overlay = np.asarray(im).copy()
        excluded = np.asarray(keep_image) < 128
        overlay[excluded] = (overlay[excluded] * .35 + np.array([255, 0, 90]) * .65).astype('uint8')
        Image.fromarray(overlay).save(outdir / (Path(frame['name']).stem + '-overlay.jpg'))
        record = {'image': frame['name'], 'boxes': len(boxes),
                  'labels': det.get('text_labels', det.get('labels')),
                  'masked_fraction': float(excluded.mean())}
        stats.append(record)
        print(record, flush=True)
    (args.output / 'masks_stats.json').write_text(json.dumps(stats, indent=2, default=str))


if __name__ == '__main__':
    main()

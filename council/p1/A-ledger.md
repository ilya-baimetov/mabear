# A — P1 original-proposal ledger

**Fact:** This maps [A's verbatim P0](../p0/A-proposal.md), rather than retroactively improving it. All six P0 files existed before this phase began. [Source](../p0/)

**Opinion:** Build a persistent, editable 3D performance system; spend the next effort on a small convincing scene, character craftsmanship and synchronized acting. Treat neural enhancement and motion extraction as bounded experiments.

**Fact:** The original did not provide a hosting-cost model, child-data compliance plan, litigation analysis or dated 90-day delivery plan. Those omissions remain visible below. [Source](../p0/A-proposal.md)

**Opinion:** The council prohibition on cloning the actual child performers applies immediately. The original's broader discussion of authorized voice work cannot override it. No identity cloning is proposed for council execution. [Source](../PROTOCOL.md)

**Fact:** Technical repository pages for HY-Motion, Audio2Face, Wan-Animate-2 and EdenLive were reopened in P1; the links identify published implementations, not measured MaBear capability. Their weight licenses, dependencies and deployment profiles still require model-specific review before use. [HY-Motion](https://github.com/Tencent-Hunyuan/HY-Motion-1.0), [Audio2Face](https://github.com/NVIDIA/Audio2Face-3D-SDK), [Wan](https://github.com/Wan-Video/Wan-Animate-2), [EdenLive](https://github.com/VAST-AI-Research/EdenLive).

**Opinion — interpretation:** In the JSON, `choice`, `rejected`, `why`, `kill_test` and `core_bet` express recommendations, not empirical facts; `confidence` is subjective judgment. `cost: SILENT` means P0 supplied no defensible monetary range, not zero cost. Experiment sizes are proposed design choices. Evidence URLs support capabilities or observations, not the recommendation's eventual success.

```json
{
  "core_bet": "Opinion: a character-specific performance library, better rigs and synchronized audio on the existing persistent 3D foundation can improve the prototype before large-scale fine-tuning or an engine replacement.",
  "rows": [
    {
      "area": "product_scope",
      "choice": "One excellent, editable 15–20-second Masha/Bear house-entrance scene with varied dialogue, mood, starting position and camera",
      "rejected": ["Expand cast and world before demonstrating expressive performance", "Treat one cherry-picked clip as generalization"],
      "why": "Opinion: variation around one complete scene tests the user's sparse-direction thesis with controllable scope.",
      "confidence": 88,
      "cost": "SILENT: P0 provides no monetary range",
      "evidence": ["../p0/A-proposal.md", "../../README.md"],
      "kill_test": "Reject the scope as proof of a generative product if changing dialogue, mood or starting position requires hand-authoring the entire scene again."
    },
    {
      "area": "world_and_assets",
      "choice": "Retain the existing persistent world; improve the house-entrance subset using reviewed references and authored assets",
      "rejected": ["Assume episode footage recovers a complete coherent world automatically", "Require original studio assets before any quality improvement"],
      "why": "Opinion: a small coherent interactive set is more useful than visually plausible geometry without functional continuity.",
      "confidence": 85,
      "cost": "SILENT: P0 provides no monetary range",
      "evidence": ["../../README.md", "https://github.com/VAST-AI-Research/TripoSG"],
      "kill_test": "Try the benchmark scene from multiple viewpoints and entry positions; abandon a generated asset if cleanup exceeds rebuilding the same bounded asset."
    },
    {
      "area": "character_models_rigs",
      "choice": "Prioritize a character technical artist for Masha's facial geometry and signature movement; use automatic generation/rigging as assistance",
      "rejected": ["Expect procedural adjustments to repair all topology limitations", "Treat an automatically skinned body as a finished performance rig"],
      "why": "Opinion: the documented source geometry limits expressions even when procedural controls work.",
      "confidence": 90,
      "cost": "SILENT: artist work not quoted",
      "evidence": ["../../docs/masha-animation-v3/face.md", "../../src/engine/assets.ts", "https://github.com/VAST-AI-Research/UniRig"],
      "kill_test": "Compare the same expression and speech sequence on the present and corrected face; stop further rig investment if independent blind review finds no meaningful improvement."
    },
    {
      "area": "motion",
      "choice": "Build reviewed character-specific performance clips with entry/exit poses, gaze and contacts; test HY-Motion and video motion recovery as starting points",
      "rejected": ["Use generic walk/run clips unchanged", "Train directly on uncorrected estimated skeletons"],
      "why": "Opinion: character style and contact correctness matter more than raw clip quantity.",
      "confidence": 85,
      "cost": "SILENT: no generation/cleanup budget estimated",
      "evidence": ["https://github.com/Tencent-Hunyuan/HY-Motion-1.0", "https://github.com/flowhmr/flowhmr", "https://zju3dv.github.io/gvhmr/"],
      "kill_test": "On matched actions, count animator cleanup time and acceptance; drop a recovery/generation path that saves no work over authored clips."
    },
    {
      "area": "behavior_direction_llm",
      "choice": "Retrieve reviewed situation/performance examples into the existing structured director before fine-tuning",
      "rejected": ["Assume personality prose alone yields executable acting", "Invent plot changes merely to make every scene busier"],
      "why": "Opinion: examples ground sparse requests in a useful acting vocabulary while keeping the child's explicit intent stable.",
      "confidence": 83,
      "cost": "SILENT: no token/serving estimate supplied",
      "evidence": ["../../src/shared/bible/characters.ts", "../../worker/direct.ts", "../p0/A-proposal.md"],
      "kill_test": "Blindly compare prompt-only and retrieved-example plans on unseen requests; drop retrieval if it adds cost without improving character-specific staging or intent preservation."
    },
    {
      "area": "rendering_realtime_vs_video_gen",
      "choice": "Keep browser 3D authoritative; test neural enhancement on the same performance as an optional export or rendering layer",
      "rejected": ["Replace persistent world state with free-form video generation", "Switch engines expecting it to fix acting", "Treat FPS claims as end-to-end latency"],
      "why": "Opinion: persistent state supports precise edits and interactions; neural enhancement deserves a bounded comparison rather than product dependence.",
      "confidence": 87,
      "cost": "SILENT: no GPU or concurrency estimate supplied",
      "evidence": ["https://github.com/VAST-AI-Research/EdenLive", "https://github.com/Wan-Video/Wan-Animate-2", "../../README.md"],
      "kill_test": "Drop enhancement if the same performance gains no clear blind preference or introduces unacceptable identity, contact, continuity, latency or cost failures."
    },
    {
      "area": "voice_tts_cloning",
      "choice": "Retain the selected stock-voice baseline while separating identity from delivery; actual child-performer cloning is excluded by council constraint",
      "rejected": ["Fix every performance to happy delivery", "Treat episode audio upload as a substitute for authorized voice provisioning", "Clone actual child performers"],
      "why": "Opinion: acted delivery can improve the scene before original-voice identity becomes a dependency; the council imposes a stricter no-cloning boundary.",
      "confidence": 88,
      "cost": "SILENT: P0 supplies no voice-rate range",
      "evidence": ["../../src/shared/speech.ts", "https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice", "../PROTOCOL.md"],
      "kill_test": "Blind RU/EN review of neutral, calling and impatient lines; change provider/delivery route if requested expression is unreliable or identity rights are not clear."
    },
    {
      "area": "lip_sync",
      "choice": "Align mouth motion to actual generated audio and compare phoneme-based visemes with mapped Audio2Face output",
      "rejected": ["Uniformly distribute text-derived mouth shapes across line duration", "Expect facial inference to repair a weak rig"],
      "why": "Opinion: speech timing and consonant closure are a concrete gap visible in the current compiler.",
      "confidence": 92,
      "cost": "SILENT: no alignment/inference budget supplied",
      "evidence": ["../../src/compiler/dialogue.ts", "https://github.com/NVIDIA/Audio2Face-3D-SDK"],
      "kill_test": "Compare RU/EN lines with pauses and bilabial closures; reject the more complex pipeline if it does not beat aligned visemes in timing and visible articulation."
    },
    {
      "area": "sfx_ambience",
      "choice": "Curated vocal reactions and foley triggered by actual motion/contact events, with a coherent ambience layer",
      "rejected": ["Decorative sounds disconnected from visible action"],
      "why": "Opinion: coordinated sound makes weight, intention and comic timing legible.",
      "confidence": 88,
      "cost": "SILENT: no library/production budget supplied",
      "evidence": ["../p0/A-proposal.md", "../../src/compiler/audioCues.ts"],
      "kill_test": "Change motion speed and seek mid-action; reject the scheduling design if footsteps or prop impacts lose synchronization."
    },
    {
      "area": "music",
      "choice": "Reusable composed or generated stems, transitions and comic accents, ducked under speech",
      "rejected": ["Treat arbitrary background audio as an acted score"],
      "why": "Opinion: musical timing should follow the performance without masking the child's dialogue.",
      "confidence": 80,
      "cost": "SILENT: no composition/provider/licensing range supplied",
      "evidence": ["../p0/A-proposal.md", "../../src/engine/audio/music.ts"],
      "kill_test": "Compare the same scene with current scoring and adaptive stems; abandon the added system if dialogue intelligibility or scene preference worsens."
    },
    {
      "area": "footage_data_extraction",
      "choice": "Create a curated searchable shot/performance collection with provenance, confidence and human correction before treating footage as training data",
      "rejected": ["Assume many hours imply clean 3D supervision", "Mix inferred motivations with directly observed actions", "Split adjacent frames across train and test"],
      "why": "Opinion: usable supervision depends on quality and coverage rather than duration alone.",
      "confidence": 92,
      "cost": "SILENT: annotation and cleanup effort not estimated",
      "evidence": ["https://zju3dv.github.io/gvhmr/", "https://github.com/flowhmr/flowhmr", "../p0/A-proposal.md"],
      "kill_test": "Annotate and recover a small representative sample; drop full-archive extraction if accepted data yield and cleanup economics are worse than targeted reference authoring."
    },
    {
      "area": "training_finetuning",
      "choice": "Delay fine-tuning until retrieval/authoring baselines expose repeatable failures and clean task-specific supervision exists",
      "rejected": ["Begin with a general Masha video model", "Train a motion model on uncorrected pose estimates"],
      "why": "Opinion: training should solve an observed bottleneck and beat a cheaper baseline on held-out episodes.",
      "confidence": 91,
      "cost": "SILENT: no training-cost range supplied",
      "evidence": ["../p0/A-proposal.md", "https://github.com/Tencent-Hunyuan/HY-Motion-1.0"],
      "kill_test": "Cancel a proposed fine-tune unless its held-out improvement exceeds retrieval or clip reuse after accounting for annotation, training and serving cost."
    },
    {
      "area": "hosting_serving_cost",
      "choice": "SILENT",
      "rejected": [],
      "why": "Fact: P0 distinguishes local playback, generated dialogue and optional GPU work but supplies no hosting plan or cost model.",
      "confidence": 0,
      "cost": "SILENT: no range or usage assumptions supplied",
      "evidence": ["../p0/A-proposal.md"],
      "kill_test": "Opinion: no economic conclusion is defensible until workload, retry rate, cache hit rate, provider rates and concurrency are specified."
    },
    {
      "area": "kids_safety_compliance",
      "choice": "SILENT",
      "rejected": [],
      "why": "Fact: P0 preserves child intent but does not specify moderation, parental consent, data retention or launch-jurisdiction requirements.",
      "confidence": 0,
      "cost": "SILENT: compliance and operations unestimated",
      "evidence": ["../p0/A-proposal.md"],
      "kill_test": "Opinion: no child-facing launch recommendation until a scoped safety/data policy and jurisdictional review exist."
    },
    {
      "area": "ip_licensing",
      "choice": "Treat Masha-specific assets and voice permissions as distinct partnership dependencies; the original omitted litigation and chain-of-title analysis",
      "rejected": ["Assume a different studio's pilot supplies Masha rights", "Assume public footage grants training or shipping rights"],
      "why": "Opinion: technical proof and authority to distribute are separate; P0's Animaccord portfolio observation is not a title opinion.",
      "confidence": 70,
      "cost": "SILENT: rights and counsel costs not estimated",
      "evidence": ["https://animaccord.com/", "../p0/A-proposal.md", "../PROTOCOL.md"],
      "kill_test": "Do not proceed to licensed public distribution if counsel cannot verify the necessary rights and permissions for the chosen materials and territories."
    },
    {
      "area": "roadmap_first_90_days",
      "choice": "First prove the complete scene, then compare authored 3D, assisted motion and neural enhancement; no dated 90-day plan in P0",
      "rejected": ["Expand breadth before a convincing editable performance", "Treat the prettiest single generated output as the benchmark"],
      "why": "Opinion: the sequence establishes fidelity, generalization and correction effort before scaling.",
      "confidence": 85,
      "cost": "SILENT: no 90-day budget or staffing estimate supplied",
      "evidence": ["../p0/A-proposal.md"],
      "kill_test": "Replan if a bounded scene cannot survive simple prompt edits without manual reauthoring; do not scale that implementation to longer episodes."
    }
  ]
}
```

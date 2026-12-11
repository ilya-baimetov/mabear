Reading [ГенИИальные_мульт_истории_от_Сбера.html](file:///Users/ilya.baimetov/Downloads/%D0%93%D0%B5%D0%BD%D0%98%D0%98%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5_%D0%BC%D1%83%D0%BB%D1%8C%D1%82_%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8_%D0%BE%D1%82_%D0%A1%D0%B1%D0%B5%D1%80%D0%B0.html), the core thesis is genuinely strong: **don't generate pixels with slow, drifting text-to-video diffusion (which killed Sora + Disney); generate staging and render deterministic 3D assets in real time.**

And your insight about having **hours of existing episodes** unlocks a huge bridge before you ever get studio Maya/3ds Max source files: instead of training a pixel generator on those videos, treat them as a **Video-to-Engine Distillation pipeline** — extracting show-accurate **behavior/comedy**, **motion**, **voice/audio**, and **lookdev/worlds** straight into MaBear's real-time Three.js engine.

Here is how you can push MaBear from "impressive tech prototype" to "wait — that actually *feels* like Masha and the Bear," ranked by impact and feasibility.

---

### 1. Behavior & Comedy Grammar (Biggest ROI, Zero Extra GPU Cost)
Right now, *"Masha is jolly and runs toward Bear's house shouting 'Bear, come out to play!'"* stages literally (`run_to` → `shout`). What makes the real series unmistakable is **show-specific comedy structure and reaction timing**, not just character shapes.

- **Mine an Episode Grammar Dataset from video:** Run shot detection (`PySceneDetect` / `TransNetV2`) + a strong multimodal VLM (`Gemini` / `Qwen2.5-VL`) across 50–100 episodes to extract structured JSON for every scene:
  - Shot sequence (`wide establish` → `Masha frantic action` → `cut to Bear deadpan 1.2s pause` → `slow facepalm` → `consequence`).
  - Character dynamics & implicit world habits (e.g., if Masha yells outside Bear's house, Bear is probably inside trying to nap/read/drink tea, freezes when he hears her, sighs, and reluctantly opens the door).
  - Exact cartoon beat durations and comedic pauses.
- **Fine-tune / RAG-ground the Director LLM on that corpus:** Train LoRA / structured few-shot examples on your BeatScript schema so a 1-sentence kid prompt automatically expands into a **3–6 beat comedic mini-scene** with anticipation, Bear's silent reaction shots, comic camera cuts, and gag payoffs — without the child having to specify any of it.
- **Why this matters for Slide 3 & Slide 9:** Even before new 3D rigs arrive, *"выполняет команду" → "характер из сценариев"* is immediately obvious in a live demo and directly proves why domain knowledge beats generic models.

---

### 2. Signature Character Motion ("Почерк героя" from Existing Footage)
Generic motion models (Mixamo, standard text-to-motion) move like adult humans — stiff and wrong for a manic 4-year-old cartoon or a 300 kg circus bear. You can mine real Masha & Bear motion from episodes in two stages:

- **Stage A — Curated Show-Extracted Clip Bank + Motion Matching (Fastest & Best Quality):**
  1. Clip 50–100 clean shots per character from episodes (Masha's arms-flailing run, tiptoe sneak, dramatic pout/stomp, joyful spin-jump, curious lean; Bear's lumbering walk, heavy resigned sigh, slow facepalm, startled jump, chair slump).
  2. Extract 3D motion from video:
     - For **Masha** (humanoid proportions): **GVHMR** or **TRAM / WHAM** (camera-aware monocular 3D human pose + root trajectory) → retarget onto your Mixamo-named skeleton with limb-length scaling.
     - For **Bear** (stylized proportions): 2D keypoints (**ViTPose** / **DWPose**) + depth-guided 3D lifting / lightweight IK retargeting onto Bear's rig.
     - For **Faces**: **SMIRK / EMOCA** on close-ups to extract real blink rhythms, brow squashes, eye-rolls, and mouth overshoot curves.
  3. Replace pure math curves in `src/engine/motion/verbs/` with **Motion Matching + Inertial Blending** (tiny in JS/TS) plus a **cartoon timing pass** (anticipation frames, overshoot/settle springs, squash-and-stretch on landings).
  - *Why this beats generic generative motion for a prototype:* 40–60 show-extracted core acting clips blended with physics & IK look **dramatically** closer to the TV show than any off-the-shelf text-to-motion model.

- **Stage B — Character-Conditioned Generative Motion (When Scaling):**
  - Once you have a few hours of cleaned Masha/Bear motion tracks paired with VLM action+emotion labels, fine-tune a lightweight real-time motion model (**CAMDM**, **MoMask**, or a **Motion Style Transfer** adapter) conditioned on `(character, emotion, trajectory)` so novel actions inherit Masha's bounce or Bear's weight automatically.

---

### 3. Voices, Audio-Driven Lip-Sync & Show Soundscape (Half the Perceived Magic)
In blind parent/kid tests (Slide 9: *≥60% "как у студии"*), **audio does ~50% of the heavy lifting**:

- **Mine clean audio stems from episodes:**
  - Run **Demucs** / **Mel-Band Roformer** to separate `(vocals, music, SFX)`.
  - Run **WhisperX + PyAnnote** diarization on the vocal stem:
    - **Masha voice:** Collect clean emotion-labeled clips (excited, giggling, pouting, shouting, curious) and fine-tune an expressive low-latency Russian TTS model (**CosyVoice 2**, **Fish Speech**, **F5-TTS**, or **SaluteSpeech/GigaAM** for Sber) with explicit emotion/prosody tags.
    - **Bear & Wolves:** Bear never speaks words! You don't even need TTS for him — harvesting a **100-clip emotion-indexed library of real Bear grunts, sighs, hums, laughs, and groans** (and Wolves' howls/whimpers) will sound 100% studio-authentic at zero inference cost.
    - **Cartoon Musical Stings & Foley:** Extract/synthesize the show's signature rhythmic cues (pizzicato sneaking strings, playful balalaika/accordion phrases, comedic bassoon fails) tied to beat transitions.
- **Audio-to-Blendshape Lip-Sync (Replacing Text-to-Viseme Rules):**
  - Drive Masha's jaw, lips, cheeks, and brow accents directly from the generated audio waveform via a lightweight **Audio-to-Blendshape** model (**Audio2Face-3D** / ONNX **HuBERT → 52 ARKit blendshapes**). That adds natural Russian vowel shapes, syllable emphasis, brow bounces, and realistic giggling mouth motion in real time.

---

### 4. World & Character Visuals — Including Where Spark (`@sparkjsdev/spark`) Actually Fits
Your current procedural + `.glb` world is super interactive and deterministic, and you can jump several fidelity tiers without losing interactivity:

- **Hybrid Spark 3DGS + Interactive Mesh Playspace:**
  - Use **Spark (`@sparkjsdev/spark`)** inside your existing Three.js `WebGLRenderer` for **reconstructed 3D Gaussian Splat backdrops** (distant forest tree wall, yard perimeter foliage, house interior background clutter/walls) reconstructed from episode panning shots via **VGGT / MASt3R / COLMAP → 3DGS (`.spz`)**.
  - Keep the **playable foreground** (ground plane, interactive `door`, `fridge`, `oven`, `cupboard`, `bench`, `table`, `samovar`, props, and rigged `.glb` characters) as depth-composited meshes with shadow catchers and exact Rapier colliders.
  - This gives you painterly, show-accurate Russian forest & cabin atmosphere at 60 fps without manually modeling thousands of props.
- **Stylized Cartoon Lookdev (Often Bigger Impact Than Polycount):**
  - Sample episode frames to build an exact **episode color-grading LUT**, warm subsurface scattering on Masha's face/ears, soft Fresnel rim lighting, stylized fur shell/normal shading on Bear (instead of smooth plastic), and painted wood/fabric textures decomposed from episode stills (`SAM2` + albedo/normal extraction).
- **Upgraded Base Character Sculpts:**
  - Feed clean multi-angle episode stills (front, 3/4, side) into **Hunyuan3D 2.0 / TRELLIS / TripoSG** to produce closer proportions/silhouettes for Masha & Bear, then bake into your existing Meshopt `.glb` + bone rig pipeline.

---

### 5. Two Product / Demo "Secret Weapons" for the Sber Workshop
Looking directly at Slides 2, 8, and 9 of your deck:

1. **Voice-First Kid Directing ("Нажми и расскажи"):**
   - Slide 2 & Slide 7 stress that 5–6 year olds invent stories *by voice* before they can type. Adding a big Push-to-Talk mic button (streaming Russian ASR → Series-Tuned Director → instant 3D playback in ~2–3s) makes a live 90-minute workshop demo feel magical.
2. **Optional 1-Click "HD Cartoon Render" (Hybrid 3D + Structure-Locked V2V):**
   - Keep **Three.js real-time** as the instant interactive directing & scrubbing loop.
   - Add an optional **"Сделать как в мультике" (Shareable HD Export)** button that takes your rendered 3D frames + exact depth/normal/optical-flow/segmentation passes and runs a fast, strictly geometry-locked **Video-to-Video stylizer** (e.g., Wan2.1 / Cosmos / Kandinsky V2V + ControlNet + Masha/Bear identity LoRA).
   - Because your 3D engine already solved layout, physics, lip-sync, camera, and continuity, V2V *cannot* hallucinate extra limbs or drift characters — it just paints cinema-grade fur, cloth, lighting, and hair over your deterministic animation.
3. **A 60-Second "Horizon 2" Live Mode ("Поговори с Машей"):**
   - Wire a realtime voice API into your existing Three.js stage so a child (or exec in the workshop) can speak to Masha live, watch her look at the camera, walk over, react emotionally, answer in voice, and trigger yard actions — proving Slide 8 (*"От мульт-историй — к живому миру героев"*) right inside the same engine.

---

### Suggested Order of Attack (Highest "Wow" per Week)
If you want the fastest visible leap over what you already deployed today:
1. **Director Comedy Expansion + Voice-First Input + Expressive Audio** (Masha voice + Bear real grunt bank + reaction cuts + cartoon stings) — instantly transforms the *soul* of the scenes.
2. **Episode Video-to-Motion Bank + Cartoon Timing Curves + Audio-Driven Lip-Sync** — eliminates the "generic procedural walk" feel on the top 15–20 actions.
3. **Cartoon Lookdev + Hybrid Spark 3DGS Forest/Interior Backdrops** — jumps visual likeness dramatically while keeping 60 fps WebGL and Rapier physics intact.
4. **Optional 1-Click Structure-Locked V2V "Cartoon Polish" Export** — bridges the last visual gap when sharing a finished clip with family.

Which of these layers sounds most exciting to prototype first — **mining motion/behavior from episodes**, **hybrid Spark 3DGS world + lookdev**, **voice-first + expressive audio/lip-sync**, or **the Series-Tuned Director**?

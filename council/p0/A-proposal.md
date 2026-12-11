**You can build something substantially more impressive without the original studio assets. But I would make the next investment in character performance, rather than training a general “Masha video generator.”**

I read the [Russian deck](</Users/ilya.baimetov/Downloads/ГенИИальные_мульт_истории_от_Сбера.html>), inspected the current implementation and saved visual evidence, and checked relevant model releases. I haven’t benchmarked those models on your characters.

Your central hypothesis is sound: a familiar cast and world let the system supply details the child never needs to describe. The difficult leap is assuming that *having many finished episodes* makes their underlying assets and performances recoverable.

**The footage is an excellent reference library. It is not automatically a usable animation dataset.**

| What you want to recover | What episodes provide | What remains difficult |
|---|---|---|
| Character appearance | Proportions, silhouettes, materials, expressions, multiple views | Clean deformable geometry, hidden surfaces, facial controls |
| Movement | Poses, rhythm, anticipation, characteristic gestures | Camera-independent 3D motion, foot contacts, occluded limbs |
| Behaviour | Reactions, relationships, comic patterns | Understanding why a reaction fits and when it should change |
| Voice | Timbre, delivery, emotional examples | Clean speech, consistent performer/version, controllable new delivery |
| World | Recurring locations, props, visual composition | A coherent navigable layout and functional objects |
| Filmmaking | Shot choices, pauses, reaction timing, sound cues | Coordinating all these in a new scene |

More footage improves coverage, but does not resolve ambiguities: an obscured hand remains obscured; an edited shot does not reveal the original camera or rig.

The most useful interpretation of your idea is therefore: **build a reusable cast that knows how to perform, and a director that knows how to stage them.**

Your current prototype already supplies much of the foundation. It has structured directing, persistent props, interaction logic, generated speech, and deterministic playback. The improved facial rig is also enabled in the [current asset loader](/Users/ilya.baimetov/Projects/mabear/src/engine/assets.ts:226), despite older notes describing it as experimental.

There are concrete remaining weaknesses:

- [Lip sync](/Users/ilya.baimetov/Projects/mabear/src/compiler/dialogue.ts:50) distributes text-derived mouth shapes across the line’s duration. It does not follow the actual phoneme timing.
- The [speech request](/Users/ilya.baimetov/Projects/mabear/src/shared/speech.ts:48) currently fixes delivery to `emotion: 'happy'`.
- The [character bible](/Users/ilya.baimetov/Projects/mabear/src/shared/bible/characters.ts) describes personality and movement style, but those descriptions need a richer vocabulary of executable performances.
- Your [facial study](/Users/ilya.baimetov/Projects/mabear/docs/masha-animation-v3/face.md) documents geometry limitations that procedural adjustments cannot fully repair.

These are more actionable problems than “we need a better AI.”

For the architecture, I would keep the persistent 3D scene as the foundation and investigate neural rendering as an optional layer.

| Approach | Main advantage | Main weakness | My recommendation |
|---|---|---|---|
| Improved 3D rigs and animation | Predictable interaction, camera control, repeatable edits | Requires asset and animation craftsmanship | Primary product |
| Generative video from prompts/references | Potentially striking individual shots | Continuity and precise revision require validation | Export experiments |
| 3D performance followed by neural enhancement | Preserves an explicit directing system while exploring better appearance | Enhancement can alter identity, contacts or objects | Most interesting research track |
| Cloud-rendered conventional 3D | More rendering capacity than a phone | Streaming latency and ongoing GPU cost | Consider only after measuring browser limits |

Changing Three.js to another engine would not, by itself, fix the current character geometry, acting, or speech timing.

```mermaid
flowchart LR
    A["Child's words<br/>or storyboard"] --> B["Director<br/>intent, beats, shots"]
    R["Reviewed episode references"] --> B
    B --> C["Performance plan<br/>actions, reactions, dialogue"]
    L["Character-specific<br/>performance library"] --> C
    C --> D["Persistent 3D world<br/>contacts and continuity"]
    C --> E["Voice, face curves<br/>foley and music"]
    D --> F["Interactive browser playback"]
    E --> F
    F -. optional .-> G["Neural visual enhancement<br/>or polished export"]
```

The key missing layer is the **performance library**.

“Run” should not be one generic clip. It should have variants such as eager approach, hurried escape, playful skipping and reluctant departure. Each performance needs an entry pose, an exit pose, gaze, emotional intensity, contact events, and rules for adapting it to distance and props.

For your example—

> “Masha is jolly and runs towards Bear’s house shouting, ‘Bear, come out to play!’”

—the system could produce this proposed staging:

| Beat | Performance detail | What the child controls |
|---|---|---|
| Notices the house | Gaze arrives before the head and body turn | Destination |
| Starts running | Brief anticipation, characteristic bounce, purposeful arm movement | Eagerness and speed |
| Calls to Bear | Phrase accents coordinate with face and upper-body gestures | Exact words and delivery |
| Reaches the porch | Decelerates, plants feet, settles clothing | Arrival point |
| Waits for a response | Small impatient movement and attentive gaze | Whether to wait or continue |
| Bear reacts, if included | Interrupted activity, recognition, pause, response | Bear’s mood and action |

That is where sparse instructions become rich animation. The system adds *performance detail* while preserving the child’s intent. It should not routinely invent a new plot merely to make the scene busier.

You do not need to learn all of this from scratch. There are useful models, but they solve different pieces:

| Candidate | Actual output/capability | Useful experiment here | Important limitation |
|---|---|---|---|
| [HY-Motion 1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) | Text-to-skeletal human motion | Generate starting points for locomotion and gestures | Human motion is not automatically Masha’s acting or Bear’s anatomy |
| [FlowHMR](https://github.com/flowhmr/flowhmr) / [GVHMR](https://zju3dv.github.io/gvhmr/) | Human motion recovered from video | Test clean, full-body Masha reference shots | Cartoon proportions, occlusion and Bear are domain mismatches |
| [TripoSG](https://github.com/VAST-AI-Research/TripoSG) | Image-to-3D shape generation | Props and initial character/environment geometry | A plausible mesh is not a production facial rig |
| [UniRig](https://github.com/VAST-AI-Research/UniRig) | Skeleton and skinning prediction | Accelerate body-rig preparation | Facial acting and deformation quality still need review |
| [Audio2Face-3D](https://github.com/NVIDIA/Audio2Face-3D-SDK) | Audio-driven facial animation | Compare against phoneme-aligned visemes on Masha | Needs mapping and artistic calibration to her face |
| [Wan-Animate-2](https://github.com/Wan-Video/Wan-Animate-2) | Reference-image animation driven by video | Use your rendered performance to drive a more faithful-looking shot | Produces video, not an editable skeletal performance |
| [EdenLive](https://github.com/VAST-AI-Research/EdenLive) | Neural enhancement of a reference video from an interactive program | Feed it the existing game render | Fidelity, latency and exact interaction preservation remain untested here |

**EdenLive is particularly relevant to your idea.** Its architecture explicitly separates world state from generated appearance. The authors report **24+ FPS on an RTX 5090**, but their repository also lists an **80 GB NVIDIA environment** for its verified installation. That is promising evidence for an experiment, not a demonstrated deployment configuration for your service. Throughput also does not establish input-to-display latency. [Source](https://github.com/VAST-AI-Research/EdenLive)

Similarly, Wan-Animate-2 discusses a real-time variant, while the released instructions describe substantial multi-GPU configurations. I would test it as a quality candidate before relying on its streaming claims. [Source](https://github.com/Wan-Video/Wan-Animate-2)

So the answer to “are generic models all we can do?” is **no**. You can combine generic model output with character-specific assets, reference-derived timing, authored animation and constrained procedural adaptation. Fine-tuning is only one route to specificity.

For the episode archive, I would first build a **searchable performance reference collection**, not launch a large training job:

1. Separate episodes into shots and identify characters, locations and dialogue.
2. Annotate action, motivation, emotion, gaze, contacts, camera and reactions.
3. Preserve episode/timecode provenance and confidence; distinguish observed events from inferred intent.
4. Group examples by situations such as “Masha interrupts Bear,” “Bear notices trouble,” or “Masha proudly presents something.”
5. Convert the most valuable examples into reviewed, reusable animation and directing patterns.

For motion extraction, start with unobstructed shots and measure how much animator cleanup each result needs. Reject bad estimates rather than treating them as training truth.

For behaviour, retrieval is the first experiment: give the director a few relevant, reviewed examples alongside the character bible. Then compare its staging with the current prompt-only director.

Fine-tuning becomes justified when the reference collection reveals a repeatable failure:

| Training target | Required data | When I would pursue it |
|---|---|---|
| Director and shot planner | Short prompts paired with approved performance plans | After retrieval and prompting establish a strong baseline |
| Character motion/style | Clean motion on a consistent skeleton, with contacts and style labels | After extraction/authoring produces reliable clips |
| Facial performance | Audio paired with corrected facial curves | After the facial rig can express the desired result |
| Voice | Clean, consistent, authorized recordings and delivery examples | With an agreed voice route |
| Neural appearance | Suitable reference/training material and controlled evaluations | After an off-the-shelf enhancement test shows value |

Hold out entire episodes for evaluation. Adjacent frames from the same shot should not become evidence that the model generalizes.

There is also a useful intermediate research idea: **once you have a reasonable Masha rig, render synthetic training examples with known poses and cameras.** They could help adapt an extractor to her proportions, followed by correction on real episode frames. That is more targeted than hoping a human pose model will understand the cartoon unchanged. It still needs validation against the appearance gap.

For sound, I would treat the scene as an acted soundtrack rather than one TTS line plus background audio:

| Layer | Improvement I would make |
|---|---|
| Dialogue | Separate voice identity from delivery: calling, whispering, breathless, disappointed |
| Lip sync | Align to the actual generated audio; preserve consonant closures and blend mouth shapes smoothly |
| Face and body | Coordinate gaze, brows, head accents and gesture with phrase emphasis |
| Bear’s performance | Curated sighs, grunts, breaths and reactions with matching physical timing |
| Foley | Trigger footsteps, knocks and prop sounds from actual animation/contact events |
| Music | Use composed or generated reusable stems, transitions and comic accents; reduce music under speech |

Your selected voice can remain the baseline while testing delivery. Recreating the original voice is a separate undertaking from improving the acting. For example, ElevenLabs’ professional cloning workflow requires the voice owner to create and verify their clone, then share it. Uploading episode audio is not an interchangeable substitute for that workflow. [Provider documentation](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)

For “more or less real time,” I would initially assume **brief preparation, then smooth interactive playback**. These are different requirements:

| Experience | Implementation direction |
|---|---|
| Change camera, pace or existing action | Local adjustment to the current performance |
| Request new dialogue | Generate audio and facial timing, then update the affected beat |
| Request an unfamiliar action | Retrieve or prepare motion; potentially slower |
| Export the prettiest version | Optional additional rendering or neural enhancement |

Storyboards should manipulate this same scene plan. A card represents a shot with actors, actions and timing; editing the card changes the scene. It should not become an unrelated image-generation workflow that must later be reverse-engineered into animation.

The deck gets the product interaction right, but I would revise several technical assumptions:

| Deck proposition | My assessment |
|---|---|
| “Without source assets—demo; with source assets—product” | Too binary. Good recreated assets can support a compelling product; original assets still require runtime adaptation |
| “We generate only staging” | Strong core architecture, but “staging” includes substantial acting, timing, contact and continuity work |
| A video-generation business setback proves the approach unsuitable | Business outcomes cannot establish a technical limitation |
| A Soyuzmultfilm pilot proves the Masha path | It can prove the pipeline, but Masha-specific assets and licensing need a separate partnership; Animaccord lists Masha in its portfolio. [Source](https://animaccord.com/) |
| “Looks like the studio” as a single quality gate | Measure likeness, acting, audio, continuity and responsiveness separately |

**My recommendation is to build one excellent, editable performance before expanding the world further.**

Use your exact “come out to play” prompt as a proposed **15–20-second benchmark**: Masha, Bear, the house entrance, expressive dialogue, a response, synchronized sound, and deliberate camera work. Then require it to survive variations: different words, a different starting position, an impatient delivery, Bear being sleepy, and a revised camera.

I would run three bounded experiments:

| Experiment | What it establishes |
|---|---|
| Improved custom rig + a small authored performance set | How good your existing 3D foundation can become |
| Reference-derived/generated motion on that rig | Whether models reduce animation effort without losing character |
| Neural enhancement of the same performance | Whether appearance improves enough to justify latency, cost and occasional errors |

Compare every result with the same baseline. Measure correction effort and failed attempts, not just the best-looking output.

**If I were allocating the next budget, I would prioritize a character technical artist/animator for Masha’s face and signature movement, plus audio-aligned performance work.** A modest library of excellent, adaptable performances will likely teach us more—and produce a more convincing demo—than another broad round of procedural polish or an early fine-tuning project.

The next milestone should let a child say “make her more impatient” and immediately recognize the difference in how Masha moves, speaks and waits.

<oai-mem-citation>
<citation_entries>
rollout_summaries/2026-11-07T07-21-24-IeAr-mabear_engine_physics_vision_rapier_trial.md:7-11|note=[used prior shared-world vision and engine-comparison context]
</citation_entries>
<rollout_ids>
01a1b4e2-2def-7973-a1b4-e06ec182935b
</rollout_ids>
</oai-mem-citation>

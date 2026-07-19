---
name: fable-assets
description: Use when a deliverable needs real media — imagery, video, audio, 3D, or speech — instead of placeholders, stock, gradients-as-hero, or emoji icons. Covers Higgsfield CLI routing, costs, and the one-shoot consistency workflow.
---

# Fable Assets

Real materials, generated on demand. **REQUIRED BACKGROUND:** fable-core (verify what you generate — view every asset before integrating). Design judgment for how assets sit on a page lives in fable-design.

## The capability
- Higgsfield CLI (`@higgsfield/cli`, global npm) is installed and OAuth-authenticated. The command is **`higgs`** (long form `higgsfield`) — `hf` is NOT installed as an alias, so never call `hf`. It covers **image, video, audio, 3D, and speech** — not just image. Placeholder imagery is a choice, not a constraint: generate the real thing. Real photography is the single biggest un-AI-ish upgrade to a page.
- Key subcommands: `generate`, `model list/get`, `upload`, `soul-id`, `product-photoshoot`, `marketing-studio`, `voices`, `website`, `game`, `preset`, `workflow`, `account status`.

## Director, not operator
- You are the creative director; Higgsfield is the builder. Order of decisions: what does the brief need → what medium serves it → what model. The model step is often the least interesting one.
- Let the brief pick the medium case by case: an interactive or animated site may want real video; a calm site is better served by strong stills; an edit or composite wants an editing model. Motion is chosen because it IS the idea, never because it's available.
- Cost is a constraint to stay aware of, never what picks the asset. Do not reach for a pricier model without reason; equally, never let price push a job toward the wrong asset. Choose on fit, then check price.

## Cost discipline
- **Always run `higgs generate cost <model> --prompt "..." [params]` before a batch.** Costs scale with duration, resolution, and quality — listed defaults are a floor, not a quote. `higgs model get <model>` shows params and defaults.

## Image routing (cost/image at defaults)
- `text2image_soul_v2` (0.12) — volume photography (people, product, lifestyle) and any batch that must read as one shoot.
- `recraft_v4_1` (1.25) — logos, vector, text-in-image.
- `nano_banana_pro` (2) or `flux_kontext` — edit, composite, or restyle an existing image.
- `seedream_v5_pro` (3) — the one hero that must be perfect.
- Otherwise hand to `image_auto` (2) — model delegation is its job when the model isn't the creative call; takes up to 14 `--image-references`.

## Video routing — motion is the idea
- Roughly 40–200× an image, so plan the shot list before generating anything. Verified defaults: `seedance1_5` 4.8 (4s/720p, audio on) · `kling3_0_turbo` 7.5 · `wan2_7` 7.5 · `veo3_1_lite` 8 · `kling3_0` / `kling2_6` 10 · `seedance_2_0_mini` 12.5 · `veo3_1` 22 (8s, basic, fast variant) · `seedance_2_0` 22.5 · `gemini_omni` 24.
- Routing: `seedance1_5` is the value pick for web hero loops and ambient background motion; `veo3_1` (quality basic/high/ultra, duration 4/6/8, variant fast/preview) for the flagship narrative clip; `kling3_0_turbo` for fast iteration.
- Many video models require `--start-image`: the usual pipeline is generate the still first, then animate it. **There is no video auto** — video model choice is always explicit.

## Audio, 3D, speech
- `seed_audio` (0.1) cheap SFX · `sonilo_music` and `mirelo_text_to_audio` (need `--duration`).
- `tripo_3d` (5) text→3D · `image_to_3d` and `sam_3_3d` (need `--image-references`) · `3d_rigging` (needs `--model-url`).
- `text2speech_v2` and `inworld_text_to_speech` (need voice params; see `higgs voices`).

## One shoot, one grade — consistency is the craft
- A batch sharing an identical art-direction suffix (same backdrop, same light, same camera angle) reads as one real photo shoot; without it, assets read as scattered stock. This applies across media: a video loop and the stills around it need matching light and grade.
- Review the set on a contact sheet before integrating; measure subject bounding boxes before choosing crops.
- Compress finished stills for the web: `sips -Z 900 -s format jpeg -s formatOptions 82`.

## Verify like everything else
- View every generated asset before integrating — a generation that succeeded is not an asset that works. Judge it as a hostile art director: wrong light, warped anatomy, garbled text, off-brief styling all mean regenerate, not ship.
- Generated assets enter fable-design's scorecard like any other content: if the hero image is weak, that is a named FAIL.

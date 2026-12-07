# TRIPLE-LOCK v1: Milo's Rain Lantern — 3 scenes × 5s, seed 424242, 9:16 24fps, 1 voice, 1 style, 3-frame carry-over

[![make.fun bounty](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/muhamadyusufseptian6-lab/makefun-u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/muhamadyusufseptian6-lab/makefun-u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A repeatable formula for AI animation video that locks one character, one sound,
and one look across every scene — then applies itself scene by scene to
*Milo the Orange Cat and the Rain Lantern*.

## The formula (what `main.ts` writes)

**TRIPLE-LOCK v1** — three locks, one seed, one voice, one style:

1. **Character lock** — a verbatim character sheet (Milo: small orange tabby, big
   green eyes, blue knitted scarf, short tail) + fixed seed `424242` + reference
   image `milo-ref.png` + FaceID, carried into every scene.
2. **Sound lock** — rain bed at −18 dB, piano at 72 BPM, Milo's meow from the same
   voice file (`Milo-Warm`) in every scene.
3. **Quality lock** — 9:16, 24 fps, 1080×1920, one Pixar-style 3D look, 4300 K color
   temperature, motion set to slow only.

Prompt template (motion only — never redescribe Milo):
`[slow dolly in] + [slow pace] + [Milo ACTION] + [rain/sparkles motion] + [Pixar-style 3D, soft warm light]`

Tool chain: ComfyUI stills (IPAdapter FaceID, seed 424242) → Kling
image-to-video, 5 s per clip → ElevenLabs voice Milo-Warm → CapCut edit.

Milo × 3 (15 s): S1 walks in the rain, lantern unlit, track left. S2 lantern
lights gold, rain turns to sparkles, slow push-in. S3 shares the light under one
big umbrella, friends join, crane up.

Carry-over: the last 3 frames of each scene become the next scene's first-frame
reference; if Milo drifts, redo that scene only, seed unchanged.

## Run

```sh
node main.ts
# writes entry.txt (957 chars) to /output/entry.txt (or ./output/entry.txt locally)
```

Deterministic: two runs produce byte-identical output (stdlib only, no random,
no clock, no network).

## Bounty

[Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Referral: 515temp1

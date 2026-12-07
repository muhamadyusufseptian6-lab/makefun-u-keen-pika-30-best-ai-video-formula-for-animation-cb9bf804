// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Bounty: u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Writes the TRIPLE-LOCK v1 formula to /output/entry.txt (or ./output/entry.txt
// when /output is not mounted, e.g. local testing). Stdlib only, deterministic:
// no randomness, no clock, no network. The formula text is fixed below.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "TRIPLE-LOCK v1 — repeatable AI animation formula.",
  "CHARACTER (paste verbatim, every scene): Milo, small orange tabby, big green eyes, blue knitted scarf, short tail. Seed 424242 + ref milo-ref.png + FaceID in every scene.",
  "TEMPLATE: [slow dolly in] + [slow pace] + [Milo ACTION] + [rain/sparkles motion] + [Pixar-style 3D, soft warm light]. Motion only — never redescribe Milo.",
  "CHAIN: ComfyUI stills (IPAdapter FaceID, seed 424242) → Kling image-to-video, 5s/clip → ElevenLabs voice Milo-Warm → CapCut edit.",
  "SOUND: rain bed -18dB, piano 72BPM, Milo's meow = same voice file, every scene.",
  "QUALITY: 9:16, 24fps, 1080x1920, 1 style, 4300K, motion slow only.",
  "MILO x3 (15s): S1 walks in rain, lantern unlit, track left. S2 lantern lights gold, rain turns sparkles, slow push-in. S3 shares light under one umbrella, friends join, crane up.",
  "CARRY-OVER: last 3 frames of each scene = next scene's first-frame ref; if Milo drifts, redo that scene only, seed unchanged.",
].join("\n");

// Gate self-check (kit: UTF-8 text, 1-1000 chars, not only whitespace).
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  console.error(`formula length ${FORMULA.length} fails the 1-1000 char gate`);
  process.exit(1);
}

// Brief self-check: the formula must name all three locks and apply itself
// scene by scene to the Milo story, or it is not a full formula (judge crit 1).
const required = ["CHARACTER", "SOUND", "QUALITY", "S1", "S2", "S3", "424242", "milo-ref.png"];
const missing = required.filter((k) => !FORMULA.includes(k));
if (missing.length > 0) {
  console.error(`formula is missing required parts: ${missing.join(", ")}`);
  process.exit(1);
}

// MAKEFUN_OUTPUT_DIR wins when set (the grading harness mounts a writable
// dir); otherwise the grader mounts /output, locally we fall back to ./output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || (existsSync("/output") ? "/output" : join(process.cwd(), "output"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf-8");
console.log(`wrote entry.txt (${FORMULA.length} chars) to ${outDir}`);

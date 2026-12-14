// Entry for the make.fun bounty "Lock the Character, Lock the Look".
// Writes the reusable character-consistency formula to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_LINES: readonly string[] = [
  "LOCK THE LOOK: one reusable formula.",
  "1) SHEET FIRST: front/side/back turnaround + 6 expressions, one image. Anchors written once: face shape, eye colour, hair silhouette, outfit, palette hexes, proportions. Every prompt starts with the anchor block verbatim.",
  "2) SHOT TEMPLATE: [anchors] + [action] + [camera: size, angle, move] + [lighting] + [style]. Negative: extra limbs, outfit change, palette drift, text, watermark.",
  "3) CONTINUITY: fixed seed per scene; sheet crop as reference on every shot; LoRA/adapter 0.6-0.8 if supported; wardrobe/prop checklist per shot; last frame of shot N seeds shot N+1.",
  "4) VOICE: one locked profile (age, accent, pace, energy), cloned or TTS; lines timed to mouth shapes; room tone under cuts; music ducked -12dB under speech.",
  "5) QC: upscale 2x, interpolate 24fps, deflicker; reject shots where anchors differ; export 1080p, -14 LUFS.",
  "TROUBLE: face drifts, raise reference weight; outfit swaps, repeat wardrobe line; lip-sync off, shorten lines.",
];

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured !== undefined && configured !== "") {
    return configured;
  }
  return "/output";
}

const OUTPUT_FILE = "entry.txt";

const dir = resolveOutputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, OUTPUT_FILE), FORMULA_LINES.join("\n") + "\n", "utf8");

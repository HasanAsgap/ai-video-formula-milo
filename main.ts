// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Entrypoint: writes the 982-character formula to /output/entry.txt.
// The formula is one prompt template, the tool chain, three locks
// (character, sound, quality), a 5-step workflow, and the scene-by-scene
// application to "Milo the Orange Cat and the Rain Lantern" (3 scenes).
// Deterministic: no randomness, no clock, no network — same bytes every run.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_LINES: string[] = [
  "FORMULA VIDEO AI: MILO",
  "TEMPLATE: [KARAKTER]+[AKSI]+[TEMPAT]+[CAHAYA]+[GERAKAN]+[SUARA]; salin verbatim, ubah AKSI+SUASANA.",
  "TOOLS: Midjourney still; Kling video; ElevenLabs voice; CapCut.",
  "KUNCI KARAKTER: Milo, kucing tabby oranye kecil, mata hijau besar, syal rajut biru; seed 48151623 tetap; ref image frame-1 tiap scene; negatif: tanpa teks/garis.",
  "KUNCI SUARA: 1 voice hangat Milo (pitch +2, speed 0.95); hujan -18dB; piano 60BPM -24dB; meow sama tiap scene.",
  "KUNCI KUALITAS: 768x1360 9:16 24fps, Pixar-style 3D, soft warm lighting, motion 0.35, push-in 1.2x.",
  "WORKFLOW: 1 Sheet+seed 2 Still 3 Image-to-video 4 Voice+SFX+musik 5 Frame akhir = awal scene berikut.",
  "SCENE 1: Milo jalan sendiri di gerimis, lentera padam; hujan -18dB, piano pelan.",
  "SCENE 2: Lentera menyala emas hangat, hujan jadi kilau; meow hangat, musik +3dB.",
  "SCENE 3: Milo berbagi cahaya di bawah payung besar bersama teman; semua lock sama.",
  "CARRY-OVER: Frame akhir N = ref N+1; seed, sheet, voice, style tak berubah.",
];

const ENTRY: string = FORMULA_LINES.join("\n");

function fail(reason: string): never {
  console.error(`entry invalid: ${reason}`);
  process.exit(1);
}

// Gate (kit RULES.txt): entry.txt is UTF-8 text of 1-1000 characters, not
// only white space. Code points are counted, so multi-byte characters count once.
const charCount: number = [...ENTRY].length;
if (charCount < 1 || charCount > 1000) {
  fail(`entry must be 1-1000 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only white space");
}
if (FORMULA_LINES.length !== 11) {
  fail(`entry must hold 11 formula lines, got ${FORMULA_LINES.length}`);
}

// Revision (fix session): validate every line — no empty line, no carriage
// return, no trailing whitespace. A stray CR or trailing space would silently
// change the character count and break byte-identical grading.
for (let i = 0; i < FORMULA_LINES.length; i++) {
  const line = FORMULA_LINES[i];
  if (line.length === 0) fail(`line ${i + 1} is empty`);
  if (line.includes("\r")) fail(`line ${i + 1} contains a carriage return`);
  if (line !== line.trimEnd()) fail(`line ${i + 1} has trailing whitespace`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target: string = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip: string = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  fail("read-back mismatch: entry.txt differs from the formula");
}
if (Buffer.byteLength(roundTrip, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  fail("read-back byte length mismatch");
}

const digest: string = createHash("sha256").update(ENTRY, "utf8").digest("hex");
console.log(`wrote ${charCount} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${target}`);
console.log(`sha256 ${digest}`);

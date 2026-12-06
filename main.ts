// Best AI Video Formula for Animation — Lock Character, Sound & Quality.
// Entrypoint: writes the formula text to /output/entry.txt (UTF-8, 1-1000 chars).
// The formula is a compact, repeatable recipe: one prompt template, the tool
// chain, three locks (character, sound, quality), a 5-step workflow, and the
// scene-by-scene application to "Milo the Orange Cat and the Rain Lantern".
// No randomness, no clock, no network: every run writes the same bytes.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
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

const ENTRY: string = LINES.join("\n");

function abort(reason: string): never {
  console.error(`entry invalid: ${reason}`);
  process.exit(1);
}

// Gate (kit RULES.txt): entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Count code points, so multi-byte characters count once.
// This formula is written to 982 characters, leaving 18 of headroom.
const charCount: number = [...ENTRY].length;
if (charCount < 1 || charCount > 1000) {
  abort(`entry must be 1-1000 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  abort("entry must not be only white space");
}
if (LINES.length !== 11) {
  abort(`entry must hold 11 formula lines, got ${LINES.length}`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target: string = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip: string = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  abort("read-back mismatch: entry.txt differs from the formula");
}

const digest: string = createHash("sha256").update(ENTRY, "utf8").digest("hex");
console.log(`wrote ${charCount} chars (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${target}`);
console.log(`sha256 ${digest}`);

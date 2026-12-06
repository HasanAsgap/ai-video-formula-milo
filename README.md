# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![Bounty](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/HasanAsgap/ai-video-formula-milo/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/HasanAsgap/ai-video-formula-milo/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entri untuk lomba [Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) di make.fun.

## Formula

Satu resep padat yang bisa diulang kreator lain besok pagi: template prompt,
rantai tool, tiga kunci pengunci (karakter, suara, kualitas), workflow 5 langkah,
dan penerapan scene-by-scene ke cerita "Milo the Orange Cat and the Rain Lantern"
(3 scene, 9:16, 24fps, Pixar-style 3D, soft warm lighting).

- **Kunci karakter:** character sheet Milo (kucing tabby oranye kecil, mata hijau
  besar, syal rajut biru) + seed tetap `48151623` + reference image frame-1 yang
  sama di semua scene.
- **Kunci suara:** satu voice hangat per karakter (pitch +2, speed 0.95) +
  sound design (hujan -18dB, piano 60BPM -24dB) + music plan yang sama tiap scene.
- **Kunci kualitas:** 768x1360, 9:16, 24fps, satu style Pixar-style 3D, motion
  0.35, slow push-in 1.2x.
- **Carry-over:** frame akhir scene N menjadi reference scene N+1; seed, sheet,
  voice, dan style tidak pernah berubah di tengah cerita.

## Menjalankan

```sh
node main.ts
```

Program menulis teks formula ke `/output/entry.txt` (atau
`$MAKEFUN_OUTPUT_DIR/entry.txt`): UTF-8, 982 karakter, 11 baris, byte-identik
setiap kali dijalankan. Tanpa randomness, tanpa jam, tanpa network. Sebelum
menulis, program memvalidasi gate kit (1–1000 karakter, bukan hanya spasi,
tepat 11 baris) plus validasi tiap baris (tidak kosong, tanpa carriage return,
tanpa spasi di ujung), lalu memeriksa hasil tulis lewat read-back + cek panjang
byte.

## Lisensi

MIT — lihat [LICENSE](LICENSE).

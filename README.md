# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![Bounty](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/HasanAsgap/ai-video-formula-milo/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![Reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/HasanAsgap/ai-video-formula-milo/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

Entri untuk lomba [Best AI Video Formula for Animation — Lock Character, Sound & Quality](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) di make.fun.

## Formula

Satu formula padat yang bisa diulang kreator lain besok pagi: template prompt,
tool chain, tiga kunci (karakter, suara, kualitas), workflow 5 langkah, dan
penerapan scene-by-scene ke cerita "Milo the Orange Cat and the Rain Lantern"
(3 scene, 9:16, 24fps, Pixar-style 3D, soft warm lighting).

- **Kunci karakter:** character sheet Milo + seed tetap `48151623` + reference
  image yang sama di semua scene.
- **Kunci suara:** satu voice hangat per karakter + sound design (hujan
  -18dB, piano 60BPM -24dB) + music plan yang sama tiap scene.
- **Kunci kualitas:** 768x1360, 9:16, 24fps, satu style Pixar-style 3D,
  motion 0.35, slow push-in 1.2x.
- **Carry-over:** frame akhir scene N menjadi reference scene N+1; seed,
  sheet, voice, dan style tidak pernah berubah.

## Menjalankan

```sh
node main.ts
```

Program menulis teks formula ke `/output/entry.txt`
(atau `$MAKEFUN_OUTPUT_DIR/entry.txt`): UTF-8, 982 karakter, 11 baris,
byte-identik setiap kali dijalankan. Tanpa randomness, tanpa jam, tanpa network.

## Lisensi

MIT — lihat [LICENSE](LICENSE).

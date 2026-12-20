# #3 faucet — buat ulang transcript Damar sendiri / Mike (perintah 2026-12-20 10:32 WIB)

Scene di-regenerate penuh dari transcript buatan Damar sendiri (`transcript-damar-mike.md`
di folder konten): tokoh Mike (bukan James), alur visual persis urutan transcript Damar,
lirik Inggris final 17 cue / 207 kata / 135,2s dipakai persis, timing persis tabel file
(window kata/1,6 + 0,3s jeda bulat ke atas 0,2s).
Gemini ahsiap480 Plus profil personal Camofox, Helium -> Tingkat penalaran -> Sangat
menyeluruh, baris pertama prompt persis `(send result as file .html)`, paste via type
camofox-agent --trace, selector kirim persis "Kirim pesan", polling aktif
(berpikir+stop=jalan; error/stuck tanpa file/code=retry). Gemini error 11x
(termasuk 1x VM restart membunuh driver di attempt 10) sebelum berhasil; tidak turun
Menengah. Hasil akhir 138.099 karakter (unwrap `html_code=r'''`), node --check modul
lolos, modul 2.202 newline. Fix lokal kamera cue3 dicoba 3x, lebih buruk, di-revert
persis ke kamera Gemini asli; caption/alur tidak diubah fix lokal.

## Audit caption/SFX
- Caption scene = lirik Inggris transcript Damar + tag SFX bracket pendek maks ~4 kata
  di dalam caption text, terverifikasi 17/17 persis; "James" tidak ada di scene.
- elevenLabsText/ttsText kosong 17/17; sfxCues tag pendek yang sama per cue.
- Timing start persis 0.0, 7.8, 15.6, 22.8, 30.6, 41.0, 49.6, 56.8, 64.6, 71.2, 79.0,
  86.8, 94.6, 103.8, 111.0, 120.8, 128.0; end eksplisit hanya cue terakhir 135.2.
- Object 3D part bernama PBR (mikeGroup, springGroup, pipeGroup, screwFaucetGroup
  threadedStem/rubberTip/seatHole, perforatedCanGroup, heaterGroup, dualFaucetsGroup,
  ballMixerGroup hollowBall/rubberSeals, ceramicCartridgeGroup fixedDisc/leverDisc,
  bathroomGroup, sandalsGroup), rasio 1:1 meter di DIMS (Mike 1,72m, keran 0,18m,
  stem dia 0,012m, bola/disc dia 0,035m, kaleng dia 0,09m, pipa dia 0,02m,
  wastafel 0,55m, heater 0,45x0,9m, sandal 0,28m, kamar mandi 2,2x2,4m).
- Mike satu model utuh padat, lengan mitten menyatu, TANPA tangan/jari segmented.

## QC studio sandbox
- Frame midpoint 17 cue di folder produksi `studio-shots-mike/` (+ contact-sheet.png),
  readout total 02:15, caption sinkron. Terbaca jelas: cue1 Mike jalan ke pancuran
  mata air, cue4 banjir + sandal mengambang, cue5 cutaway batang berulir kayak baut +
  ujung karet, cue8 kaleng bolong menyebar ke seluruh badan Mike, cue9 Mike biru
  kedinginan gigi gemeletuk, cue12-15 keran tuas cutaway bola/keramik, cue17 payoff
  lubang air.
- Menu 3.1 Lirik VO Timeline: screenshot `studio-shots-mike/menu-3.1-lirik-vo.png`,
  input start persis window transcript (0.0 ... 128.0, end hanya cue terakhir 135.2),
  pill 17x "VO" saja tanpa fitted/amber. VO Damar tidak ada di VM; verifikasi akhir
  nol pill amber wajib setelah VO masuk.
- Kelemahan jujur: cue3 midpoint dinding rumah flat mendominasi, pipa yang sedang
  dibangun tidak terbaca (fix kamera lokal 3x lebih buruk, di-revert); cue10 Mike
  kepotong tepi kiri dan dua keran panas/dingin kurang jelas (heater dominan);
  cue12-15/17 pipa merah/biru diagonal kebesaran dan bola/disc kecil di depan
  jendela; cue16 keran kecil di belakang kepala Mike; rumput/tanaman cone kecil,
  dinding tile cenderung flat, satu sandal cue4 bentuknya aneh. Alur/urutan visual
  dan caption sudah persis transcript Damar; grafis belum rich merata di semua cue.
- VO manual Damar, render manual Damar. Agen tidak dispatch GitHub Actions, tidak
  upload, tidak generate VO. Konten lain tidak disentuh.

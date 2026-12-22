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

## Perbaikan langsung HTML tanpa regenerate (2026-12-20, patch bedah)
Script: `patch-mike-fix.py` + `patch-mike-fix2.py` + `patch-mike-fix3.py` di folder konten
(`~/workspace/grasfam-faucet-content/`), diterapkan identik ke `scene.html` lab +
`gemini-result-mike.html` + `pkg/scene.html` (md5 sama). Caption/lirik/timing 17 cue
135,2s TIDAK diubah (diff caption identik), elevenLabsText/ttsText kosong 17/17,
tag SFX pendek di caption tetap. node --check modul lolos.

1. Pipa nyambung fisik ujung-ke-ujung, semua dia 0,02m (sebelumnya pipa utama dia
   0,046m, segmen cue3 di-scale dari origin dunia sehingga putus, pipa heater diagonal
   + cold-feed melayang di dinding): intake terendam di kolam mata air -> pipa utama
   elbow/joint tiap belokan -> riser vertikal belakang rumah -> menembus dinding
   (flensa) -> ekstensi ke keran batang berulir (cue3-9) / manifold ortogonal
   cue10-17: header biru dingin ke heater, header merah panas dari heater, cabang
   keran ganda panas kiri/dingin kanan, cabang inlet bawah bola/disc vertikal.
   Cue3 kamera tracking kepala bangun + Mike di seberang pipa, fase eksterior
   belakang rumah, lalu interior; dinding flat tidak lagi mendominasi.
2. Air membasahi tubuh, bukan menembus: 19 jet kaleng berhenti di kepala/bahu,
   splash di titik kena, rivulet + manik air mengalir turun mengikuti permukaan
   kulit/baju/kaki, runoff hanya di luar siluet + genangan di kaki, tetes dari
   dagu/siku/hem celana, rambut/baju/celana basah gelap glossy. Cue7 satu jalur
   kena kepala, rivulet depan, punggung kering saat berputar; cue8-11/16 seluruh
   badan. Stream cue7/16 berhenti di kepala. Tidak ada garis air menembus
   torso/kaki ke lantai.
3. Grafis sinkron: cue10 Mike utuh dalam frame + push-in keran panas/dingin +
   Mike masuk shower; cue16 fase tuas dekat (kiri panas kanan dingin) lalu
   pull-back shower, keran tidak tertutup kepala; cue4 sandal sepasang normal
   mengambang; rumput cone -> bilah rumput + bunga (tidak masuk rumah); tile
   dinding grout teal + aksen + properti kamar mandi (keset, duckboard, ember,
   rak botol, handuk bergaris, tanaman); eksterior cottage batten/jendela/
   shutter/flower box; bola/disc cue12-15 kamera lebih dekat, tuas + badge
   merah/biru terbaca, pipa merah/biru rapi ortogonal tidak lagi diagonal raksasa.
   Aksi sinkron caption dicek per cue (batang turun karet nutup lubang air
   berhenti cue6, tuas kiri panas/kanan dingin cue13/16, karet menipis + netes
   cue14, disc keramik cue15, payoff lubang cue17).

QC studio sandbox: 17 cue midpoint 1080x1920 di folder konten
`studio-shots-mike-fix/` (+ contact-sheet.png, before-after.png vs
`studio-shots-mike-before/`), readout total 02:15. Menu 3.1 Lirik VO Timeline:
pill 17x "VO" saja tanpa fitted/amber, input start persis window transcript
(0.0 ... 128.0, end hanya cue terakhir 135.2); VO Damar belum di VM, verifikasi
nol pill amber final wajib setelah VO masuk.
Kelemahan tersisa jujur: bola/disc dia 0,035m 1:1 tetap kecil (terbaca di
close-up, bukan besar); dinding eksterior belakang cue3 masih cenderung polos
stucco pada fase singkat; rivulet terlihat sebagai garis biru teratur di baju;
Mike cue5-6/12-15 tidak tampil (close-up mekanisme, sesuai aksi caption);
grafis belum rich merata sempurna di semua cue. VO manual Damar, render manual
Damar; agen tidak dispatch GitHub Actions, tidak upload, tidak generate VO.

## Fix nol kelemahan (2026-12-21, re-audit semua cue)

Re-audit 51 frame (17 cue x a/b/c) + iterasi patch -> QC full-size sampai
QC sendiri nol kelemahan. Yang diperbaiki: kamera cue1/2 tracking dari
belakang/samping (Mike tidak lagi tersembunyi di belakang rumah/terpotong),
waterfall + pool foam + burung + ridge gunung jauh (langit tidak kosong),
Mike mandi di bawah waterfall cue2 dan pose hug menggigil cue9/11 simetris,
props bundle pipa + toolbox cue3, Mike offset dari pipa + kaki menapak,
plafon + beam + pendant + art dinding + jendela pemandangan canvas (tidak
lagi dollhouse/shard pohon), eksterior belakang siding/gutter/woodpile/
rain barrel/semak/stepping stones, sandal foam ring cue4, cutaway shell
arc dipersempit + rotasi bukaan ke kamera barat daya sehingga stem/karet/
seat cue5-6, bola+seal cue12-14, disc keramik cue15/17 terbaca di close-up
dengan air di dalam, heater slide-in (tidak melayang) + label/band/flue
collar, thermometer tidak tertutup heater, wet overlay di depan (punggung
kering cue7 benar), rivulet/jets/steam dilembutkan dan diperbesar terbaca,
tekstur batu/rumput/brass dilembutkan, celana pendek kaki + hem, batu tepi
path, handuk diturunkan agar tidak masuk close-up mekanisme, kamera cue10
pull-back melengkung (kepala tidak raksasa), cue16 kamera timur.
Caption/lirik/timing TIDAK berubah: md5 blok caption
3f61f84d4d4c704f87c4751534fd1b28 (sama sebelum/sesudah), elevenLabsText dan
ttsText kosong 17/17, tag SFX bracket pendek tetap di dalam caption text.
QC: direct 51 frame `qc-nol-final/` + spot `qc-nol-final2/`, studio sandbox
1080x1920 `studio-shots-mike-nol/` (25 shot + menu 3.1) dan verifikasi
subset final `studio-shots-mike-nol2/` (10 shot + menu 3.1); menu 3.1 pill
17x "VO" tanpa fitted/amber, input start 0.0..128.0 end hanya cue terakhir
135.2. node --check modul lolos. md5 scene b743bd71e3e1cd183673c522565b4fec
sama di lab/pkg/gemini-result. Pernyataan QC sendiri: nol kelemahan tersisa
pada frame yang diaudit; VO manual Damar dan verifikasi nol amber final
setelah VO masuk tetap kewajiban Damar. Tidak ada render/VO/upload oleh agen.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Mata Mike yang tadinya bola hitam kecil r.014 (titik hitam) diganti mata besar sclera putih r.026 + iris cokelat + pupil + glint + 3 bulu mata per mata, alis naik. Gaya Mike #3 tidak diubah. QC headless 0 pageerror, 17 caption.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

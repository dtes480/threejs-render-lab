# 18-3 Bridge — varian BlockRig R15 (2026-12-22)

Varian dari 18-1 final `e852c1e` atas perintah Damar 2026-12-22 16:17 WIB
"Integrasi BlockRig ke varian 18-1". Folder 18-1 dan 18-2 tidak diubah.
Caption/lirik/timing identik byte-per-byte 35 cue, 231,0 detik, override
TTS kosong 35/35. Tanpa render/VO/upload agen; VO + render manual Damar,
menu 3.1 nol amber sesudah VO masuk.

## Cast BlockRig R15 (Roblox terbaru, aset buatan sendiri)

- Subset BlockRig inline single HTML (~78 KB minified, pin commit
  `fc34e95`), atribusi: BlockRig by dimasma0305, MIT License,
  https://github.com/dimasma0305/blockrig. Tanpa aset katalog Roblox.
- Shape ramping R15 {top 1.5, waist 1.18, depth 0.8, arm 0.62, leg 0.62,
  legX 0.36, limbs 1.08, torso 1.05}, head scale 0.88, height 1.04,
  16 joint per orang. Tris: Kevin 6.720, nenek 6.048, tetangga 6.012,
  sopir 6.012, crowd 6.468/7.668/5.268.
- Kevin helm kuning + rompi oranye layered skinned reflektif; nenek bun
  abu + kacamata + cardigan ungu layered; tetangga cap hijau + jaket
  hijau layered; sopir cap gelap + jaket gelap layered; crowd oranye/
  biru/pink rambut full/spiky/bun. Rambut 3D bervolume weld Head.
- Muka decal 2D datar mata BESAR sclera/iris/pupil/glint, alis 2D, bulu
  mata 2D; ekspresi per cue smile/wide/O/flat/blink (+O-blink). Bukan
  mata titik hitam, bukan classic smile polos.

## Map cue ke clip/pose

- Idle: semua cue tanpa clip khusus (poseAt frame-pure, seek aman).
- Walk (walkCycle gait): cue 1-2 plank, 6 menyeberang, 18 crowd
  menyeberang, 32 crowd.
- Wave: cue 12 tetangga, 18 Kevin, 20 Kevin ke mobil, 27 Kevin.
- Victory: cue 7 Kevin engineer, 32 Kevin + crowd.
- Showtime: cue 31 Kevin, 32 crowd.
- Pose khusus override sendi: cue 3 jatuh sungai, 4 terseret arus,
  8-9 hujan/nenek, 15 vote ditolak, 21-23 sopir duduk di cab tangan di
  setir + Kevin panik, 33-34 toll, 35 menolak menyeberang.
- Fisika/kontak kaki/dunia menerus sama 18-1: plank melendut patah,
  Kevin jatuh gravitasi cipratan diseret arus, hujan debit naik, deck
  sagging, truss, truk suspensi, expansion joint bump cue 27, scour,
  piles+riprap, barrier toll. Sopir diturunkan ke y 0,75 lokal cab agar
  kepala tidak menembus atap; kacamata nenek diturunkan sejajar mata.

## Kamera Zack target-lock

- Choreography 35 cue sama 18-1 (drift, pull-back reveal, push-in,
  orbit, roll maks 5 derajat, FOV 48-54, tanpa hard cut).
- Lead target bergerak kini dibatasi maks 1 m (`leadCap`) dan whip-pan
  cue 20 mulai p 0,38: sebelumnya target cue 20 keluar frame di peak
  (NDC x -1,05), sekarang terkunci.
- Audit NDC target: start p0,02 23/35 IN (12 cue masih transisi rush
  masuk <=0,6 detik), mid p0,5 35/35 IN, peak p0,75 35/35 IN,
  end p0,98 35/35 IN.

## QC

- Contact sheet 35 cue, triptych target bergerak 11 cue x3, close-up
  wajah Kevin/nenek/tetangga/crowd1: `qc-blockrig/contact-all.jpg`,
  `triptych-moving.jpg`, `face-closeups.jpg`, audit `ndc-audit.json`
  (audit awal; angka final di atas dari run terakhir).
- Seek deterministik: bolak-balik t=100,3 joint Kevin + kamera identik.
- Nol pageerror. Metadata: 35 caption, 231 detik, override TTS kosong,
  lower third "You've Built a Bridge" / "Mechly · How It Works" mechly.
- Scene 162,9 KB (18-1 1,11 MB): GLB base64 diganti subset BlockRig.
- Studio Mechly v11 mounted: source 159 KB tersimpan, preview Kevin di
  plank, durasi 03:51, menu 3.1 Lirik VO Timeline pill VO per cue,
  override TTS "TTS dari caption", nol pageerror
  (`qc-blockrig/studio-mounted.png`).

## Kelemahan jujur

- Bahu/tangan kotak khas BlockRig; rompi tube layered belum kain jatuh.
- Cap tetangga/sopir peak kurang terbaca dari depan, terbaca sebagai
  helm/cap polos. Kacamata nenek ring besar.
- Start 12 cue target di luar frame sesaat saat transisi rush masuk.
- Pohon stylized low-poly warisan 18-1; scour bawah air partikel.
- Belum verdict Damar.

# #2 roof-tank — Your Roof Tank Is Stored Pressure

- Durasi FINAL: 175,6 detik, 25 cue (audit alur 2026-12-20, lihat bagian bawah). Riwayat lama: 153.6 detik 11 cue retime VO asli, lalu 96,8s retime 1,6 kata/detik.
- Alasan retime: rencana 2,0 kata/detik masih terlalu cepat untuk VO manual Damar (~1,05 kata/detik; contoh #4 cue2: 13 kata VO asli 12,4 detik dipaksa window 7s = pill amber 1,75x di menu 3.1). Data VO per cue tidak ada di VM, dipakai laju konservatif window = kata/1,0 + 0,6 detik jeda, bulat ke atas 0,2 detik. Lirik tidak dipotong lagi, VO tidak dipercepat (atempo 1,00x).
- Window per cue (detik): [14.6, 14.6, 14.6, 10.6, 14.6, 14.6, 13.6, 13.6, 14.6, 13.6, 14.6]. Start cue: 0.0, 14.6, 29.2, 43.8, 54.4, 69.0, 83.6, 97.2, 110.8, 125.4, 139.0, end 153.6.
- Lirik final di `script.md`; caption di `scene.html` terverifikasi persis kata per kata dengan script.md (11/11 cue), node --check modul lolos, timing scenes/sfxCues/captions/warp konsisten.
- Scene: `gemini-result-retimed.html` versi window VO asli diserahkan sebagai `scene.html` (warp piecewise-linear per cue ke timeline beat asli); backup versi 2,0 kata/detik di folder produksi `gemini-result-retimed-2wps.html`. Preset lower-third = judul konten ini.
- QC studio retimed 11 frame midpoint cue (studio-shots-retimed/ di folder produksi, readout 02:33): rich — rumah cutaway 2 lantai (kamar mandi shower, dapur, kamar), tandon biru di menara baja, pipa + panah aliran; caption karaoke sinkron cue baru (7,3s cue1 "ON THE ROOF", 49,1s cue4 "DIES, AND YOUR", 146,3s cue11 "IS STORED PRESSURE"). Lower-third preset benar judul ini.
- Kelemahan jujur: bukit latar hijau flat, tekstur rumput foreground noisy/pixelated dan sepertiga bawah frame kosong rumput, pohon daun kartun flat.
- Cek menu 3.1 Lirik VO Timeline: screenshot `studio-shots-retimed/menu-3.1-lirik-vo.png` di folder produksi; input start/end cue di 3.1 persis window baru di atas, pill cue hanya "VO" (tidak ada fitted/amber). Catatan jujur: VO Damar tidak ada di VM, jadi pill fitted tidak akan muncul di QC lokal — verifikasi akhir wajib setelah VO Damar masuk: nol pill amber (percepatan >1,15x), idealnya rate 1,00x tanpa fitted. Pill amber = gagal QC.
- VO: digenerate MANUAL oleh Damar via ElevenLabs/Gemini dari lirik final `script.md`. Agen tidak generate VO.
- Render: oleh Damar sendiri. JANGAN dispatch GitHub Actions, jangan upload YT/FB/Gofile tanpa perintah Damar.

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
- Data test ElevenLabs langsung studio #3: cue1 13 kata VO 8,1s (window lama 13,6s, gap kosong 5,5s), cue2 14 kata VO 8,3s, laju terukur ~1,6-1,7 kata/detik. Window lama kata/1,0+0,6 terlalu panjang; animasi mengikuti konteks cue jadi tidak salah, yang salah window.
- Durasi 153,6s -> 96,8s. Window tiap cue = kata lirik/1,6 + 0,3s jeda, bulat ke atas 0,2s (angka dihitung kata ucapannya; P-trap = 2 kata ucap). Window: [9.2, 9.2, 9.2, 6.6, 9.2, 9.2, 8.6, 8.6, 9.2, 8.6, 9.2]. Start: 0.0, 9.2, 18.4, 27.6, 34.2, 43.4, 52.6, 61.2, 69.8, 79.0, 87.6, end 96.8. Lirik final tidak diubah, caption = lirik + tag SFX bracket pendek 11/11, elevenLabsText/ttsText kosong (koreksi 07:23 tetap).
- Timeline animasi di-warp piecewise-linear per cue mengikuti window baru (captions/scenes/sfxCues/TOTAL_DURATION konsisten, node --check modul lolos), aksi tetap sinkron konteks cue-nya.
- QC ulang studio sandbox: frame midpoint cue 1/4/8/11 + screenshot menu 3.1 di folder produksi `studio-shots-retime16/` (readout total 01:36), input start/end 3.1 = window baru, pill VO saja tanpa fitted/amber di QC lokal; caption sinkron. Verifikasi akhir nol pill amber setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

## Audit alur 2026-12-20 (perintah Damar 08:11 WIB, dilanjutkan setelah tahan 10:32)

Alur wajib sama 100% urutannya dengan referensi Grasfam ILVjz87Bb7M, beda hanya
grafis buatan sendiri. Detail audit lengkap di folder produksi
`grasfam-roof-tank-content/AUDIT-ALUR.md`.

### Deviasi naskah lama (11 cue, 96,8s) vs referensi
Urutan besar lama tidak terbalik, tapi 11 cue mengompres ~25 beat referensi:
1. Hook atap+pompa ada, pertanyaan "kenapa tidak di bawah saja" hilang;
   visual lama payoff-first (tangki glowing, shower kencang) menyimpang.
2. Tandon tanah sejajar keran netes sesuai, tapi tanpa beat tanya dulu.
3. Tidak ada dorongan, pompa nyala tiap keran: sesuai.
4. Listrik mati air ikut mati: sesuai.
5. Naikin ke atap pompa sekali + gravitasi ambil alih: dua beat referensi
   (pompa sekali ngisi; air turun sendiri beratnya mendorong) terkompres satu.
6. Berat mendorong + tiap meter 0,1 bar terkompres, eskalasi tinggi hilang.
7. Blackout ngalir sampai tandon kosong: sesuai.
8. Shower lantai 2 lemah + 1 m di bawah: pertanyaan "kok masih lemah" dan
   penjelasan jarak yang dihitung terkompres satu cue.
9. Menara 7 m + pipa diperlebar: trik 1 dan trik 2 dicampur; 3 m keran biasa
   hilang, konteks anjuran pabrik 7 m shower hilang, analogi jalan sempit
   antre hilang, 3/4 -> 2 inci hilang, lubang keluar tandon diperbesar
   hilang, pipa besar sampai dekat keran cabang 3/4 hilang.
10. Luruskan belokan + vent gelembung: trik 3 dan trik 4 dicampur; siku
    ngerem air hilang, sependek-selurus mungkin hilang, sambungan T dekat
    tandon hilang, pipa tegak terbuka lebih tinggi dari tandon hilang.
11. Payoff stored pressure sesuai arah, tapi trik 5 pompa pendorong (masih
    kurang/tidak bisa ditinggiin, di pipa turun, nyala sendiri tiap keran)
    hilang total dan CTA "keran mana paling lemah di rumahmu" hilang total.

### Perbaikan
- Naskah baru `script.md` 25 cue, 266 kata, mengikuti beat referensi satu per
  satu dalam urutan persis (hook atap -> kenapa tidak di bawah -> netes
  sejajar -> pompa tiap keran -> listrik mati air mati -> pompa sekali ngisi
  -> berat mendorong -> makin tinggi +0,1 bar/m -> blackout sampai kosong ->
  shower lantai 2 lemah -> jarak 1 m -> trik 1 menara 3 m -> anjuran pabrik
  7 m shower -> trik 2 pipa sempit jalan sempit -> 3/4 ke 2 inci + lubang
  keluar diperbesar -> pipa besar dekat keran cabang 3/4 -> trik 3 kurangi
  belokan siku ngerem -> sependek-selurus mungkin -> trik 4 vent gelembung ->
  T dekat tandon pipa tegak terbuka di atas tandon -> udara keluar lancar ->
  trik 5 booster -> nyala sendiri tiap keran -> payoff stored push -> CTA
  keran terlemah), kalimat Inggris tulisan sendiri.
- Durasi 96,8s -> 175,6s, window kata/1,6 + 0,3s jeda bulat ke atas 0,2s.
  Start: 0.0, 8.6, 14.6, 20.6, 27.2, 33.2, 40.4, 47.0, 56.2, 62.8, 68.2,
  75.4, 84.0, 90.0, 96.0, 106.4, 115.6, 121.6, 127.6, 134.2, 142.0, 147.4,
  154.0, 161.2, 169.0, end 175.6 (end eksplisit hanya cue 25).
- Scene DI-REGENERATE (urutan visual lama menyimpang): Gemini ahsiap480 Plus,
  Helium Sangat menyeluruh, baris pertama prompt persis
  `(send result as file .html)`, type via camofox-agent --trace, kirim
  "Kirim pesan", prompt 41.267 char terkirim utuh, chat
  https://gemini.google.com/app/2c073721f2fdaeef. Hasil
  `gemini-result-flow.html` 122.046 char setelah unwrap mekanis wrapper
  python dari Gemini (isi HTML tidak diubah), node --check modul lolos.
  Generate selesai sebelum perintah tahan 10:32; QC/commit dilanjutkan atas
  instruksi lanjut, scene yang ada dinilai layak pakai (tidak regenerate lagi).
- Caption = lirik + tag SFX bracket pendek 25/25 persis script.md,
  elevenLabsText/ttsText kosong 25/25, TOTAL_DURATION 175.6.
- Preset lower-third = "Your Roof Tank Is Stored Pressure", watermark
  @wildwarningnew.

### QC studio sandbox
- 25 frame midpoint semua cue di folder produksi `studio-shots-flow/`
  (cue01-08 dari sesi sebelum tahan, cue09-25 + menu 3.1 dilanjutkan sesi ini,
  readout total 02:55, scene mounted, preset diterapkan). Caption karaoke
  sinkron cue di tiap frame (mis. cue09 "TAPS FLOW UNTIL", cue11 label
  "1.0 m", cue12 "3.0 m", cue13 "7.0 m", cue14 label 3/4 inci, cue15 label
  2 inci, cue22 "TRICK FIVE: BOOSTER", cue25 "AT YOUR").
- Rasio 1:1 terbaca: tandon biru ~1 m terhadap rumah 2 lantai, menara 3 m
  dan 7 m bertingkat nyata, pipa 2 inci jelas lebih lebar dari 3/4 inci.
  Rich: rumah cutaway (genteng, bata, kamar mandi ubin + shower, dapur,
  tangga, sofa), tandon bertekstur, halaman + jalan batu.
- Menu 3.1 Lirik VO Timeline (`studio-shots-flow/menu-3.1-lirik-vo.png`):
  pill 25/25 hanya "VO" (nol fitted/amber di QC lokal), input start persis
  window baru, end kosong kecuali cue 25 = 175.6, mode caption dengan tag
  SFX bracket pendek terparse. VO Damar tidak ada di VM, verifikasi akhir
  nol pill amber wajib setelah VO masuk (amber = percepatan >1,15x = gagal).

### Kelemahan jujur
- Gunung latar cone hijau flat dan pohon kartun di hampir semua frame lebar;
  rumput foreground noisy, band tanah bawah frame lebar cue1/7/9/24/25.
- Crane kuning cue2/6 dominan dan kaku; keran netes + pompa cue3/4 tidak
  terbaca (tandon tanah dominan, dapur jauh).
- Cue9 blackout aliran keran/shower tidak jelas; cue10 shower lemah hanya
  tetes merah kecil, cermin hitam polos, tandon kepotong atas frame.
- Label pipa cue14/15 kepotong tepi frame ("3/4\" (19", "2\" (50"), dinding
  cutaway cue14/15/17/18 tekstur noisy dan separuh atas kosong; cabang 3/4
  cue16 tidak terbaca.
- Gelembung cue19, pipa vent tegak cue20, dan udara keluar cue21 tidak
  terbaca jelas (pipa putih melengkung dominan).
- Booster cue22/23 kecil melayang di dinding kanan, papan "ROOF LIMIT"
  kepotong atas; CTA cue25 tanpa penanda keran terlemah khusus.
- Tidak ada manusia di frame (narasi tidak menyiratkan orang tertentu).
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions,
  tidak upload, tidak generate VO.

## Fix nol kelemahan #2 (2026-12-20/21, perintah Damar satu-satu teliti)

Patch bedah iteratif (probe-fix1..4 + probe-fix-final), caption/lirik/timing
TIDAK diubah: md5 blok captions sebelum = sesudah =
`4f723516bb376aba620da96cfb7d12e6`, elevenLabsText/ttsText kosong 25/25,
tag SFX bracket tetap di caption. Menu studio 3.1: 25 pill semua `VO`
(nol fitted/amber pada QC lokal; verifikasi akhir tetap setelah VO Damar
masuk). Scene md5 `dff18390e62c0d3a68c554258fd2a1ba` identik di
`pkg/scene.html`, `gemini-result-flow.html`, dan lab
`projects/2026-12-19-roof-tank/scene.html`. `node --check` modul lolos.
QC final studio sandbox 25 frame midpoint 1080x1920 + menu 3.1 di
`studio-shots-roof-fix/` (readout total 02:55), ditambah probe-fix-final
untuk micro-patch terakhir (hills/dim1m/demo label).

Kelemahan yang dihilangkan: gunung cone flat → dome hills smooth 2 lapis +
tree line instanced + far ground; rumput noisy/band bawah → tekstur tenang,
kamera wide lebih dekat; tanaman bola nanas → daun berstem menyebar, tanaman
penutup pompa dipindah; cermin hitam → env map RoomEnvironment + frame +
shine; stucco/concrete noisy → speckle/bump diturunkan; interior flat →
stringer+railing tangga, headboard, cushion sofa, jar dapur, kettle, piring,
botol/mat/toilet kamar mandi, pilar garden wall, hedge bertekstur; crane
kotak kaku → lattice, truss boom, counterweight, sling ke tank, boom
diturunkan masuk frame; riser melayang → masuk shoulder tank dan hanya
tampil saat terhubung (cue1/6); down-pipe putus saat tower → panjang dinamis
mengikuti outlet tank (cue8/12/13 nyambung), diameter 1:1 (main 52mm,
branch 22mm); ground supply putus → reroute outlet tank tanah → pompa →
keran; pompa tertutup → terbaca + badge SAME LEVEL + level line tebal;
blackout lampu menyala → lampu+env digelapkan, moon; aliran tak terbaca →
stream kontinu shower/keran + droplet lebih besar; gauge/ruler melayang →
stem + stand, label ruler diperbesar; demo cue14-18 kepotong slab/noisy →
rig dipindah di bawah slab, panel blueprint PIPE TEST RIG + label
INLET/OUTLET, kaki stand, badge auto-fit tidak kepotong, cue17 zigzag fade
+ pipa lurus muncul; cue16 cabang tak terbaca → core biru branch + badge
2" MAIN / 3/4" BRANCH; gelembung/vent tak terbaca → bubble oranye besar +
badge TRAPPED AIR, vent PVC tebal + tee besar + badge OPEN VENT, puff
diperbesar; booster melayang horizontal → vertikal inline di down-pipe,
slide-in selesai sebelum midpoint, badge ROOF LIMIT utuh; halo cue24
mengiris tank → ditipiskan; cue25 → semua highlight sejak awal + badge
WEAKEST? + ring merah shower berdenyut.

Hasil QC full-size sendiri (25 frame studio + probe final): nol kelemahan
tersisa yang ditemukan. VO + render tetap manual Damar; agen tidak render,
tidak generate VO, tidak upload. Berhenti di #2, #3 tidak disentuh.

## Ekspresi + lower third (2026-12-21)
- Tidak ada manusia/hewan tershot di seluruh 25 cue (crane rig mekanik, shower kosong) — ekspresi tidak dipaksakan, sesuai aturan Damar.
- lowerThird metadata ditambah: STUDIO_SANDBOX.lowerThird + getMetadata().lowerThird + CONTENT_DATA.meta.lowerThird = { title: 'Your Roof Tank Is Stored Pressure', sub: 'Gravity stores the push for the whole house', style: 'mechly' }.
- Caption/lirik/timing tidak berubah (hash baris caption identik sebelum/sesudah), override TTS kosong 25/25, SFX bracket tetap.
- QC headless full-size t=4/66/165: nol manusia, frame utuh. Menu 3.1 belum bisa diverifikasi (VO manual Damar belum masuk); nol amber menunggu VO.

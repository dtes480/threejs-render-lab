# #18 bridge — Congratulations, You've Built a Bridge

Sumber: Instagram https://www.instagram.com/reel/Deiz8tguWYI/ , 98.3s.
Diunduh yt-dlp tanpa login (SaveClip tidak perlu), transkrip
faster-whisper small + frame tiap 2 detik di source/. Topik pasti:
bangun jembatan selangkah demi selangkah, Kevin jatuh dua kali,
abutment, truss, truk bata, expansion joint, scour, toll booth,
enam juta dolar, Kevin menuntut.
ATM alur 100% sama urutannya, kalimat Inggris tulisan sendiri bukan
verbatim (script.md), humanizer pass semua teks. 35 cue, 350 kata,
231.0s, window kata/1.6+0.3 bulat ke atas 0.2s, cue 10 kata.
Caption text = lirik + tag SFX bracket pendek 35/35 (105 tag),
elevenLabsText/ttsText/ttsOverrideText kosong 35/35, sfxCues sama.
Scene three.js hand-built (rute Gemini tidak dipakai, dilaporkan
apa adanya): diorama cutaway sungai seperti referensi, tekstur
prosedural semua elemen, pohon rapat + treeline jauh, rumah, awan,
burung, partikel hujan/splash/scour/confetti/panas. Rasio 1:1 meter:
orang 1.75, mobil 4.4, truk 7.5, sungai 7 lalu 15, deck 4.5,
truss 2.6, abutment 3.2. Manusia satu model utuh mitten thumb bump,
ekspresi + gerakan tiap cue tershot.
QC lokal 35 frame qc/ + contact-sheet-18.jpg, beberapa ronde fix:
label mungil, Kevin rebahan, kamera joint/scour/toll, mobil/truk
tertutup truss (truss Warren satu diagonal), fase kendaraan.
QC studio sandbox: scene mounted, preset-wildwarningnew-2
diterapkan, readout 03:51, screenshot cue 1-4 + 9/15/17/23/28/32/35
di studio-qc/, menu 3.1 pill VO 35/35, input start persis, end
terakhir 231.0. VO Damar belum masuk VM, verifikasi nol amber/fitted
final wajib setelah VO masuk.
Kelemahan jujur tersisa: pohon masih gaya kartun rapat (bukan
fotoreal), wajah Roblox kartun di close-up, pile cutaway di depan
muka tanah seperti referensi, lower third metadata terdaftar tapi
di preview studio tertutup safe-zone overlay. Nol amber final
menunggu VO manual Damar.
VO + render manual Damar. Tanpa dispatch GitHub Actions, tanpa
upload, tanpa generate VO.

## Refactor penuh 2026-12-22 12:05 WIB (perintah Damar)
Damar: "sangat tidak realistis dari grafis maupun fisika contohnya
ujung jalan yg tidak ada maupun ujung sungai yg keliatan, refactor
penuh dan ganti char orang dengan char roblox". Scene ditulis ulang
total, bukan tambal. Caption/lirik/timing identik byte-per-byte
(35 cue 231.0s, override TTS kosong 35/35, terverifikasi script).
- Dunia menerus: terrain lembah 440x440m heightfield, sungai
  melengkung mengalir hulu-hilir ke horizon (shader arus+foam tepi),
  jalan aspal bermarka + bahu + guardrail + lampu ke dua horizon,
  jalur tanah era awal, bukit cincin + fog menutup semua tepi dunia.
  Tidak ada ujung jalan/sungai/plane terpotong di 35 cue QC.
- Fisika: plank melendut+patah, Kevin jatuh gravitasi+cipratan+arus
  menyeret, hujan debit naik jembatan kayu hanyut miring berputar ke
  rumah nenek, deck sag, truss Warren gusset+baut mengikuti kurva
  deck, truk bata suspensi bounce + dek melendut beban, expansion
  joint gap membuka-menutup + bump mobil, scour partikel tanah +
  fondasi miring, piles+riprap, barrier toll terangkat.
- Char: Kevin Roblox rich Bob (helm safety, rompi reflektif
  bertekstur, boot; 62 part watertight, GLB 773.896 byte base64
  embed scene 1.095.424 byte) untuk semua orang: Kevin, nenek
  (bun+kacamata), tetangga, sopir truk, crowd; ekspresi mulut
  senyum/O + alis + blink, gerakan pivot bahu/pinggul/leher per cue.
- QC: 35 frame full-size qc-refactor18/ + contact-all1-3 +
  before-after.jpg, iterasi framing 4 ronde, 0 pageerror.
  Studio Mechly: mounted, lower third "You've Built a Bridge"
  tampil, readout 03:51, menu 3.1 pill VO, Kevin tampil.
- Kelemahan jujur sisa: pohon masih stylized low-poly (bukan
  fotoreal), scour di bawah air terbaca dari partikel tanah saja,
  tangan mitten tanpa jari, scene 1,07 MB karena GLB embed.
  Nol amber final menunggu VO manual Damar. Tanpa render/VO/upload.

## Fix gap ujung jembatan + kecepatan awan 2026-12-22 12:32 WIB
Damar: "Ujung jembatan nya ketika sudah beton tidak nyambung ke
daratan ada gap disitu dan awan saya rasa terlalu cepat".
Diagnosis gap: deck berakhir x=+-11, ribbon jalan mulai +-11,2
dengan centerline geser ~1,1m dari deck, terrain di bawah ujung
jalan masih lereng sungai rendah, jadi ujung deck/jalan melayang.
Fix kedua ujung era beton (cue>=10): timbunan embankment prisma
trapezoid x 9,4-30 di bawah jalan, approach slab aspal bermarka
x 10,55-24 rata flush permukaan deck (centerline transisi 0 ke
roadZ), backwall abutment rata deck, bearing shelf di bawah
girder (cap lama menonjol di atas deck dibuang), wing wall beton
miring mengikat abutment ke timbunan, guardrail transisi menerus
deck-jalan cue>=31. Era tanah/kayu: ramp tanah x 7,8-21, jalur
tanah naik lereng bank, ujung plank/beam mendarat di ramp.
Diagnosis awan: BUG, posisi lama menambahkan t*kecepatan ke posisi
tiap frame, jadi kecepatan efektif naik terus (di t=100s, +35m
per frame sebelum modulo), memang salah dan terlalu cepat.
Fix: posisi deterministik dari baseX + integral travel; drift
tenang 0,9 m/s x faktor per awan 0,7-1,25 di ketinggian awan
34-58m (setara sudut pandang angin ~10 m/s di ~500m), badai
cue 8 naik sampai ~3,1 m/s, hujan miring searah angin +X.
Terukur di browser: tenang rata-rata 5,86m/6,6s = 0,89 m/s,
badai rata-rata 15,71m/6,6s = 2,38 m/s, seek deterministik
selisih 0. Caption/lirik/timing tidak berubah, override TTS
kosong 35/35. QC qc-gapfix/ cue 1,5,6,10,11,12,18,20,22,26,27,
31,32,35 + contact-gapfix.jpg, 0 pageerror. Tanpa render/VO/
upload, nol amber menunggu VO manual Damar.

## Varian 18-2 Bobi (2026-12-22 12:45 WIB, perintah Damar)
Damar: "buatkan varian 18-2 ganti character roblox dengan character
yg telah di buat dari bob (namakan character nya apa supaya
gampang)". Nama karakter: **Bobi**.
- Folder salinan #18 final (83f3873), folder #18 asli tidak diubah.
  Caption/lirik/timing identik 35 cue 231,0s, override TTS kosong.
- Basis Bobi: zack-man (MakeHuman CC0 dipoles di sesi Bob, rig
  53 bone jari lengkap, morph blink), dipilih di atas mike3-rich
  (mitten, prop pipa ikut) dan real-man (primitif). GLB
  dioptimasi 4,12MB -> 2,56MB (tekstur maks 512, animasi dibuang,
  morph selain blink dibuang), base64 embed, scene ~3,49MB.
- Semua orang Bobi/turunan: Bobi helm safety kuning + rompi
  reflektif oranye + sepatu kerja gelap, nenek bun uban + kacamata
  + ungu skala .93, tetangga hijau + cap, sopir gelap + cap,
  crowd 3 tint (satu berompi). Clone skinned via SkeletonUtils.
- Pose: rotasi sumbu dunia di pivot bone (upperarm/lowerarm/
  thigh/calf/head), nilai pose() lama dipertahankan, offset
  A-pose lengan -+ .55, siku menekuk saat lengan ke depan, lutut
  menekuk saat kaki belakang/duduk sopir. Ekspresi mulut O
  aksesori + blink morph. Aksesori mengikuti bone head/spine.
- QC: 35 frame full-size qc-bobi/ + contact-all1-3 +
  compare-18-vs-18-2.jpg, 0 pageerror, caption identik
  byte-per-byte dengan #18. Studio Mechly mounted (source
  3408 KB), lower third "You've Built a Bridge" tampil, menu
  3.1 pill VO, override TTS kosong 35/35.
- Kelemahan jujur: scene 3,49MB (GLB Bobi embed), rompi
  aksesori silinder terbaca agak barrel di close-up, ekspresi
  wajah terbatas mulut O + blink (tanpa blendshape senyum),
  nenek/sopir/crowd basis pria sama dibedakan pakaian/rambut,
  pohon stylized sama seperti #18. Nol amber menunggu VO manual
  Damar. Tanpa render/VO/upload.

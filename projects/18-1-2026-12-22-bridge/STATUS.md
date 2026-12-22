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

## Wajah Roblox asli 2026-12-22 13:00 WIB (perintah Damar)
Damar: muka char Roblox bukan seperti Roblox asli, harus asli 100%.
Audit: wajah lama geometri 3D (bola mata putih+iris+glint, alis
menonjol, hidung, pipi, mulut 3D, telinga) — bukan Roblox.
Fix: semua geometri wajah 3D disembunyikan, diganti decal 2D datar
tercetak di permukaan depan kepala persis classic smile Roblox
(dua mata oval hitam + senyum arc kecil). Ekspresi per cue varian
decal datar: smile, O kaget, mulut datar (brow tinggi), blink.
Berlaku semua orang (Kevin, nenek, tetangga, sopir, crowd),
dibedakan rambut/pakaian/aksesori. Lengan prism berakhir datar
(glove disembunyikan, arm diperpanjang), leher disembunyikan,
kepala block duduk di torso. Pakaian konstruksi rich tetap.
Caption/timing identik, override TTS kosong 35/35. QC qc-facefix/
close-up before/after + 35 frame contact-all.jpg + studio mounted
menu 3.1 pill VO, 0 pageerror. Tanpa render/VO/upload.

## Camera choreography Zack D. Films 2026-12-22 14:25 WIB (perintah Damar)
Damar: terapkan camera movement Zack D. Films ke #18, refactor besar;
koreksi: hanya 18-1 Roblox, 18-2 Bobi tidak diubah sama sekali.
Kanonik: docs/CAMERA-MOVEMENT-ZACK-D-FILMS.md repo Mechly (193b9df).
Sistem kamera lama (posisi start/end per cue, lompat antar cue =
hard cut, gerakan kecil) diganti total:
- Pose menerus P0..P35: akhir cue = awal cue berikutnya, tanpa
  teleport/hard cut. Lintasan melengkung (offset tegak lurus arah
  gerak) + lift, nol di ujung cue.
- Satu movement bernama per cue (tabel di bawah), easing rush
  melesat lalu settle supaya aksi terbaca mayoritas cue, slow
  smooth, track mengikuti benda bergerak.
- Roll kamera -7..+6 derajat + pulse pada roll/reorientation,
  FOV 46-56 dinamis, lens warp FOV +7 pada transisi besar
  cue 9/15/29, continuous drift halus global deterministik.
- Target-locked tracking: Kevin jalan/arus sungai (1/4/6), orang
  dan mobil (18/20), truk bata (21/22/23), mobil joint (27),
  mobil perayaan (32). Kamera tidak menembus tanah (y>=1.6).
- Posisi kamera fungsi waktu murni: seek bolak-balik 6 timestamp
  selisih 0 terukur browser.
Choreography 35 cue:
1 Initial Hold + Slow Push-In; 2 Rapid Pull-Back + Camera Roll;
3 Rushing Push-In + Tilt Down; 4 Dive-In + Target-Locked Tracking;
5 Fly-In; 6 Tracking Orbit; 7 Slow Orbit;
8 Extreme Pull-Back Reveal; 9 Fly-Through + Depth Dive;
10 Orbiting Pull-Back; 11 Slow Push-In; 12 Dynamic Reframing;
13 Push-In + Tilt Down; 14 Slow Orbit;
15 Rapid Camera Reorientation; 16 Fly-In; 17 Slow Orbit;
18 Target-Locked Tracking; 19 Dive-In (Crane Down + Push-In);
20 Object Tracking (Parallel); 21 Rushing Push-In + Object
Intercept; 22 Roll-Assisted Tracking; 23 Tracking Orbit;
24 Slow Push-In + Scale Transition; 25 Rapid Pull-Back Reveal;
26 Macro Fly-In; 27 Object Tracking; 28 Dive-In;
29 Slow Orbit + Continuous Drift; 30 Fly-In;
31 Orbiting Pull-Back; 32 Extreme Pull-Back Reveal;
33 Fast Push-In; 34 Dynamic Reframing; 35 Final Pull-Back + Hold.
QC qc-zackcam/: frame tengah 35 cue contact-all.jpg, triptych
awal/tengah/akhir cue 2/8/9/21/32 membuktikan kamera bergerak,
before-after.jpg lawan kamera lama, travel kamera terukur
3,5-31,6 m per cue (3 titik per cue), 0 pageerror. Studio Mechly
mounted source 1080 KB, readout 03:51, menu 3.1 pill VO,
override TTS kosong. Caption/lirik/timing identik byte-per-byte
35 cue 231,0s. Kelemahan jujur: transisi antar skala jauh
(cue 9/10/15/33/35) memakan sebagian awal cue, subjek kecil di
extreme pull-back cue 32 memang disengaja untuk skala, pohon
tetap stylized. Tanpa render/VO/upload, nol amber menunggu VO
manual Damar.

## Fix miss keyframe target + wajah Roblox ekspresif 2D (2026-12-22, koreksi Damar 14:46 + 14:50 WIB)
Damar: "banyak miss keyframe target seperti mobil melaju dan
lainnya" dan "character roblox itu 2d tapi ada alis, bulu mata,
mata besar itu yg membuat expresif dan satisfying". Hanya 18-1,
18-2 tidak disentuh. Caption/timing tidak berubah, tanpa
render/VO/upload.

Audit NDC 35 cue (start p.02 / mid .5 / peak aksi / end .98,
proyeksi target aksi nyata ke frame, |NDC|<=0.92 = dalam frame):
- SEBELUM (529f6aa): peak OUT cue 9,10,15,18,20,23,35; mid OUT
  9,10,15,20,23,35; end OUT 6,8,18,20,22,23,24,27,31,35;
  start OUT 18 cue. Akar masalah: pose kamera statis per cue,
  trackOffset lemah (bobot sin, nol di ujung cue), kendaraan
  melaju penuh satu cue tanpa diikuti. Temuan tambahan saat QC
  visual: drive() memberi easeOut kedua di atas easing pemanggil,
  jadi truk cue 23 dan mobil cue 27 tiba jauh lebih awal dari
  keyframe-nya (bump joint terjadi p.21, bukan p.5).
- SESUDAH: mid/peak/end 35/35 IN, mayoritas NDC (0,0). Start OUT
  tersisa 10 cue (15,16,18,19,20,21,24,27,28,35) hanya pada
  sampel p.02 saat transisi rush masuk <=0,6 detik dari pose cue
  sebelumnya karena subjek teleport/mobil masuk dari jauh; semua
  terkunci sebelum p.2, jauh sebelum aksi puncak.

Perbaikan choreography: kamera sekarang target-locked sungguhan.
camTarget(c,p) = posisi nyata target aksi per cue (Kevin, mobil,
truk bata, jembatan terseret, nenek, stamp, joint, scour, uang,
barrier). Kamera = target + offset orbit/push/pull per cue
(azimuth/elevasi/jarak/roll/FOV), lead kecil di depan benda
bergerak, drift halus deterministik. Gaya Zack tetap: rushing
push-in, pull-back reveal, fly-in, orbit, roll maks 5 derajat,
FOV 48-54, tanpa hard cut. Timing kendaraan dalam cue disesuaikan
narasi: mobil cue 18 menyeberang sesudah orang (p~.61), mobil
cue 20 menyeberang bergantian (p~.42 dan p~.65, kamera whip-pan
di antaranya), drive() tidak lagi double-ease sehingga bump
joint cue 27 tepat p.5 dan truk cue 22/23 sesuai keyframe.
Elevasi kamera kendaraan dinaikkan supaya mobil/truk terbaca di
atas truss, azimuth cue 9/15/30/33/34/35 digeser menghindari
okklusi rumah/pohon/toll booth/rambu.

Wajah: decal 2D datar tetap, bukan classic smile polos. Mata
BESAR (sclera putih, iris, pupil, glint tercetak datar), alis 2D,
bulu mata 2D, kelopak atas tegas. Ekspresi per cue berubah:
smile / wide (mata+alis membesar) / o kaget / flat khawatir
(alis miring, mata menyipit) / blink berbulu mata. Tanpa geometri
3D menonjol. Semua karakter, dibedakan rambut/pakaian; nenek
varian lembut: alis+bulu mata tipis cokelat-abu, blush datar,
kacamata sejajar mata besar.

QC qc-targetlock/: contact-all.jpg frame tengah 35 cue,
triptych-moving.jpg awal/tengah/akhir cue target bergerak
1/3/4/6/8/18/20/21/22/23/27/32, face-before-after.jpg close-up
wajah full-size smile/o/flat/wide/grandma/crowd. Seek
deterministik 6 timestamp selisih 0, 0 pageerror, metadata
35 caption durasi 231,0s override TTS kosong 35/35, lower third
"You've Built a Bridge". Kelemahan jujur: start 10 cue masih di
luar frame pada 0,13 detik pertama transisi masuk; mobil cue
18/20 sebagian tertutup truss saat menyeberang (terbaca, tidak
penuh); Kevin cue 35 kecil di pull-back akhir; pohon stylized.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Mata decal diperbesar ke proporsi default muka Roblox (Woman/Classic Female): tiap mata 104x144 px dari kanvas 512x488 (~20% lebar, ~30% tinggi muka, sebelumnya 72x104), alis lebih lebar/tebal, bulu mata lebih panjang/tegas, mulut turun, ring kacamata nenek disesuaikan (gx .069, r .064). Ekspresi per cue tetap smile/wide/o/flat/blink. QC qc-bigeyes/before-after.jpg + close-after.png, 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

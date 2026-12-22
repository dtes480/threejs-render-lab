# #16 well hideout — Congratulations, You've Built a Secret Hideout Inside a Well

Sumber: video upload Damar 2026-12-21 (90.4s, VO Indonesia, transcript-id.txt,
source-frames/). ATM alur 100% sama urutannya, kalimat Inggris tulisan sendiri
bukan verbatim (script.md). 21 cue, 10 kata/cue, 138.6s, window 6.6s
(kata/1.6+0.3 bulat ke atas 0.2s).
Caption text = lirik + tag SFX bracket pendek 21/21 (63 tag), elevenLabsText/
ttsText kosong 21/21, sfxCues tag sama. Caption tampil di scene TANPA bracket
(studio menyembunyikan tag; data caption tetap memuat tag).
Scene three.js cutaway 1:1 meter: pria 1.72 kuning/biru, tentara 1.75 hijau+
helm, sumur dia dalam 0.90 kedalaman 4.2 rim 0.85, ember dia 0.30 di tali,
tombak 1.9 dipegang, granat 0.11 dipegang/dilempar busur, bed 1.55, meja
0.82 h0.7, lampu minyak h0.28 flicker/mati/nyala, rumah dinding 2.15,
pohon 4.2, pagar 0.95, hay bale dia 1.1. Manusia satu model utuh, mitten
melengkung simetris sendi padat gaya #12, tanpa jari segmented.
Animasi per cue: dive+splash, napas/bubble, gali tunnel sideways (plug
menyusut), gali naik ruang rahasia, udara habis, lampu mati, cabut batu
ventilasi, udara segar masuk, malam beam cahaya naik sumur, channel bengkok
blokir cahaya, hujan air naik, banjir ruang, tangga+platform tinggi, tentara
turun tali tombak bawah air, pintu batu engsel menutup, tombak kena batu
(spark), granat dilempar, shockwave ring cyan additive lewat tunnel, blast
chamber dead-end menyerap, musim kering air turun + batu asli dilem ke pintu,
congratulations. Air sumur animasi level hujan/kering, hujan partikel,
kamera close per cue.
QC: node --check modul ekstrak lolos; headless Chromium (playwright-core,
three lokal via route intercept unpkg) 21 frame midpoint 540x960 di qc/,
contact-sheet-16.png. Iterasi fix: shaft belakang saja (cue2 pria terlihat),
duduk/kneel/crouch sesuai tinggi ruang (cue6/12 tidak terbalik/tembus
plafon), batu vent tidak melayang (disembunyikan setelah cue8), blast chamber
tidak tertutup tanah, vent bengkok di bawah tanah, ring blast additive cyan
terbaca, caption tampil tanpa bracket.
Kelemahan tersisa (jujur): tekstur tanah strata masih bergaris cukup kuat;
cue4 pria melayang di slope + sekop kurang nempel tangan; cue7 pria di tepi
kanan frame; cue9 tentara di tepi kanan dekat hay; cue18 pria jatuh di bagian
atas frame; cue21 ruang kecil di frame lebar. Belum QC studio sandbox/menu
3.1 (VO Damar belum masuk; verifikasi nol amber setelah VO masuk).
VO + render manual Damar. Tanpa dispatch GitHub Actions, tanpa upload,
tanpa generate VO.

Fix tuntas kelemahan grafis 2026-12-21 (QC full-size 21 frame, iterasi 3x,
contact-sheet-16-fix1.png; caption/lirik/timing/preset tidak berubah):
(1) tekstur tanah strata dilunakkan: band wavy alpha rendah + clod lembut +
speckle rapat, tidak lagi bergaris keras; bumi diperpanjang ke bawah
sehingga tidak ada void langit di kamera rendah. (2) cue4 pria menaiki
tangga gali (climb steps) di slope, kaki stepping di atas anak tangga,
kedua mitten menggenggam shaft sekop, blade ke atas masuk tanah.
(3) cue7 pria duduk di bed di dalam frame, batu vent melintas plane depan
terbaca sampai lantai ruang. (4) cue9 kedua tentara masuk frame penuh,
jauh dari hay, beam cahaya sumur terbaca. (5) cue18 pria jatuh duduk di
bed di dalam frame penuh, lengan V, ring blast terbaca, bumi mengisi
frame bawah. (6) cue21 kamera lebih dekat, ruang mengisi frame, pria
duduk di bed lengan V wajah terlihat, tangan di bawah plafon.
Fix sekelas sekalian: cue3 sekop digenggam + kaki menapak, cue10/13
framing+grip+platform, cue11/17/19 subjek di dalam frame, cue14-16 spear
dipegang arah tip ke pintu batu, cue15/16/20 pria duduk di ledge tunnel,
boot menempel kaki, hujan tidak masuk ruang, plafon clearance kepala.
QC: node --check lolos; headless Chromium 21 frame midpoint 540x960;
META caps21 elevenLabsText/ttsText kosong, durasi 138.6, sfx63.
Kelemahan grafis tersisa: nol menurut QC full-size. Belum QC studio
sandbox/menu 3.1 (VO Damar belum masuk). VO + render manual Damar.

Fix2 audit independen 2026-12-21 (full-size 21 midpoint + start/end tiap cue,
contact-sheet-16-fix2.png; caption/lirik/timing tidak berubah): cue1 kedua
tentara masuk frame penuh profil lari, stagger start; cue2 mitten di sisi
badan terlihat; cue3/4/10/13 sekop digenggam dua mitten, blade ke tanah/
ke atas, ring di depan badan/pinggang, kaki menapak step/ledge; cue7 batu
vent tiba di lantai dekat pria; cue9/11/17/18 subjek masuk frame (tanpa
sliver pria cue17); hujan cue11/12 hanya di atas tanah, tidak masuk ruang;
channel ventilasi terlihat tipis di muka cutaway; cue13 pria menggali lalu
duduk platform tetap memegang sekop (tidak melayang kanan bawah); cue14-16
tentara masuk frame penuh sejak start, tombak menempel badan arah pintu,
mengikuti turun tali; cue19 pria duduk bed lebih besar/rendah; cue20 dua
tangan di pintu; tanah strata makin lunak (band alpha rendah + clod rapat),
tidak bergaris keras. QC: node qc.mjs 21 frame + transisi start/end 42
frame, META caps21 elevenLabsText/ttsText kosong durasi 138.6 sfx63.
Kelemahan grafis tersisa: nol menurut QC full-size midpoint+transisi.
Belum QC studio/menu 3.1 (VO Damar belum masuk). VO+render manual Damar.

Fix3 no-SD-painting overhaul 2026-12-21 (Damar complaint: disconnected,
blob clouds, SD detail; caption/lirik/timing/preset TIDAK berubah):
extensive fix dipilih atas regenerasi Gemini (21 cue cutaway terkunci,
regenerasi berisiko connector/alur). Sky gradient + awan sprite volumetrik
berbayang (blob sphere dihapus), bukit leaf-textured + treeline pinus
berlapis jauh, rumah gable+fondasi batu+timber diagonal+shutter+flower
box+woodpile+barrel, atap thatch bertemu di ridge (tidak menyilang),
fence cap+vines dihapus (broccoli), hay spiral-cap+twine+straw lepas,
pohon bark+root flare+26 cluster daun, tanah: 340 batu/clod tertanam
rata + akar bercabang + retak + edge stones di bukaan, shoring timber
tunnel/ruang, ruang plank wall+quilt+rug pattern+buku+kettle+crate,
sumur brace diagonal+mortar rim+moss+bucket staves, air caustics+ripple
rings, sekop blade spade extrude, pintu batu irregular, vent channel
stone-lined rings, fabric manusia + collar + boot cuffs. Bump map di
semua material utama. QC full-size cue 1-21 (3 batch, contact-sheet
qc/cue*.png): nol blob cloud, nol flat solid sky/ground/hay/fence/house,
semua elemen bertekstur+terhubung+tertumpu. META caps21
elevenLabsText/ttsText kosong durasi 138.6 sfx63, node --check lolos.
Gaya tetap stylized 3D cutaway (bukan fotoreal) tapi rich di semua
elemen. Belum QC studio/menu 3.1 (VO Damar belum masuk).
VO+render manual Damar, tanpa dispatch/upload/generate VO.

REFACTOR PENUH 2026-12-21 malam (Damar: #16 terburuk, grafis kacau, kayu
rumah tidak nyatu, nyemplung timba seperti perenang, tangan acak):
scene.html ditulis ulang dari nol (bukan tambal), caption/lirik/timing/cue
TIDAK berubah (hash blok CUE_TEXTS identik sebelum/sesudah, 21 cue x 6.6s
= 138.6s, SFX bracket 63, elevenLabsText/ttsText kosong 21/21).
Setting desa Vietnam era PD2/Vietcong: rumah kayu tiang panggung yang
tiangnya lanjut jadi kolom dinding sampai wall plate, balok lantai di atas
tiang, dinding papan di antara kolom + rel, kasau plate->ridge beam, atap
rumbia mengikuti kasau bertemu ridge roll, pintu/jendela berengsel + kusen,
tangga stringer tanah->lantai — semua sambungan overlap fisik, tidak
melayang/tembus. Pria baju ba ba hitam + caping, tentara helm baja +
seragam zaitun + puttee + senapan bolt-action + ransel, sumur batu + rangka
kayu + windlass + timba kayu stave/band besi, lampu minyak, tombak, granat
era. Tanpa properti modern.
Masuk sumur: lari -> panjat bibir sumur -> turun vertikal terkendali
hand-over-hand pegang tali, kaki menapak dinding sumur bergantian, masuk
air kaki dulu + splash/ripple, caping mengapung. Bukan gaya berenang;
bawah air jongkok tahan napas, gali tunnel prone sinkron muka galian.
Tangan mitten melengkung #12 (palm+fingers bend+thumb, sendi padat) via IK
dua-tulang: menggenggam tali/sekop dua tangan/tombak/lampu/pintu batu/batu
kamuflase tepat di grip; kaki IK menapak dinding/step/bed/platform.
Ekspresi muka per cue (fear/tense/determined/pain/relief/joy/surprise/
shout: alis, mata, mulut smile/frown/open, pipi) + gerak tubuh tidak flat,
blend antar cue. Earth cutaway satu solid extrude, cavity tunnel/ruang/
blast chamber terukir di outline mengikuti progres gali; vent channel
ramping stone-lined lurus->bengkok S; pintu batu engsel besi lipat ke
tunnel, tombak kena muka pintu (spark), granat busur->splash->tenggelam->
blast ring lewat tunnel dialihkan ke dead-end chamber; hujan/banjir/
platform+bed naik/musim kering kamuflase batu dilem; final pull-back
sistem rumah+sumur+ruang, pria wave di bed.
Lower third: STUDIO_SANDBOX.lowerThird {title, sub:'Mechly · How It
Works', style:'mechly'} + di getMetadata/meta + LT HTML scene + @mechly.
QC: node --check lolos; headless Chromium 21 frame midpoint full-size
540x960 + close-up rumah/masuk sumur/wajah-tangan/pintu-tombak/kamuflase
(qc-refactor/, contact-sheet-refactor.png), iterasi 7 round fix framing/
grip/pose/beam/vent/pintu/platform. Studio Mechly (bun :8812) mount
berhasil: scene jalan, durasi 02:18, menu 3.1 Lirik VO Timeline tampil,
cue VO 0.0/6.6..., chip SFX terparse, Override TTS kosong ("TTS dari
caption"); pill amber menu 3.1 belum bisa dinilai karena VO Damar belum
masuk (pill muncul setelah VO generate) — verifikasi nol amber setelah VO.
Kelemahan jujur tersisa: gaya tetap stylized 3D cutaway (bukan fotoreal);
dinding slope tunnel segitiga tanah besar di beberapa frame; cue4 pria
kecil saat ruang setengah tergali; LT brand studio tidak tampil di mount
QC (metadata LT ada, LT HTML scene tampil di preview mandiri; tampil di
studio tergantung setting brand LT). VO+render manual Damar, tanpa
dispatch/upload/generate VO, tanpa commit (koordinator serial).

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Mata diperbesar .024->.029 + pupil .014 + bulu mata. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

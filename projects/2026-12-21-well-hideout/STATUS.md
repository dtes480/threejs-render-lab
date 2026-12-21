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

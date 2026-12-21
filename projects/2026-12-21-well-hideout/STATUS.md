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

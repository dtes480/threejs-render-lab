# #17 electric motor — You Built an Electric Motor Piece by Piece

Sumber: https://www.facebook.com/share/v/1E9gBd5fmA/ (Linkipit, FR,
150.5s, 1440x2560, yt-dlp download 81MB di grasfam-content17/source/,
faster-whisper base fr transcript-fr.txt, contact frame source/contact.jpg).
ATM alur 100% sama urutannya (magnet pivot -> lock setengah putaran ->
magnet switchable -> coil tembaga -> arus putus -> coil di sekeliling
energize di depan -> donkey/carrot -> rotor/stator -> tangan tak cukup
cepat -> inverter -> sensor posisi -> tiga grup relay three-phase ->
12V vs 2 ton -> baterai lantai 400/800V -> magnet permanen -> inti
besi -> eddy current panas -> laminasi millefeuille -> komputer baca
pedal+sensor -> pedal request komputer dosis -> coolant -> pompa
radiator fan -> gear bagi 9 -> satu gear tanpa gearbox/starter ->
reverse urutan terbalik -> regen braking -> 130 km/h 150 rev/s ->
petrol buang panas vs 3/4 listrik -> congratulations), kalimat Inggris
tulisan sendiri bukan verbatim (script.md).
32 cue x 10 kata, window 6.6s (kata/1.6+0.3 bulat ke atas 0.2s),
durasi 211.2s. Caption = lirik + tag SFX bracket pendek 32/32 (96 tag),
elevenLabsText/ttsText kosong 32/32, sfxCues 96. Caption tampil tanpa
bracket.
Scene three.js workshop bench rich no-SD: blueprint mat, pegboard +
tools/poster/clock/lamp/monitor waveform, bench kayu, demo magnet axle,
spool coil tembaga, motor stator 9 coil tembaga glow per fase 3 grup,
rotor magnet merah/putih, housing fin, sensor disc+reader, inverter
PCB+kapasitor, controller PCB+pedal, baterai 12V, pack lantai 36 cell
+busbar+label 400V, radiator+fan berputar+pompa+hose coolant, gear
kecil/besar + roda ban tread, gauge km/h. Semua kabel/hose terhubung
dan hanya tampil saat relevan (audit disconnected: cable gating).
QC: node --check lolos; headless Chromium 32 frame midpoint 540x960
qc/cue*.png + contact-sheet-17.png, iterasi 4x (coil winding ke depan,
kabel di belakang/digating, pack/inverter/controller/cooling visibility
window, kamera cue 10/11/15/19/24/25, decor dinding masuk frame).
META caps32 empty=true dur211.2 sfx96.
Kelemahan grafis tersisa: nol SD/flat/disconnected menurut QC full-size;
gaya stylized 3D bench demonstrator, bukan fotoreal. Belum QC studio
sandbox/menu 3.1 (VO Damar belum masuk; nol amber setelah VO masuk).
VO + render manual Damar. Tanpa dispatch GitHub Actions, tanpa upload,
tanpa generate VO.

## Recreate Gemini 2026-12-21 (Damar: grafis/texture/spesifikasi ikuti 100% referensi)
Scene digenerate ulang via Gemini Helium Sangat menyeluruh ahsiap480 Plus
(prompt-recreate17.md, attempt1 error, attempt2 sukses 133.767 char),
texture/spec referensi: blue cutting mat grid+ruler, beech desk, grey wall,
tan pegboard, monitor, black tube frame rig+bearing, horizontal axle,
S/N bar magnet, pale stator disc rectangular copper coils, silver finned
inverter, U/V/W plugs both ends, orange HV, 12V clamped, flat cell pack,
ribbed laminated cylinder, radiator green fan, coolant hoses clamped
closed loop, gears meshing shafts bearings, wheel fork axle.
Fix lokal: Object.assign position crash, caption bracket SFX disembunyikan
di layar, sfxCues 96, kamera cue26/27 mundur.
Peraturan satisfying wajib/unsatisfying dilarang keras terkunci
PRODUCTION_RULES.md commit 0a245cb, diterapkan prompt+QC.
QC 32 frame contact-sheet-17-recreate.png, META caps32 empty dur211.2 sfx96.

## Sweep ekspresi + lower third (2026-12-21)
Tidak ada manusia/hewan tershot (cue8 hanya gag wortel metafora donkey,
cue10 "no human hand" tanpa tangan tampil), jadi tidak dipaksakan karakter.
Hanya lower third metadata: "Built an Electric Motor" /
"Piece by Piece · Mechly" / style mechly. Visual scene tidak diubah.
QC: qc-expression/ cue08,10,32 + studio-mount (mount OK, lower third HTML
style mechly, tanpa pageerror).
Caption/lirik/timing/SFX tidak berubah (32 caption, 96 SFX, 211.2 dtk,
override TTS kosong). Tanpa render/VO/upload/commit.

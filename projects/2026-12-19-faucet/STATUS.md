# #3 faucet — Every Faucet Is Just a Hole With a Lid

- Durasi: 155.6 detik, 11 cue (retime VO asli 2026-12-19 23:30 WIB, dari 79.4 detik).
- Alasan retime: rencana 2,0 kata/detik masih terlalu cepat untuk VO manual Damar (~1,05 kata/detik; contoh #4 cue2: 13 kata VO asli 12,4 detik dipaksa window 7s = pill amber 1,75x di menu 3.1). Data VO per cue tidak ada di VM, dipakai laju konservatif window = kata/1,0 + 0,6 detik jeda, bulat ke atas 0,2 detik. Lirik tidak dipotong lagi, VO tidak dipercepat (atempo 1,00x).
- Window per cue (detik): [13.6, 14.6, 14.6, 13.6, 14.6, 13.6, 14.6, 13.6, 13.6, 14.6, 14.6]. Start cue: 0.0, 13.6, 28.2, 42.8, 56.4, 71.0, 84.6, 99.2, 112.8, 126.4, 141.0, end 155.6.
- Lirik final di `script.md`; caption di `scene.html` terverifikasi persis kata per kata dengan script.md (11/11 cue), node --check modul lolos, timing scenes/sfxCues/captions/warp konsisten.
- Scene: `gemini-result-retimed.html` versi window VO asli diserahkan sebagai `scene.html` (warp piecewise-linear per cue ke timeline beat asli); backup versi 2,0 kata/detik di folder produksi `gemini-result-retimed-2wps.html`. Preset lower-third = judul konten ini.
- QC studio retimed 11 frame midpoint cue (studio-shots-retimed/ di folder produksi, readout 02:35): beat terbaca (spout chrome, stem ulir kuningan, washer karet, vanity kayu, jendela gunung); caption karaoke sinkron cue baru (6,8s cue1 "WITH A", 49,6s cue4 "GETS SOAKED WHILE", 148,3s cue11 "ONE JOB: OPENING"). Lower-third preset benar judul ini.
- Kelemahan jujur: gunung dan pohon cone flat di latar.
- Cek menu 3.1 Lirik VO Timeline: screenshot `studio-shots-retimed/menu-3.1-lirik-vo.png` di folder produksi; input start/end cue di 3.1 persis window baru di atas, pill cue hanya "VO" (tidak ada fitted/amber). Catatan jujur: VO Damar tidak ada di VM, jadi pill fitted tidak akan muncul di QC lokal — verifikasi akhir wajib setelah VO Damar masuk: nol pill amber (percepatan >1,15x), idealnya rate 1,00x tanpa fitted. Pill amber = gagal QC.
- VO: digenerate MANUAL oleh Damar via ElevenLabs/Gemini dari lirik final `script.md`. Agen tidak generate VO.
- Render: oleh Damar sendiri. JANGAN dispatch GitHub Actions, jangan upload YT/FB/Gofile tanpa perintah Damar.

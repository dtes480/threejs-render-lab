# #2 roof-tank — Your Roof Tank Is Stored Pressure

- Durasi: 78.2 detik, 11 cue.
- Lirik: lolos batas aman 2,0 kata/detik (plafon 2,2), cue maks 14 kata; window = kata/2,0 + 0,4 detik. Lirik final di `script.md`; caption di `scene.html` terverifikasi persis kata per kata dengan script.md (11/11 cue).
- Scene: `gemini-result-retimed.html` diserahkan sebagai `scene.html`; preset lower-third = judul konten ini.
- QC studio retimed 11 frame (studio-shots-retimed/, readout 01:18): rich — rumah cutaway 2 lantai (kamar mandi shower, dapur, kamar), tandon biru di menara baja, pipa + panah aliran, caption karaoke sinkron cue baru (3s cue1 "WATER TANK", 10s cue2 tank di tanah). Lower-third preset benar judul ini.
- Kelemahan jujur: bukit latar hijau flat, tekstur rumput foreground noisy/pixelated dan sepertiga bawah frame kosong rumput, pohon daun kartun flat.
- VO: digenerate MANUAL oleh Damar via ElevenLabs/Gemini dari lirik final `script.md`. Agen tidak generate VO.
- Setelah VO masuk: cek menu 3.1 Lirik VO Timeline di studio sandbox — wajib nol pill amber (percepatan >1,15x), idealnya rate 1,00x tanpa fitted. Pill amber = gagal QC.
- Render: oleh Damar sendiri. JANGAN dispatch GitHub Actions, jangan upload YT/FB/Gofile tanpa perintah Damar.

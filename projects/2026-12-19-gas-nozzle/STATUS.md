# #1 gas-nozzle — This Nozzle Never Knows Your Tank Is Full

- Build ulang v3 (Damar 2026-12-19 23:55 WIB): scene lama REJECT grafis kacau. Rasio benda 1:1 real world dalam meter: nozzle 0,28m, spout dia 0,02m, tangki motor 0,45m, motor 2,0x1,1m, pompa 1,5x0,9m, selang dia 0,025m, kanopi 5m. Cutaway via kamera dekat ke nozzle ukuran asli.
- Durasi 147,6 detik, 11 cue, lirik 141 kata tidak berubah, caption = lirik kata per kata terverifikasi 11/11. Window kata/1.0 + 0,6s jeda mengikuti laju VO asli Damar.
- Generate Gemini ahsiap480 Plus Helium Sangat menyeluruh, baris pertama prompt persis (send result as file .html). Sangat menyeluruh error berulang di beberapa percobaan (error/refusal), percobaan terakhir berhasil 136.998 karakter, node --check lolos.
- QC studio sandbox 11 frame midpoint cue: cue lebar (2,3) proporsi terbaca benar, motor utuh vs pompa vs tangki bawah tanah; cue dekat mekanisme terbaca, nozzle lebih kecil dari tangki.
- Kelemahan jujur: tangki cutaway cue dekat masih terbaca kotak amber transparan dengan outline merah, latar panel cokelat flat di cue dekat, diafragma ring merah kecil masih terlihat. Belum rich sempurna.
- Menu 3.1: input start 0,0-136,0 end 147,6, pill VO saja tanpa fitted/amber di QC lokal; verifikasi akhir setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
- Data test ElevenLabs langsung studio #3: cue1 13 kata VO 8,1s (window lama 13,6s, gap kosong 5,5s), cue2 14 kata VO 8,3s, laju terukur ~1,6-1,7 kata/detik. Window lama kata/1,0+0,6 terlalu panjang; animasi mengikuti konteks cue jadi tidak salah, yang salah window.
- Durasi 147,6s -> 92,4s. Window tiap cue = kata lirik/1,6 + 0,3s jeda, bulat ke atas 0,2s (angka dihitung kata ucapannya; P-trap = 2 kata ucap). Window: [9.2, 7.8, 7.8, 7.2, 9.2, 9.2, 9.2, 7.8, 9.2, 8.6, 7.2]. Start: 0.0, 9.2, 17.0, 24.8, 32.0, 41.2, 50.4, 59.6, 67.4, 76.6, 85.2, end 92.4. Lirik final tidak diubah, caption = lirik + tag SFX bracket pendek 11/11, elevenLabsText/ttsText kosong (koreksi 07:23 tetap).
- Timeline animasi di-warp piecewise-linear per cue mengikuti window baru (captions/scenes/sfxCues/TOTAL_DURATION konsisten, node --check modul lolos), aksi tetap sinkron konteks cue-nya.
- QC ulang studio sandbox: frame midpoint cue 1/4/8/11 + screenshot menu 3.1 di folder produksi `studio-shots-retime16/` (readout total 01:32), input start/end 3.1 = window baru, pill VO saja tanpa fitted/amber di QC lokal; caption sinkron. Verifikasi akhir nol pill amber setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

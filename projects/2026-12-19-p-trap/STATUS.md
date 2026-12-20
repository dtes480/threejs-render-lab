# #5 p-trap — A Glass of Water Blocks the Sewer

- Scene Gemini ahsiap480 Plus Helium Sangat menyeluruh (tidak turun Menengah), baris pertama prompt persis (send result as file .html). Generate error/refusal/hang beberapa kali sebelum berhasil 130.586 karakter, node --check lolos.
- Durasi 136,6 detik, 11 cue, lirik 130 kata tidak berubah, caption = lirik kata per kata terverifikasi 11/11. Window kata/1.0 + 0,6s jeda mengikuti laju VO asli Damar.
- Rasio 1:1 meter: wastafel 0,55m, toilet 0,70m, grate 0,10m, pipa trap dia 0,04m, waste pipe 0,075m, vent 0,05m, gelas 0,09x0,12m. Detail trap via kamera dekat, cutaway tetap 1:1, tanpa manusia/tangan.
- SFX diperbaiki sebelum QC/commit sesuai aturan 2026-12-20: elevenLabsText, ttsText, dan sfxCues 11/11 hanya tag bracket pendek terparse (maks ~4 kata nama bunyi, mis. [brush scrubbing] [drain gurgling]), tanpa lirik manusia, tanpa prosa durasi. Caption text lirik final tanpa bracket.
- QC studio sandbox 11 frame midpoint cue, readout 02:16, caption sinkron: diorama kamar mandi + cutaway bawah lantai terbaca, segel air di lekukan U, gas hijau tertahan, vent ke atap cue 10-11.
- Kelemahan jujur: cue 2 lantai putih foreground agak flat/kosong; cue 4-6 latar cutaway bergelembung seperti bawah air dan corong drain terlihat lebih besar dari grate 0,10m; cermin hitam flat; cue 10-11 rumah dollhouse sisi beige flat, awan kartun. Belum rich sempurna.
- Menu 3.1: input start 0,0-123,0 end 136,6, pill VO saja tanpa fitted/amber di QC lokal; verifikasi akhir setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
- Data test ElevenLabs langsung studio #3: cue1 13 kata VO 8,1s (window lama 13,6s, gap kosong 5,5s), cue2 14 kata VO 8,3s, laju terukur ~1,6-1,7 kata/detik. Window lama kata/1,0+0,6 terlalu panjang; animasi mengikuti konteks cue jadi tidak salah, yang salah window.
- Durasi 136,6s -> 85,2s. Window tiap cue = kata lirik/1,6 + 0,3s jeda, bulat ke atas 0,2s (angka dihitung kata ucapannya; P-trap = 2 kata ucap). Window: [6.6, 7.8, 9.2, 7.8, 7.8, 7.2, 7.2, 6.6, 8.6, 7.8, 8.6]. Start: 0.0, 6.6, 14.4, 23.6, 31.4, 39.2, 46.4, 53.6, 60.2, 68.8, 76.6, end 85.2. Lirik final tidak diubah, caption = lirik + tag SFX bracket pendek 11/11, elevenLabsText/ttsText kosong (koreksi 07:23 tetap).
- Timeline animasi di-warp piecewise-linear per cue mengikuti window baru (captions/scenes/sfxCues/TOTAL_DURATION konsisten, node --check modul lolos), aksi tetap sinkron konteks cue-nya.
- QC ulang studio sandbox: frame midpoint cue 1/4/8/11 + screenshot menu 3.1 di folder produksi `studio-shots-retime16/` (readout total 01:25), input start/end 3.1 = window baru, pill VO saja tanpa fitted/amber di QC lokal; caption sinkron. Verifikasi akhir nol pill amber setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

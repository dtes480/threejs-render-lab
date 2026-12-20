# #4 A Hillside House Fights the Whole Slope
- Scene v2 regenerate Gemini ahsiap480 Plus, 140.6 detik, 11 cue.
- Window mengikuti VO asli Damar ~1.05 kata/detik: cue2 13 kata VO 12.4s, window 13.6s. Window = kata/1.0 + 0.6s jeda. Lirik final di script.md, caption scene persis kata per kata 11/11 terverifikasi.
- Grafis diperbaiki dari v1: pohon pinus berlapis bukan cone polos, gunung bergerigi berstrata bukan poligon flat. QC studio 11 frame, readout 02:20. Lemah jujur: foreground rumput blur di bawah frame, tekstur tanah blok-blok.
- Bukti menu 3.1: input start 0.0-128.0 end 140.6, pill hanya VO. VO Damar belum masuk VM, verifikasi akhir nol pill amber setelah VO masuk.
- VO manual Damar via ElevenLabs/Gemini. Render oleh Damar. Jangan dispatch GitHub Actions.

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
- Data test ElevenLabs langsung studio #3: cue1 13 kata VO 8,1s (window lama 13,6s, gap kosong 5,5s), cue2 14 kata VO 8,3s, laju terukur ~1,6-1,7 kata/detik. Window lama kata/1,0+0,6 terlalu panjang; animasi mengikuti konteks cue jadi tidak salah, yang salah window.
- Durasi 140,6s -> 87,6s. Window tiap cue = kata lirik/1,6 + 0,3s jeda, bulat ke atas 0,2s (angka dihitung kata ucapannya; P-trap = 2 kata ucap). Window: [8.6, 8.6, 7.8, 7.8, 7.8, 7.8, 7.8, 7.2, 7.8, 8.6, 7.8]. Start: 0.0, 8.6, 17.2, 25.0, 32.8, 40.6, 48.4, 56.2, 63.4, 71.2, 79.8, end 87.6. Lirik final tidak diubah, caption = lirik + tag SFX bracket pendek 11/11, elevenLabsText/ttsText kosong (koreksi 07:23 tetap).
- Timeline animasi di-warp piecewise-linear per cue mengikuti window baru (captions/scenes/sfxCues/TOTAL_DURATION konsisten, node --check modul lolos), aksi tetap sinkron konteks cue-nya.
- QC ulang studio sandbox: frame midpoint cue 1/4/8/11 + screenshot menu 3.1 di folder produksi `studio-shots-retime16/` (readout total 01:27), input start/end 3.1 = window baru, pill VO saja tanpa fitted/amber di QC lokal; caption sinkron. Verifikasi akhir nol pill amber setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

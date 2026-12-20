# #6 rooftop-pool — 240 Tons of Water Parked on a Roof

- Scene Gemini ahsiap480 Plus Helium Sangat menyeluruh (tidak turun Menengah), baris pertama prompt persis (send result as file .html). v2 131.517 karakter node --check lolos; iterasi v3 dengan prompt perbaikan QC ditolak (lantai kosong, kolom oranye, skyline tetap raksasa) sehingga kembali ke v2.
- Durasi 141,6 detik, 11 cue, lirik 135 kata tidak berubah, caption text = lirik kata per kata + tag SFX terverifikasi 11/11. Window kata/1.0 + 0,6s jeda mengikuti laju VO asli Damar.
- Rasio 1:1 meter: kolam 20x8x1,5m = 240 m3 = 240 ton, lantai hotel 3,2m, kolom bawah kolam 0,8x0,8m vs normal 0,5x0,5m, balok 0,6x0,9m, mobil 4,5x1,8x1,5m, lounger 1,9x0,65m, railing 1,1m, sand filter dia 1,2m, pipa dia 0,15m. Tanpa manusia/tangan.
- SFX koreksi Damar 2026-12-20 07:23 WIB: kotak Teks ElevenLabs (TTS) dikosongkan, elevenLabsText dan ttsText kosong 11/11 cue; tag bracket pendek terparse (maks ~4 kata, mis. [water splashing] [concrete creaking]) pindah ke dalam caption text bersama lirik manusia; studio mengirim tag ke ElevenLabs dan menyembunyikannya dari caption layar, terverifikasi di menu 3.1 (mode caption, tag tampil sebagai chip). sfxCues tetap tag pendek yang sama.
- QC studio sandbox 11 frame midpoint cue, readout 02:21, caption sinkron tanpa tag terlihat di layar: kolam infinity + cutaway menara + panah beban ke fondasi terbaca, membrane/tiling cue 8, plant room cue 10.
- Kelemahan jujur: skyline latar jendela oranye terlalu besar mendominasi separuh atas; tanah bawah gelap agak flat; cue 3 mobil ghost kecil di tepi kiri kurang terbaca sebagai 160 mobil; cue 7 cutaway pori beton terbaca seperti papan kayu cokelat dengan coretan hitam, bukan beton abu; cue 6 kolom menghalangi tengah frame; lantai hotel sebagian dollhouse kayu. Belum rich sempurna.
- Menu 3.1: input start 0,0-127,0 end 141,6, pill VO saja tanpa fitted/amber di QC lokal; verifikasi akhir setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
- Data test ElevenLabs langsung studio #3: cue1 13 kata VO 8,1s (window lama 13,6s, gap kosong 5,5s), cue2 14 kata VO 8,3s, laju terukur ~1,6-1,7 kata/detik. Window lama kata/1,0+0,6 terlalu panjang; animasi mengikuti konteks cue jadi tidak salah, yang salah window.
- Durasi 141,6s -> 89,0s. Window tiap cue = kata lirik/1,6 + 0,3s jeda, bulat ke atas 0,2s (angka dihitung kata ucapannya; P-trap = 2 kata ucap). Window: [8.6, 9.2, 6.6, 8.6, 8.6, 6.6, 6.6, 8.6, 9.2, 7.2, 9.2]. Start: 0.0, 8.6, 17.8, 24.4, 33.0, 41.6, 48.2, 54.8, 63.4, 72.6, 79.8, end 89.0. Lirik final tidak diubah, caption = lirik + tag SFX bracket pendek 11/11, elevenLabsText/ttsText kosong (koreksi 07:23 tetap).
- Timeline animasi di-warp piecewise-linear per cue mengikuti window baru (captions/scenes/sfxCues/TOTAL_DURATION konsisten, node --check modul lolos), aksi tetap sinkron konteks cue-nya.
- QC ulang studio sandbox: frame midpoint cue 1/4/8/11 + screenshot menu 3.1 di folder produksi `studio-shots-retime16/` (readout total 01:29), input start/end 3.1 = window baru, pill VO saja tanpa fitted/amber di QC lokal; caption sinkron. Verifikasi akhir nol pill amber setelah VO Damar masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

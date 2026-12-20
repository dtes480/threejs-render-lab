# #3 faucet — audit alur 100% (Damar 2026-12-20 08:11 WIB)

Scene di-regenerate (bukan cukup ganti caption): urutan visual lama menyimpang dari referensi.
Gemini ahsiap480 Plus, Helium Sangat menyeluruh, baris pertama prompt persis `(send result as file .html)`,
paste via type camofox-agent --trace, selector kirim persis "Kirim pesan". Generate error/refusal 9x
sebelum berhasil (tidak turun Menengah); hasil akhir 117.043 karakter, node --check modul lolos.
Fix lokal terukur setelah QC: exposure 1.15->0.92, fog 0.018->0.006, kartu rumput 0.24x0.28m->0.07x0.10m,
emotion field ditambah mengikuti state. Caption/alur tidak diubah oleh fix lokal.

## Deviasi alur naskah lama (11 cue) vs transkrip referensi gRfgS4EjNyE, per cue lama
1. Cue1 lama: payoff "hole with a lid" + banjir dipindah ke hook depan. Referensi membuka dengan
   James/Taka jalan jauh tiap mandi ke pancuran mata air lereng gunung. Hook referensi hilang total.
2. Cue2 lama: pipa masuk rumah langsung banjir jadi kolam. Referensi: air enak tapi bolak-balik tiap
   hari capek (motivasi), lalu pipa disambung, lalu air ngucur terus lantai jadi kolam DAN sandal
   mengambang. Motivasi capek + sandal mengambang hilang, tiga beat terkompres jadi satu.
3. Cue3 lama: batang berulir + karet menutup lubang. Referensi: keran dipasang di ujung pipa, isinya
   batang berulir KAYAK BAUT ujungnya karet; diputar batang turun, karet menutup rapat lubang air,
   AIR BERHENTI. Contoh baut + hasil air berhenti hilang.
4. Cue4 lama: satu jalur kepala basah punggung kering. Sesuai beat referensi (satu-satunya cue yang utuh).
5. Cue5 lama: kaleng bolong jadi shower. Referensi: kaleng bolong dipasang di ujung keran, air menyebar
   kena SELURUH BADAN. Hasil seluruh badan hilang.
6. Cue6 lama: air gunung membeku "datang", pemanas + pipa kedua. Referensi: masalah berikutnya air
   gunung dingin kebangetan sampai GIGI GEMELETUK, baru pemanas + pipa kedua. Gigi gemeletuk hilang,
   urutan sebab-akibat kabur ("arrives" seolah air dingin baru muncul belakangan).
7. Cue7 lama: dua keran susah seimbang, melepuh lalu kedinginan. Referensi: sekarang ada keran panas
   dan keran dingin; ngatur suhu susah, kebanyakan panas KAYAK UDANG REBUS, kebanyakan dingin
   MENGGIGIL LAGI. Contoh udang rebus + loop menggigil lagi hilang.
8. Cue8 lama: dua pipa satu tuas, bola bolong di antara karet. Referensi: dua pipa disatukan ke satu
   keran bertuas, isinya bola bolong yang DIJEPIT karet. Hampir sesuai.
9. Cue9 lama: miring kiri panas kanan dingin tengah hangat, gesekan menipiskan karet. Referensi:
   tuas kiri bola MUTER lebih banyak membuka pipa panas, kanan lebih banyak pipa dingin, tengah hangat;
   tiap digeser bola menggesek karet, lama-lama tipis, KERAN NETES. Mekanisme bola muter membuka pipa
   + akibat netes hilang/dipindah.
10. Cue10 lama: sampai netes, ganti dua piringan keramik satu diam satu muter jarang aus. Referensi:
    ganti keran isi dua piringan keramik BOLONG, satu diam satu IKUT TUAS, keramik KERAS tidak cepat
    tipis. Bolong + ikut tuas + alasan keras hilang.
11. Cue11 lama: angkat putar air hangat, semua keran buka-tutup lubang. Referensi: tuas DIANGKAT air
    keluar, KIRI PANAS KANAN DINGIN, ternyata semua keran kerjanya sama buka tutup lubang air.
    Demo kiri/kanan hilang, "warm water" karangan sendiri, payoff sudah dipakai di cue1.

## Perbaikan
- Naskah baru 17 cue mengikuti 16 beat referensi satu per satu dalam urutan persis (hook mata air ->
  capek bolak-balik -> pipa -> banjir sandal mengambang -> keran batang kayak baut -> diputar karet
  menutup lubang air berhenti -> satu jalur kepala basah punggung kering -> kaleng bolong seluruh
  badan -> dingin gigi gemeletuk -> pemanas + pipa kedua -> udang rebus/menggigil lagi -> satu tuas
  bola bolong dijepit karet -> kiri/kanan/tengah -> gesekan tipis netes -> dua piringan keramik
  bolong satu diam satu ikut tuas keras -> angkat air keluar kiri panas kanan dingin -> payoff buka
  tutup lubang air). Nama Taka diganti James. Kalimat Inggris tulisan sendiri, makna tiap beat sedekat
  mungkin, bukan salinan/terjemahan kata per kata transkrip.
- Durasi 98.2s (11 cue lama) -> 133.0s (17 cue, 203 kata). Window kata/1.6 + 0.3s jeda bulat ke atas
  0.2s: [7.8,7.8,7.2,7.8,7.8,8.6,7.8,7.8,6.6,8.6,7.8,8.6,8.6,6.6,8.6,7.8,7.2].
- SFX: elevenLabsText/ttsText kosong 17/17, tag bracket pendek maks ~4 kata di dalam caption text
  bersama lirik, sfxCues tag yang sama. Caption scene = lirik script.md + tag, terverifikasi 17/17.
- Object 3D part bernama PBR (springGroup, pipeGroup, screwFaucetGroup threadedStem/rubberWasher/
  seatHole, perforatedCanGroup, heaterGroup, hotTapGroup, coldTapGroup, ballMixerGroup
  hollowBall/rubberSeals, ceramicCartridgeGroup fixedDisc/leverDisc, bathroomGroup, sandalsGroup),
  rasio 1:1 meter di brief (keran 0.18m, stem dia 0.012m, bola/disc dia 0.035m, kaleng dia 0.09m,
  pipa dia 0.02m, wastafel 0.55m, heater 0.45x0.9m, sandal 0.28m).

## QC studio sandbox
- Frame midpoint 17 cue di folder produksi `studio-shots-flow/` (readout total 02:13), caption sinkron.
  Terbaca jelas: cue1 pancuran mata air, cue4 banjir + sandal mengambang besar, cue5 keran ulir
  kuningan, cue15/17 keran tuas + piringan keramik.
- Menu 3.1 Lirik VO Timeline: screenshot `studio-shots-flow/menu-3.1-lirik-vo.png`, input start persis
  window baru (0.0 ... 125.8, end hanya cue terakhir 133.0), pill 17x "VO" saja tanpa fitted/amber.
  VO Damar tidak ada di VM; verifikasi akhir nol pill amber wajib setelah VO masuk.
- Kelemahan jujur: cue8 semprotan kaleng dan cue12 bola mixer washed-out pucat, keran kecil di depan
  jendela; latar stage F pucat dan separuh bawah frame kosong putih; tanah stage A tekstur aneh.
  Alur/urutan visual sudah persis referensi; grafis belum rich merata di semua cue.
- VO manual Damar, render manual Damar. Agen tidak dispatch GitHub Actions, tidak upload, tidak generate VO.

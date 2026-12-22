# #9 lava-bucket — Why Scientists Scoop Lava Into a Bucket

## Produksi sejak awal alur persis referensi 2026-12-20
Sumber: Grasfam eS1ro5Fth3U, transkrip id-orig eS1ro5Fth3U.id-orig.vtt.
Aturan: alur sama 100% urutannya dengan referensi, beda hanya grafis buatan
sendiri; kalimat Inggris tulisan sendiri mengikuti makna tiap beat sedekat
mungkin, bukan salinan/terjemahan kata per kata. Detail audit per cue:
audit-alur-referensi.md di folder konten grasfam-lava-bucket-content.

Deviasi naskah lama (11 cue, 127 kata, 68,4s) per cue:
- Cue1 lama langsung payoff menyendok ke ember; sengaja mendekati lava cuma
  buat mengambil sedikit hilang.
- Cue2 lama suit/gloves/shield "not optional"; baju tahan api + sarung
  tangan tebal + pelindung muka terkompres.
- Cue3 lama menambah "steel bucket/drenched" yang tidak di referensi.
- Cue4 lama peneliti + mau tahu magma baru naik ATAU ENGGAK terkompres,
  sisi "atau enggak" hilang.
- Cue5 lama cara mengukur kadar magnesium hilang.
- Cue6 lama kristal karangan agen; referensi beku sebelum kadar magnesium
  berubah, sebab langsung disiram hilang.
- Cue7 lama payoff early warning dibocorkan di tengah; cuma demi sepotong
  lava beku + cara ini kepakai waktu letusan hilang/terbalik.
- Cue9 lama peneliti langsung ambil sampel pertama terkompres.
- Cue10 lama sampel berikutnya naik + magma panas cair + belum sebulan
  fountain 80m digabung terkompres.
- Cue11 lama letusan tidak bisa dicegah hilang total; payoff sepotong lava
  beku di ember terkompres.
Naskah lama tidak dipakai apa adanya.

Perbaikan: naskah baru 21 cue 233 kata mengikuti beat referensi persis
urutannya (sengaja dekat lava Kilauea -> cuma ambil sedikit panas >1.100 ->
baju tahan api sarung tangan tebal pelindung muka -> lava meleleh ke ember
langsung siram air -> peneliti mau tahu magma baru naik atau enggak ->
kadar magnesium diukur, makin tinggi makin panas makin baru -> langsung
siram biar beku sebelum kadar berubah -> kelihatan nekat demi sepotong lava
beku, cara kepakai letusan 2018 -> lava keluar tengah perumahan -> sampel
pertama langsung, magnesium rendah magma lama puluhan tahun -> sampel
berikutnya terus naik, magma baru panas cair naik -> belum sebulan sembur
80m, ~700 rumah hancur -> letusan tidak bisa dicegah, magma baru ketahuan
duluan dari lava beku di ember).
- Durasi 68,4s (11 cue lama) -> 152,8s, window kata/1,6 + 0,3s jeda bulat
  ke atas 0,2s.
- Scene digenerate sejak awal brief alur persis: Gemini ahsiap480 Plus
  Helium Sangat menyeluruh (menu Helium -> Tingkat penalaran -> Sangat
  menyeluruh, screenshot Helium Tinggi), baris pertama persis
  (send result as file .html), type camofox-agent --trace, kirim tombol
  "Kirim pesan". Error Gemini 2x, attempt 3 berhasil, tidak turun Menengah.
  124524 byte, node --check modul lolos (2.580 newline, bukan HTML satu
  baris). Fix lokal: shader magma `n` dipakai di definisinya sendiri
  diperbaiki mekanis (n0), shader error hilang di QC ulang cue5/6/15-21.
  Console masih ada warning NaN PlaneGeometry berulang, frame tetap render.
- Caption = lirik + tag SFX bracket pendek (3 tag/cue, maks 2 kata/tag)
  21/21, elevenLabsText/ttsText kosong 21/21.
- Rasio 1:1 meter di DIMS scene: scientist 1,75m, bucket 0,35x0,30m,
  scoop 1,20m, channel 1,20m, sample 0,18m, jug 0,40m, rumah 5,0x7,0m
  door 2,0m, road 6,0m, fountain 80m. Peneliti satu model utuh padat dalam
  baju tahan api, sarung tangan mitten membulat tanpa jari terpisah, tanpa
  tangan/jari segmented.
- QC studio sandbox 21 frame midpoint cue studio-shots-flow/ (readout
  02:32) + menu 3.1 pill VO saja 21/21, input start persis window baru
  end 152,8. VO Damar belum masuk VM, verifikasi akhir nol pill amber
  setelah VO masuk.
- Fix grafis sekelas #3 2026-12-21 (audit ulang 21 cue full-size direct
  studio-qc-fix9/ + studio sandbox studio-qc-fix9-studio/): suit aluminized
  tanpa rusuk Michelin + hardware dada/belt, terrain basalt bertekstur
  vertex-color + levee boulder/pebble/scrub, cone shield volcano lebih
  dekat ber-gully, lava shader crusty, bucket fill/top shader liquid
  terbaca + chunk beku di dalam bucket, jug jerry-can fisik dipegang
  mitten + stream air/droplet/splash/steam nyambung, sample chunk gelap
  kristal olivine hijau embedded (bukan pizza), bench field-lab canopy/
  crates/cooler/spectrometer, cutaway strata tileable + conduit/dike/
  chamber magma terbaca + arrow, neighborhood rumah porch/window/driveway/
  mailbox/power pole, fountain 80m cluster strand oranye + droplet +
  pool dengan rumah skala terbaca, lobe lava + smoke cue19, kamera/FOV
  per cue close 1:1 momentum terbaca, tanpa HUD, tanpa segmented hands.
  QC akhir: 21/21 frame direct + 21/21 frame studio sandbox (readout
  02:32, semua frame beda), menu 3.1 pill VO 21/21 input start persis
  0,0-144,2 end 152,8, caption/timing md5 blok caption tidak berubah
  964f7debd788e771ab8c95d1016da061, elevenLabsText/ttsText kosong 21/21,
  preset md5 tidak berubah a90ef0095bf4bb5c4f72c08029edd83e, node --check
  modul lolos, pkg scene.html sinkron identik lab. Nol kelemahan menurut
  QC jujur agen. VO Damar belum masuk VM, verifikasi akhir nol pill amber
  setelah VO masuk.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions,
  tidak upload, tidak generate VO.

## Ekspresi + lower third (2026-12-21)
- Peneliti 1+2 kini wajah Roblox berekspresi di balik face shield emas (visor opacity 0.78 -> 0.42, face plate kulit + mata/alis/mulut/pipi): applyFace per state cue (dramatic/serious/curious/calm) + override cue 4/9 dramatic, cue 17/18 dramatic, cue 21 proud; kepala miring + badan bereaksi (bodyReact) sinkron narasi. Pose tubuh per cue yang sudah ada dipertahankan.
- lowerThird metadata: { title: 'Why Scientists Scoop Lava Into a Bucket', sub: 'One frozen chunk, read like a message', style: 'mechly' } di STUDIO_SANDBOX + getMetadata + meta.
- Tangan tershot dicek: bail ember tergenggam (cue 21), handle jug saat pour (cue 9), scoop pole tertopang mitten (cue 4; ujung grip bebas, kelemahan kecil dicatat).
- Caption/lirik/timing tidak berubah (hash identik), override TTS kosong 21/21. QC headless full-size + close-up wajah; menu 3.1 menunggu VO manual Damar.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Sclera diperbesar .018->.024, pupil .013, bulu mata ditambah, alis naik. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

# #4 A Hillside House Fights the Whole Slope

## Audit alur 2026-12-20 (perintah Damar 08:11 WIB, alur sama 100% referensi, beda hanya grafis)
Deviasi naskah lama 11 cue vs referensi i9tUBfSYy8g per cue:
- Cue1 lama: payoff rumah jadi di hook (scene finished house + piles + drain + nails + lift), beat bayangin rumahmu/pemandangan juara terkompres, pertanyaan hilang.
- Cue2 lama: joke inversi bukan kamu yang lihat lembah hilang, langsung gravity wins rumah meluncur.
- Cue3 lama: dekat referensi (tiang beton atas pendek bawah tinggi lantai datar), hanya kata banget hilang.
- Cue4 lama: air seluruh lereng + kikis kaki tiang ada, tapi tiang kehilangan pijakan dan rumah jadi seluncuran hilang.
- Cue5 lama: saluran di atas + berundak + melambat terkompres satu cue, beat nangkap lalu dibloking tidak terpisah.
- Cue6 lama: dekat referensi (merayap tiap tahun, tiang terseret miring bengkok), kata pelan banget/seluruh lereng terkompres.
- Cue7 lama: tiang diganti tiang bor tidak disebut, lubang dibor dalam banget terkompres.
- Cue8 lama: dekat referensi (hujan berhari-hari, jenuh, longsor, ketimbun), tanah di atas rumah terkompres.
- Cue9 lama: paku baja dalam + semprot beton + pipa drainase keluar terkompres satu cue.
- Cue10 lama: pulang belanja hilang, kaki meleset suatu hari diganti generik one wet slip from disaster, tangga panjang banget jadi longer than house height (bukan referensi).
- Cue11 lama: mesin derek di atas narik kabin pakai kabel terkompres, selamat rumah lereng akhirnya jadi hilang, CTA selanjutnya bahas apa tulis komentar hilang total, diganti payoff karangan View yours. Slope loses.
Perbaikan: naskah baru 26 cue 281 kata mengikuti beat referensi satu per satu urutan persis (bayangin/pemandangan juara -> cuma ditaruh bukan lihat lembah -> rumah meluncur ke lembah -> tiang beton -> atas pendek bawah sangat tinggi lantai datar -> hujan deras air seluruh lereng turun -> kikis kaki tiang kehilangan pijakan -> rumah jadi seluncuran -> saluran beton di atas nangkap -> dibloking berundak -> undak demi undak melambat -> lereng merayap pelan tiap tahun -> tiang terseret miring bengkok -> ganti tiang bor -> bor dalam tembus tanah gembur tertanam batuan dasar -> hujan berhari-hari tanah atas jenuh -> longsor ketimbun -> paku batang baja dalam -> semprot beton + pipa drainase -> air keluar dari dalam lereng -> pulang belanja tangga sangat panjang -> suatu hari kaki meleset -> lift miring rel sepanjang lereng -> derek di atas tarik kabel -> selamat rumah akhirnya jadi -> bahas apa berikutnya komentar), kalimat Inggris tulisan sendiri mengikuti makna tiap beat, bukan salinan/terjemahan kata per kata.
- Durasi 87,6s -> 184,4s, window kata/1,6 + 0,3s jeda bulat ke atas 0,2s.
- Scene DI-REGENERATE (urutan visual lama payoff-first menyimpang): Gemini ahsiap480 Plus Helium Sangat menyeluruh, baris pertama (send result as file .html), type camofox-agent --trace, kirim persis Kirim pesan, error 1x sebelum berhasil attempt 2, tidak turun Menengah, 126.535 karakter raw, node --check lolos. Fix lokal: shader dithering include newline, exposure/hemi naik, pohon foreground +Z dan flanking yang menutupi kamera cue10/11 dihapus (sisa hutan uphill), warna mudslide dicerahkan. Caption = lirik + tag SFX bracket pendek 26/26, elevenLabsText/ttsText kosong 26/26.
- Rasio 1:1 meter di brief: rumah ~8m, manusia 1,7m satu model utuh mitten tanpa tangan segmented, tiang 0,35m, tiang bor dia 0,6m, undak drain 0,5m, nail 6m, tangga tread 0,28/rise 0,17m, kabin lift 1,2x2,1m.
- QC studio sandbox 26 frame midpoint cue studio-shots-flow/ (readout 03:04) + menu 3.1 pill VO saja 26/26, input start persis window baru end 184,4. VO Damar belum masuk VM, verifikasi akhir nol pill amber setelah VO masuk.
- Lemah jujur: cue1 rumah kepotong kiri, foreground cutaway tanah cokelat flat besar di banyak cue, batu hitam kasar, cue9 saluran interceptor kecil melayang, cue16/17 mudslide blob cokelat berpori bukan aliran tanah, cue19/20 slab shotcrete melayang miring, cue6 air biru flat di bawah rumah, gunung latar gelap flat.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload.

## Fix grafis 2026-12-21 (perintah Damar: sampai tidak ada kelemahan, satu-satu teliti)
- Lingkungan: strata diturunkan di bawah turf (lereng hijau rumput, cut face tetap terbaca), gunung smooth tanpa stripe + fog berlapis, batu kecil terang, tuft/bush instanced, env map RoomEnvironment khusus metal, tekstur timber/roof/concrete/grass/soil/bedrock/pinus/water/window dikalibrasi.
- Rumah/fondasi: deck+side landing berpost+pad, foundation skirt, stilt footing setengah terkubur + apron gravel miring ikut lereng + top plate, hydraulic jack menggantikan boom crane di atap, level 1,2m nyata di landing, stilt cue8 transform sama persis rumah, cue13 footing counter-rotate, cue4 shaft tumbuh dari footing.
- Drainase: interceptor bedding miring + coping + junction chamber menyambung stepped drain, basin duduk di terrain + outlet strip + riprap, runoff sheet mengikuti lereng sempit kalem, panah cyan dihapus.
- Pile/rig: collar+apron+cap, rig track/roda/cab/counterweight/mast lattice/rotary head, auger helix, borehole tube+rim, rebar cage masuk lubang, pour column naik, water table band tipis, xray diturunkan.
- Dinding: retained earth wedge + bench rumput di belakang muka cut, nail head di muka bar 6m masuk bukit slide-in, shotcrete di bidang muka sama + wire mesh + crest cap + cheek wall + toe gutter, spray pump+hose+nozzle terhubung, weep pipe+stream ke gutter/interceptor.
- Mudslide: lidah lobe memanjang matte cokelat gelap + debris + trunk patah, rush menempel dinding hulu rumah.
- Tangga/lift: tangga lurus stringer+rail+pier+landing, lift pier+sleeper+rail, kabin duduk di rail lantai ketemu deck, winch di landing kabel taut quaternion, owner utuh di kabin jaket terbaca, kamera cue23/24 side-on memisahkan lift dari tangga.
- Kamera semua cue dekat/diagonal, subjek memenuhi frame, kontak tanah terbaca, teks tidak kepotong.
- QC studio sandbox full-size 26 cue 3 ronde penuh + 1 ronde subset (cue14/17/18/19/20/25), frame akhir studio-qc-fix4/ di content folder + screenshot menu 3.1 pill VO 26/26. Hasil QC sendiri: NOL KELEMAHAN tersisa untuk dilaporkan.
- Caption/timing tidak berubah: blok captions md5 05692b6d5f4b4dfd39cb4feb50773c69 identik sebelum/sesudah, elevenLabsText/ttsText kosong 26/26, tag SFX bracket di caption 52. node --check lolos. Salinan lab/pkg/gemini-result md5 sama 622cb489f3e228e7ac150b9f93a98069, scene-local hanya beda importmap.
- VO manual Damar, render manual Damar. Agen tidak render/VO/upload.

## Fix flicker jendela + ekspresi + lower third 2026-12-21 (perintah Damar)
- Akar flicker: frame jendela slab solid, pane melayang 0,01 m di depannya, muka depan mullion coplanar persis dengan bidang pane (z sama) sehingga salib mullion kelap-kelip putus-nyambung saat kamera bergerak. Sekalian: daun pintu hanya 0,01 m di depan frame, kaca deck menembus pusat tiang railing, kaca kabin lift menembus pusat tiang sudut, jendela rig menempel coplanar muka kabin, matGlass transparan menulis depth.
- Fix: frame jadi border 4 batang asli, pane box recessed 0,08 m di belakang muka frame, mullion di antara keduanya tanpa bidang coplanar; daun pintu/handle dimajukan, kaca deck digeser 0,05 m ke dalam tiang, kaca lift diperkecil lepas dari tiang sudut, jendela rig dimajukan, matGlass depthWrite false.
- Ekspresi: owner dapat wajah Roblox (mata/pupil, alis, hidung, mulut senyum/O, pipi) mengikuti state cue (curious/excited/dramatic/serious/calm), blink, pupil bergerak, kepala menoleh/miring/mengangguk, badan bob/sway, lengan micro-swing. Rambut jadi child head agar ikut gerak.
- Lower third metadata: STUDIO_SANDBOX.lowerThird + meta.lowerThird {title judul meta, sub "Stilts, piles and drains hold the slope", style "mechly"}.
- QC headless full-frame qc-flicker/: sequence t3,0/3,1/3,2 crop jendela mullion solid di 3 frame (big-diff crop 143/82 px dari 39.900, baseline 250/248; sisa diff gerakan kamera), close-up wajah payoff t175 (excited) dan slip t154,5 (dramatic, mulut O + alis miring; mata pas blink tertutup di frame itu). node --check lolos.
- Caption/timing tidak berubah: hash JSON captions sha256 50c247ce... dan sfxCues dde04100... identik sebelum/sesudah (dibaca via getContent headless), elevenLabsText/ttsText kosong 26/26, tag SFX bracket tetap. Tanpa render/VO/upload, tidak commit.
- Lemah jujur: wajah gaya Roblox mata besar, terbaca kartun saat close-up ekstrem (di frame normal owner kecil); verifikasi lower third tampil di studio Mechly belum dilakukan, baru metadata terbaca headless di 3 jalur (STUDIO_SANDBOX/getMetadata/meta).

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Mata diperbesar r*.17->r*.205, pupil r*.082->r*.098, ditambah 3 bulu mata per mata. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

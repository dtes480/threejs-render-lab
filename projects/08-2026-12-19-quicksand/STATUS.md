# #8 quicksand — Stuck in Quicksand as the Tide Returned

## Produksi sejak awal alur persis referensi 2026-12-20
Sumber: Grasfam KQogBmBr7JY, transkrip id-orig KQogBmBr7JY.id-orig.vtt.
Aturan: alur sama 100% urutannya dengan referensi, beda hanya grafis buatan
sendiri; kalimat Inggris tulisan sendiri mengikuti makna tiap beat sedekat
mungkin, bukan salinan/terjemahan kata per kata. Nama Taka diganti James.
Detail audit per cue: audit-alur-referensi.md di folder konten
grasfam-quicksand-content.

Deviasi naskah lama (11 cue, 135 kata, 72,2s) per cue:
- Cue1 lama membocorkan mekanisme ngunci di hook ("quicksand only grips
  tighter"); referensi hook hanya tarik sekuat tenaga + air laut naik, ngunci
  baru setelah panik nendang. Karakter Taka hilang.
- Cue2 lama takut ketelan kayak film + amblas pinggang terkompres jadi
  pernyataan generik; rasa takut Taka hilang.
- Cue3 lama menambah klaim "sand floating in water"; beat asli pasir dua kali
  lebih padat dari badan sehingga badan ketahan.
- Cue4 lama syarat kaki tidak lepas juga -> bisa tenggelam hilang eksplisit.
- Cue5 lama panik nendang + encer lalu padat ngunci digabung satu cue.
- Cue6 lama tenaga angkat mobil ditambah pengulangan payoff ngunci.
- Cue7 lama air dekat + pantai kosong tanpa teriak minta tolong.
- Cue8 lama rebahan buka tangan + berat nyebar digabung satu cue.
- Cue9 lama satu kaki lepas + air tinggal sejengkal hilang.
- Cue10 lama mengompres satu kaki lepas/tetap pelan/kaki lain/geser rebahan
  jadi "rolls onto hard sand"; tempat terjebak kerendam hilang.
- Cue11 lama payoff generik plus frasa "one grain at a time" yang tidak di
  referensi; kontras tarikan sekuat tenaga vs gerakan pelan-pelan sebagai
  penutup setelah tempatnya kerendam hilang.
Naskah lama tidak dipakai apa adanya.

Perbaikan: naskah baru 16 cue 200 kata mengikuti 16 beat referensi persis
urutannya (tarik kaki air naik -> takut ketelan film cuma pinggang -> pasir
2x padat badan ketahan -> tidak ketelan tapi bisa tenggelam -> panik nendang
-> encer sebentar lalu padat ngunci -> tenaga angkat mobil -> teriak tolong
pantai kosong -> berhenti rebahan buka tangan -> berat nyebar tidak amblas
-> goyang pelan air masuk sela longgar -> satu kaki lepas air sejengkal ->
tetap pelan kaki lain lepas -> geser rebahan pasir keras -> tempat terjebak
kerendam -> lolos bukan tarikan kuat tapi gerakan pelan).
- Durasi 72,2s (11 cue lama) -> 131,2s, window kata/1,6 + 0,3s jeda bulat
  ke atas 0,2s.
- Scene digenerate sejak awal brief alur persis: Gemini ahsiap480 Plus
  Helium Sangat menyeluruh (menu Tinggi/Sangat menyeluruh terverifikasi
  screenshot), baris pertama persis (send result as file .html), type
  camofox-agent --trace, kirim tombol "Kirim pesan". Error Gemini 3x,
  attempt 4 berhasil, tidak turun Menengah. 119094 byte, node --check modul
  lolos (2.358+ newline, bukan HTML satu baris). Fix lokal: 2 syntax error
  exponent unary Gemini diperbaiki mekanis, mobil hanya tampil cue7 (sebelumnya
  mendominasi semua cue), kamera cue15-16 digeser agar James masuk frame payoff.
- Caption = lirik + tag SFX bracket pendek (3 tag/cue, maks 2 kata/tag)
  16/16, elevenLabsText/ttsText kosong 16/16, sfxCues selaras tag yang sama.
- Rasio 1:1 meter di DIMS scene: James 1,75m arm span 1,75m waist 0,95m
  boot 0,29m, bucket 0,28m, hut floor 2,20m door 2,00m, mobil
  4,40x1,80x1,50m wheel dia 0,65m, grass 0,60m, rocks 0,30-0,80m,
  handspan 0,20m. James satu model utuh padat tampil semua cue, tangan
  mitten membulat tanpa jari terpisah, tanpa tangan/jari segmented.
- QC studio sandbox 16 frame midpoint cue studio-shots-flow/ (readout
  02:11) + menu 3.1 pill VO saja 16/16, input start persis window baru
  end 131,2. VO Damar belum masuk VM, verifikasi akhir nol pill amber
  setelah VO masuk.
- Fix grafis #8 sampai nol kelemahan 2026-12-21 (audit full-size 16 cue
  studio sandbox, folder konten grasfam-quicksand-content/studio-qc-fix8/,
  1080x1920 + menu 3.1): disc trampolin hitam diganti patch pasir basah
  matte tepi irregular menyatu terrain; tekstur pasir ripple directional
  halus (zebra/glossy metalik hilang, roughness naik, env reflection turun);
  foam pancake dikecilkan/dipudarkan; sheet transparan persegi pasir keras
  dihapus (vertex color yang membawa); tidal channel yang terbaca papan
  abu di laut dihapus; cutaway cue3/5/6/11 dinding belakang strata hangat
  rapat, butiran 900 kecil warna pasir basah, threads tipis, collar
  disembunyikan saat cutaway, kamera lebih tinggi/dekat (void bawah +
  kerucut cahaya hilang, boot terbaca); splash cue5 butiran pasir basah
  kecil arc rendah (bola hitam melayang hilang); mobil cue7 di pad parkir
  rata (tidak melayang di lereng), roda rim+spoke+hub, door seam/handle,
  contact shadow, utuh dalam frame; hut digeser jauh (tidak mendominasi),
  tiang/tangga sampai tanah; bucket keluar foreground; James rambut cap
  menutup wajar tanpa sanggul dan mata terbaca, leher pendek + collar
  baju, bahu/siku/lutut seam tertutup, forearm proporsional, tangan mitten
  utuh tanpa jari segmented; cue9-14 rebahan BENAR di punggung (putar
  menghadap laut lalu lean back, kepala ke darat wajah ke atas, bukan
  tengkurap), kamera diagonal depan (lengan buka lebar terbaca cue10,
  kaki lepas cue12/13 terbaca jelas terangkat ke arah laut, shuffle cue14
  dua boot terbaca); cue15 tempat terjebak kerendam + James utuh dalam
  frame di pasir firm; cue16 duduk aman kaki terbaca. Caption/timing
  tidak berubah: blok caption baris 268-285 md5
  9f58cade193995314ce75113f41aa1bf identik sebelum/sesudah,
  elevenLabsText kosong 16/16, preset md5 dc820dd651268ef31e4d3037e6296e23
  tidak berubah, menu 3.1 pill VO 16/16 input start persis window end
  131,2, node --check modul lolos, pkg tersinkron (scene.html identik,
  scene-local hanya beda importmap). QC jujur akhir: nol kelemahan.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions,
  tidak upload, tidak generate VO.

## Fix tangan/ekspresi/lowerThird 2026-12-21 malam (perintah Damar)
- Tangan standar mitten #12: palm melengkung + massa jari menekuk + ujung jari + ibu jari + bola pergelangan padat, simetris (sebelumnya paddle sempit 7,5cm tanpa lekukan jari). Cue2 mulai detik 9,2 tangan terangkat lebar telapak ke kamera dan kamera diperdekat, wajah takut menghadap kamera (sebelumnya kepala menunduk, muka tertutup rambut). Cue3/4 telapak keluar, cue8 tangan cupping tidak menutup muka + kamera diperdekat, cue9-14 telapak menekan pasir, cue12/13 kamera sisi lebih rendah, cue16 payoff muka profil + tangan di sisi badan terbaca.
- Ekspresi Roblox per cue 1-16: strain/fear/panic/shout/focused/relieved/proud, mata putih+pupil besar, alis kapsul bergerak, mulut berubah, kedip berkala; badan sudah beraksi per cue (tarik, tendang, rebahan, goyang pelan, shuffle). Rambut diangkat agar alis terbaca. Goyang kamera panik dilembutkan.
- lowerThird metadata STUDIO_SANDBOX.lowerThird + meta.lowerThird {title judul, sub 'Mechly · How It Works', style 'mechly'}, watermark @mechly.
- QC headless full-size 360x640 qc-hands-2026-12-21/ (11 frame + contact-sheet-08-hands.png): detik 9,6/12/15,5 tangan jelas, cue1/5/8/12/16 dicek full-size. Caption/timing/SFX tidak berubah (md5 baris caption eb6b27c0e43bc413644492a036ce3dc5 identik, override kosong 16/16), node --check lolos. Tanpa render/VO/upload, tidak commit.
- Lemah jujur: cue9-14 rebahan muka James tetap sulit terbaca dari kamera atas/sisi (kepala menoleh, tapi wajah sebagian tertutup; tangan+badan yang beraksi), cue8 profil mulut teriak kecil.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Mata diperbesar .020->.026 + pupil .013 + bulu mata. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

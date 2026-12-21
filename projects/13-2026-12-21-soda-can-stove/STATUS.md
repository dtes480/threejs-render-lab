# #13 soda can stove — A Soda Can Stove Under One Ounce

Sumber: FB In Plain Motion https://www.facebook.com/share/r/1ACKy8nqeE/
reel 1889045555626255, 25.0s. Transkrip whisper + frame source/.
ATM alur 100% sama urutannya, kalimat Inggris tulisan sendiri bukan
verbatim (script.md). 10 cue, 100 kata, 66.0s, window kata/1.6+0.3
bulat ke atas 0.2s, cue 10 kata. Kaleng merah generik tanpa logo brand.
Caption text = lirik + tag SFX bracket pendek 10/10,
elevenLabsText/ttsText kosong 10/10, sfxCues tag sama.
Scene Gemini ahsiap480 Plus Helium Sangat menyeluruh, baris pertama
(send result as file .html), camofox-agent --trace. Ekstraksi pertama
salah chat (klik chip .html kena sidebar), re-extract dari chat benar
a1c3d9ec39df2800 utuh 119963 char. Fix lokal duplicate bladeShape +
kamera cue1/3/4/5/7/8/9 + flameLight blowout, node --check lolos.
Rasio DIMS 1:1 meter: can dia 0.066x0.115, cup 0.035, stove
dia 0.066x0.038, pinhole dia 0.0015 ring 24, pot dia 0.16x0.13,
stand 0.064 (gap satu inci), maker 1.75. Tangan mitten utuh.
QC studio sandbox: 10 frame midpoint studio-qc-final/ +
contact-sheet-13.png, readout 01:06, menu 3.1 pill VO saja 10/10,
end terakhir 66.0. VO belum masuk VM, nol amber final setelah VO masuk.
Kelemahan tersisa: TIDAK ADA menurut QC sendiri setelah fix kamera/flame.
VO + render manual Damar. Tanpa render/VO/upload oleh agen.

Fix tangan/botol 2026-12-21 (perintah Damar): tangan diganti gaya #12
steam engine — mitten ovoid melengkung tidak rata, thumb bump, wrist +
elbow sphere blend (sendi padat tidak kopong), forearm menekuk ada
lekukan, kiri/kanan simetris persis. Pose semua cue diperbaiki: lengan
tidak lagi menyilang ke dalam. Cue5 botol dipegang palm membungkus
barrel di sumbu miringnya (sebelumnya melayang lepas dari tangan),
kamera mundur sedikit. Audit 10 cue: cue1 pegang kaleng, cue3 palm di
pushpin, cue4 dua tangan simetris menekan cup, cue6 pegang korek,
cue9 tangan di handle panci; cue2/7/8/10 tanpa tangan dan tidak ada
objek melayang. QC studio 10 frame studio-qc-hands/ +
contact-sheet-13-hands.png. Caption/timing tidak berubah.

## Fix tangan/ekspresi/lowerThird 2026-12-21 malam (perintah Damar)
- Akar masalah: tangan lama diskala grup 0,72 sehingga palm cuma ~4cm vs kaleng 6,6cm, tidak pernah terbaca. Sekarang mitten #12 skala nyaris 1:1 (grup 0,9, palm ~7,7cm): palm melengkung + massa jari menekuk + ujung jari melengkung ke grip + ibu jari berlawanan, pergelangan/siku/bahu bola padat dengan lekukan siku, simetris persis. Kamera cue1/3/4/5/6 dimundurkan dan posisi tangan digeser agar objek tidak tertutup tangan.
- Grip berakting per cue (setGrip): cue1 pegang kaleng, cue3 pinch pushpin mengencang tiap tusukan, cue4 dua tangan menekan simetris jari melilit makin keras saat seal duduk, cue5 palm+jari melilit barrel botol, cue6 pinch korek + tremor tangan hati-hati, cue9 dua tangan di sisi panci lalu lepas. Muka tidak tershot di konten ini (close-up tangan saja, sesuai aturan tidak dipaksa masuk); gerakan tubuh terbaca dari grip/tremor/tekanan tangan-lengan.
- lowerThird metadata STUDIO_SANDBOX.lowerThird + meta.lowerThird {title judul, sub 'Mechly · How It Works', style 'mechly'}, watermark @mechly.
- QC headless full-size 360x640 qc-hands-2026-12-21/ (10 frame semua cue + contact-sheet-13-hands.png), iterasi 2 ronde (ronde 1 tangan menutup objek, ronde 2 kamera mundur). Caption/timing/SFX tidak berubah (md5 baris caption bcc520b04257e664bc3780548b78534e identik, override kosong 10/10), node --check lolos. Tanpa render/VO/upload, tidak commit.
- Lemah jujur: ibu jari cue1 masih menonjol horizontal, pushpin cue3 sebagian tertutup jari pinch, lengan cue6 besar diagonal mengisi atas frame (close-up), kulit tangan pucat polos.

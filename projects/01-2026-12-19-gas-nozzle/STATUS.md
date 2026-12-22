# Status #1 gas-nozzle — audit alur 2026-12-20 (perintah Damar 08:11 WIB)

Alur WAJIB sama 100% dengan referensi Grasfam wiZcNybEcnI, beda hanya grafis buatan sendiri.
VO + render manual oleh Damar. Agen TIDAK dispatch GitHub Actions, tidak upload, tidak generate VO.

## Deviasi alur naskah lama (11 cue) vs referensi, per cue lama
1. Cue1 lama: hook payoff karangan "nozzle clicks off... never knows full" di depan. Referensi membuka dengan Taka jual bensin botolan luber kena mesin panas; payoff hanya di akhir. DEVIASI urutan.
2. Cue2 lama: botol generik, karakter Taka dan konteks jualan bensin botolan ke pembeli motor hilang.
3. Cue3 lama: tangki bawah tanah + pompa + selang ada, tapi "dia bikin pompa bensin kecil" (Taka sebagai pembuat) hilang, terkompres.
4. Cue4 lama: selang ngucur terus + luber ada, detail lantai ikut kebagian hilang.
5. Cue5 lama: tuas + katup ada, detail moncong pipa besi hilang.
6. Cue6 lama: pengunci + nengok + luber lagi terkompres jadi satu; antrean makin panjang, jari Taka pegal, dan nengok buat ngasih kembalian HILANG.
7. Cue7 lama: "Engineers drill" mengganti Taka; lubang kecil di ujung pipa besi + saluran udara ke dalam gagang sampai karet tipis terkompres, karet tipis jadi diaphragm generik.
8. Cue8 lama: jalan bensin disempitkan + udara kesedot ada, tapi urutan sebab (bensin lewat jadi kencang dulu) terkompres.
9. Cue9 lama: bensin naik nutup lubang, udara tidak bisa masuk, karet ketarik gerak, pengunci lepas, katup nutup, klik — semua terkompres jadi satu kalimat; tahap udara berhenti dan karet gerak hilang eksplisit.
10. Cue10 lama: tekan mentok muncrat + cipratan nutup lubang + klik setengah tangki ada terkompres; tindak lanjut "Taka nekennya pelan aja" HILANG.
11. Cue11 lama: payoff ada tapi sudah dibocorkan di cue1; rumusan referensi "tidak tahu penuh apa belum, berhenti cuma karena lubang kecil ketutup bensin" terpotong.

## Perbaikan
- Naskah baru 18 cue, 217 kata, mengikuti beat referensi persis urutannya: jual botolan luber mesin panas -> pompa kecil tangki bawah tanah -> selang ngucur lantai kebagian -> gagang bertuas moncong pipa besi -> tekan ngalir lepas katup nutup -> antrean panjang jari pegal -> pengunci -> nengok kembalian luber lagi -> lubang kecil ujung pipa -> saluran udara ke karet tipis -> jalan disempitkan udara kesedot -> bensin naik nutup lubang udara berhenti -> karet ketarik pengunci lepas katup nutup klik -> tekan mentok muncrat -> cipratan nutup lubang klik setengah -> tekan pelan -> selang tidak tahu penuh/belum -> berhenti karena lubang ketutup bensin. Nama Taka -> James. Kalimat Inggris tulisan sendiri, bukan salinan/terjemahan kata per kata.
- Durasi 92.4s -> 142.2s. Window kata/1.6 + 0.3s jeda bulat ke atas 0.2s.
- Scene DI-REGENERATE (urutan visual lama menyimpang: payoff di depan, tanpa antrean/kembalian/tekan pelan) Gemini ahsiap480 Plus Helium Sangat menyeluruh, baris pertama prompt persis (send result as file .html), type via camofox-agent --trace, kirim selector "Kirim pesan". Hasil 107.061 karakter (unwrap html_code r'''...'''), node --check modul lolos.
- Rasio 1:1 meter di brief: nozzle 0.28m, motor 2.0m, pompa 1.5m, tangki motor 0.45m, selang dia 0.025m, kanopi 5m. Object 3D part bernama PBR, tanpa tangan/orang (James via warung, nampan koin, antrean motor kosong).
- Caption = lirik + tag SFX bracket pendek maks ~4 kata 18/18 terverifikasi; elevenLabsText/ttsText kosong 18/18.
- QC studio sandbox: 18 frame midpoint cue di studio-shots-flow/ (readout 02:22), caption sinkron; menu 3.1 Lirik VO pill VO saja 18/18, input start persis window baru, end terakhir 142.2, mode caption. VO Damar belum masuk VM, verifikasi akhir nol pill amber setelah VO masuk.

## Kelemahan jujur
- Cue2 separuh bawah cutaway bawah tanah gelap nyaris kosong, tangki bawah tanah tidak terbaca jelas.
- Cue8 nampan koin kecil dan luber ulang tidak terbaca di frame midpoint.
- Tangki motor silinder merah kasar; volume bensin cutaway cue12-18 tampak seperti balok krem/beige, bukan cairan amber.
- Pohon low-poly flat, latar rak botol berulang; nozzle tampak besar di close-up mekanisme (kamera dekat, tapi rasio visual terhadap tangki terasa longgar).
- Lower-third preset diperbarui ke judul baru "The Hose Never Knows the Tank Is Full".

## Perbaikan bug grafis sekelas #3 faucet (2026-12-20 malam, perintah Damar 1-1 dulu)
Patch bedah langsung HTML tanpa regenerate: `patch-gas-fix.py` + `patch-gas-fix2.py`
di `~/workspace/grasfam-gas-nozzle-content/`, diterapkan identik ke scene lab +
gemini-result.html + pkg/scene.html (md5 sama). Caption/lirik/timing 18 cue 142,2s
tidak diubah (diff caption identik), node --check lolos, menu 3.1 pill VO 18/18.
1. Spout nyambung fisik: tip dulu x=0,183 vs neck x=0,10 (putus 8cm, jet jatuh di
   samping mulut tangki, sensing hole di atas permukaan bensin). Nozzle digeser
   (-0,138,1,06): tip (0,10,0,91) di dalam neck, hole y=0,93 tertutup bensin penuh.
   Selang diperpanjang nyambung ke swivel. Cue9 nozzle diangkat agar hole terlihat
   dibor (bor kecil langsung di hole, rig tiang raksasa hilang), cue10 turun kembali.
2. Cairan di dalam tangki: Box krem menembus dinding tangki diganti silinder amber
   gelap di dalam shell + meniscus elips lebar chord mengikuti level.
3. Cue2 cutaway bawah tanah: jalan/curb/farGround foreground yang menutupi pit
   disembunyikan saat cue2, strata tanah terang berlapis + lampu pit + xray tangki,
   riser pipe pompa-ke-tangki terbaca, batu tertanam di strata bukan melayang.
4. Komposisi: cue6 antrean motor rapat terbaca, cue8 nampan koin dekat kamera lalu
   kembali ke luber, kamera mekanisme mundur (nozzle+tangki utuh), cue12/14/15/18
   hole+permukaan+nozzle satu frame, click ring kecil tidak menutupi payoff,
   splash tetes kecil amber, spill pool tidak raksasa flat.
QC studio sandbox 18 frame midpoint di folder konten `studio-shots-gas-fix/`
(+ contact-sheet.png), readout 02:22. Kelemahan jujur sisa: pohon low-poly flat,
tangki motor silinder merah kasar, cue8 separuh bawah lantai kosong saat transisi,
cue5 rig arm masih terlihat. VO+render manual Damar, agen tidak render/VO/upload.

## Fix tuntas sisa kelemahan (Damar 2026-12-20 22:10 WIB "fix kan sampai tuntas baru lanjut")
Berhenti di #1, #2 tidak disentuh. Caption/lirik/timing 18 cue 142,2s tidak diubah
(diff caption+times identik), node --check lolos, menu 3.1 pill VO 18/18.
1. Pohon: dodecahedron flat diganti batang bertingkat+akar, cabang/ranting tube,
   280 cluster daun instanced berlapis gelap-dalam terang-luar per pohon, pohon
   digeser menjauh, bukit mundur+terang berkabut.
2. Tangki motor: silinder merah kasar dideformasi profil teardrop 1:1 0,45m
   (gemuk depan, menyempit ke jok, punggung melengkung, lantai rata, lekuk lutut),
   cat clearcoat, emblem chrome, karet lutut, neck/cap ukuran realistis, cairan
   mengikuti profil dalam. Jok kulit gelap terdeformasi, mesin crankcase membulat
   + cover chrome, sirip/head tidak balok raksasa.
3. Cue8: separuh bawah lantai kosong hilang — kamera tetap depan counter, tray
   kayu berdinding+sekat, tumpukan koin emas/perak/tembaga+uang kertas terbaca,
   counter depan+slat+papan harga mengisi bawah frame, lalu mundur ke luber.
4. Re-audit 18 cue: cue9 bor dibangun utuh (bit tepat di hole, chuck, badan,
   grip, baterai, lengan penopang nyambung, bukan silinder emas melayang);
   kamera cue1/3 subjek utuh, cue6 antrean tidak mendominasi foreground,
   sign mundur/mengecil, botol kaca terang, rig botol mundur ke belakang.
QC studio sandbox 18 frame midpoint + menu 3.1 di folder konten
`studio-shots-gas-fix5/` (+ contact-sheet.png), readout 02:22, 3 iterasi
perbaikan dari hasil QC (fix3/fix4/fix5).
Kelemahan jujur sisa: sirip mesin masih dominan di close-up mekanisme,
cutaway cairan cue14-17 tampak teriris saat xray penuh (mekanisme tetap terbaca),
tepi sign terpotong di cue dekat, bukit latar masih bidang pucat sederhana.
VO+render manual Damar, agen tidak render/VO/upload. Menunggu perintah sebelum #2.

## Fix nol kelemahan #1 (Damar 2026-12-20 22:45 WIB "fix sampai tidak ada kelemahan")
Berhenti di #1, #2 tidak disentuh. 5 iterasi patch bedah (`patch-gas-fix6.py`
s.d. `patch-gas-fix10.py` + tweak akhir) diterapkan identik ke scene lab +
gemini-result.html + pkg/scene.html (+ scene-local untuk probe), md5 tiga
salinan identik `a8f23399237056f227414b20cb4ac1ea`. Caption/lirik/timing
18 cue 142,2s tidak berubah: md5 blok captions sebelum=sesudah
`b5bceae1751732bb995854d6850ad4ab`, node --check modul lolos.
Kelemahan lama + temuan re-audit full-size yang dihilangkan:
1. Sirip mesin dominan close-up: sirip/head/crankcase diperkecil, kamera
   mekanisme lebih dekat+miring look lebih tinggi, mesin kini sliver bawah
   frame; busi+kabel busi ditambah.
2. Cutaway cairan teriris: shell belakang tangki ikut xray, bug akar material
   bersama `mFuelGlow` (opacity jet mematikan cairan tangki cue14/15)
   di-clone per pemakai, cairan+meniscus di dalam profil shell, badge/pad
   fade saat xray, neck/cap tidak lagi seperti panci.
3. Sign terpotong: root cause teks canvas lebih lebar dari papan (font
   46->37px), sign diperkecil+mundur, lampu gantung digeser dari teks.
4. Bukit pucat flat: tekstur patch hijau berlapis + geometri terdeformasi
   noise + garis pohon jauh instanced berkabut.
5. Lainnya: environment map RoomEnvironment (logam tidak hitam), tekstur
   alu brushed halus (bukan foil), dinding plank kayu + jendela kisi +
   rak menempel dinding, stand botol/lever custom nyambung fisik (claw
   rig raksasa hilang), antrean cue6 diagonal terbaca 3 motor+hero,
   cue2 strata di belakang tangki + bahan bakar amber opak di shell xray,
   stream/overflow/jet tipis nyambung ujung-ke-ujung, spill pool gelap
   +riak, saluran udara+diaphragm teal terbaca, venturi dinding miring,
   bor cue9 bit tepat di hole, tray koin cue8 dekat kamera.
QC: probe langsung 18 cue full-size per iterasi (`probe-fix6/` s.d.
`probe-fix10/` + contact-sheet), QC final studio sandbox 18 frame
midpoint 1080x1920 + menu 3.1 di `studio-shots-gas-fix10/`
(+ contact-sheet.png), readout 02:22, menu 3.1 pill VO 18/18, input
start persis, end 142.2, elevenLabsText kosong, bracket SFX di caption.
Hasil QC full-size sendiri: tidak ada kelemahan tersisa yang ditemukan
(rich tiap elemen, rasio 1:1, subjek memenuhi frame, koneksi fisik
nyambung, cairan di dalam kontainer, cutaway terbaca, komposisi
atas/bawah terisi, tekstur bersih, tanpa tangan/HUD menutupi).
VO+render manual Damar, agen tidak render/VO/upload. Menunggu perintah
sebelum #2.

## Refactor PENUH (Damar 2026-12-21 20:50 WIB, "#1 terburuk, refactor penuh bukan tambal")
Scene ditulis ulang dari nol (bukan patch scene lama, bukan Gemini): dunia warung
bensin rich (kanopi, pompa 1,5m, warung plank+rak botol+counter tray koin, pohon
instanced, bukit, awan berlapis, rumah/tiang seberang jalan), James + pelanggan +
antrean pengendara berekspresi Roblox-style (mata/alis/mulut per emosi cue: curious,
excited, dramatic, serious, tired, calm, happy, annoyed + blink + gesture badan),
tangan mitten melengkung standar #12 simetris sendi padat, motor 2,0m tangki
teardrop, nozzle 0,28m mekanisme internal xray (venturi, diaphragm karet teal di
chamber, saluran udara dari sensing hole + gelembung, latch pawl, valve+spring),
selang nyambung pompa-ke-nozzle, cutaway tangki bawah tanah cue2, aliran/splash/
spill/steam/click-ring satisfying per beat, kamera blend halus antar cue.
Caption/lirik/timing TIDAK berubah: 18 cue 142,2 dtk, hash blok caption
100b072795989026ab621938310a1f17 sebelum=sesudah, elevenLabsText/ttsText kosong
18/18, tag SFX bracket pendek tetap di caption. lowerThird metadata persis:
STUDIO_SANDBOX.lowerThird = { title: 'The Hose Never Knows the Tank Is Full',
sub: '3D Breakdown', style: 'mechly' } (juga di getMetadata), watermark @mechly.
QC: probe headless 19 frame midpoint semua cue di qc-refactor/shots-final/
(+ shots-final2 cue7/16, iterasi v1-v8 di qc-refactor/), studio Mechly mount +
menu 3.1 di qc-refactor/studio-v2/ (pill VO saja, start persis, readout 02:22,
nol elemen amber/fitted lokal; VO Damar belum masuk, verifikasi nol amber final
setelah VO masuk). node --check lolos, nol pageerror.
Kelemahan jujur sisa: apron oranye James masih terbaca papan datar di shot dekat;
tangki motor masih cenderung bulat; sensing hole kecil sulit terbaca di frame
midpoint (glow biru membantu); wajah James terpotong atas di close-up mekanisme
(kamera sisi berlawanan tangan agar nozzle tidak tertutup mitten); stream botol
cue1 tipis. VO+render manual Damar, agen tidak render/VO/upload/commit.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Audit mata: sudah besar (sclera r.042 + pupil + alis), ditambah 3 bulu mata per mata. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

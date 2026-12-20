# #6 rooftop-pool — 240 Tons of Water Parked on a Roof

## Audit alur 2026-12-20 (perintah Damar 08:11 WIB, alur sama 100% referensi, beda hanya grafis)
Deviasi naskah lama 11 cue vs transkrip MblMP_nS0n4.id-orig.vtt, per cue lama:
- Cue1 lama: payoff 240 ton persis dibocorkan di hook; misteri "ratusan ton kok tidak ambruk" dan ajakan bangun sendiri dari atap kosong hilang.
- Cue2 lama: ukuran/kedalaman/1000 kilo terkompres; beat "kelihatannya cuma air" hilang.
- Cue3 lama: 160 mobil ada, tapi konteks parkir di atap terpotong.
- Cue4 lama: 200 vs 1500 terkompres; konteks lantai kamar hotel biasa hilang sebagian.
- Cue5 lama: balok/kolom/besi/fondasi terkompres satu cue; "dari awal jauh lebih gede, besi lebih rapat" dan perjalanan lantai demi lantai melemah.
- Cue6 lama: isi + seminggu plafon basah ada; transisi "strukturnya sudah kuat, kamu isi" hilang.
- Cue7 lama: pori beton ada, nyusupnya terkompres.
- Cue8 lama: kedap air + tes sehari + kering terkompres; urutan sebelum keramik melemah, "dicek, kering baru lanjut" hilang.
- Cue9 lama: luber/talang/pompa balik/pinggir hilang langit terkompres satu cue; tamu nyebur sebagai penyebab, daripada dilawan dikasih jalan, satu sisi lebih rendah di baliknya talang, tangki penampung, dan penamaan infinity pool hilang.
- Cue10 lama: daun/rambut/saringan/pasir/backwash/klorin terkompres satu cue; debu, pompa macet bila langsung, saringan yang gede vs yang halus, kotoran ketahan antar butiran pasir, jarum tekanan naik, aliran dibalik kotoran kebuang hilang.
- Cue11 lama: payoff bak/struktur/kedap/mesin saja; mitos bau kaporit bukan tanda bersih, klorin kepakai ngelawan keringat sama pipis, bilas sebelum nyebur, dan CTA berani pinggir infinity lantai 50 tulis komentar hilang total.

Perbaikan: naskah baru 27 cue 305 kata mengikuti beat referensi persis urutannya (hook ratusan ton -> bangun dari atap kosong 20x8 -> 1,5 dalam tiap meter kubik 1000 kilo -> 240 ton 160 mobil -> 200 vs 1500 -> balok kolom gede besi rapat -> turun lantai demi lantai fondasi -> isi seminggu plafon basah -> pori beton nyusup -> kedap sebelum keramik -> tes rendam sehari kering baru lanjut -> tamu nyebur luber -> dikasih jalan sisi rendah talang -> tangki penampung pompa balik -> pinggir hilang nyambung langit infinity -> daun rambut debu pompa macet -> saringan gede halus pasir -> kotoran antar butiran -> jarum tekanan aliran balik backwash -> klorin kuman -> bau kaporit bukan bersih -> klorin lawan keringat pipis -> bilas dulu -> bukan bak air -> struktur kedap mesin kerja terus -> berani lantai 50 -> komentar), kalimat Inggris tulisan sendiri mengikuti makna tiap beat sedekat mungkin, bukan salinan/terjemahan kata per kata. Durasi 89,0 -> 200,0 detik, window kata/1,6 + 0,3s jeda bulat ke atas 0,2s.

- Scene DI-REGENERATE (urutan visual lama payoff-first menyimpang): Gemini ahsiap480 Plus Helium Sangat menyeluruh, baris pertama prompt persis (send result as file .html), type camofox-agent --trace, kirim "Kirim pesan", error 5x attempt 6 berhasil, tidak turun Menengah. Hasil 120.701 karakter, node --check modul lolos, newline modul 1892 (bukan jebakan satu baris).
- Caption = lirik + tag SFX bracket pendek maks ~4 kata 27/27 cue, elevenLabsText/ttsText kosong 27/27, sfxCues tag pendek sama. End kosong kecuali cue terakhir 200,0.
- Rasio 1:1 meter: kolam 20x8x1,5m = 240 ton, lantai hotel 3,2m, kolom bawah kolam 0,8x0,8m vs normal 0,5x0,5m, balok 0,6x0,9m, mobil 4,5x1,8x1,5m, manusia 1,7m satu model utuh tanpa tangan segmented, talang 0,3m, tangki penampung 2x1,5x1,5m, sand filter dia 1,2m tinggi 1,8m, pipa dia 0,15m, lounger 1,9x0,65m, railing 1,1m.
- QC studio sandbox 27 frame midpoint cue studio-shots-flow/ (readout 03:20, caption sinkron tanpa tag terlihat) + menu 3.1 Lirik VO Timeline: pill VO saja 27/27 tanpa fitted/amber, input start 0,0-194,0 end 200,0 persis window baru. VO Damar belum masuk VM, verifikasi akhir nol amber setelah VO masuk.
- Kelemahan jujur: cue2 atap kosong pucat flat + kolom crane kuning + skyline blok gelap; cue3 dinding bak flat, blok meter kubik kepotong kiri; cue4 mobil terbaca blob hitam dalam lapisan biru, bukan 160 mobil jelas; cue6 wash biru cutaway; cue8/11 plafon bawah flat, bintik basah/kering kurang terbaca; cue9 separuh frame gelap pori tidak terbaca; cue14/16 plant room sempit, pompa biru besar; cue17 dinding kayu mendominasi saringan tersembunyi; cue19 jarum tekanan tidak terlihat, pasir di bawah frame; cue20 pipa hijau dosing kebesaran; cue22 bola kuning/biru kimia kasar; cue23 shower tanpa orang; cue26 pinggir infinity close-up lantai pucat tanpa orang/vertigo lantai 50; cue27 matahari besar + skyline blok gelap. Belum rich sempurna semua elemen.
- VO manual Damar, render manual Damar. Agen tidak dispatch Actions, tidak upload, tidak generate VO.

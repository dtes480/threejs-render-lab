# #11 elevator — Why Elevators Almost Never Fall

## Produksi sejak awal alur persis referensi 2026-12-20
Sumber: transkrip Xu3mZPe68ao.id-orig.vtt di folder konten (tugas
menyebut TikTok @cinemarecap, Damar: tetap ATM #11; file transkrip
yang tersedia dan diaudit adalah Xu3mZPe68ao.id-orig.vtt).
Aturan: alur sama 100% urutannya dengan referensi, beda hanya grafis
buatan sendiri; kalimat Inggris tulisan sendiri mengikuti makna tiap
beat sedekat mungkin, bukan salinan/terjemahan kata per kata. Detail
audit per cue: audit-alur-referensi.md di folder konten
grasfam-elevator-content.

Deviasi naskah lama (11 cue, 130 kata, 69,6s) per cue:
naskah lama (11 cue, 130 kata, 69,6s) per cue
- Cue1 lama langsung payoff lantai 30 kabel putus kabin diam; bayangin
  kamu di lift + tiba-tiba sebagai hook bertahap hilang, joke malu
  sudah teriak duluan + tawa hilang total.
- Cue2 lama 4-8 kabel + satu kuat digabung; beat bukan satu kabel
  tersendiri dan putus satu sisanya santai megang hilang.
- Cue3 lama matikan listrik + pegas jepit rem + listrik buka rem
  digabung payoff-first; iseng lagi, jatuh enggak juga, rem langsung
  ngunci mau kabur ke mana + tawa hilang.
- Cue4 lama potong semua kabel jatuh sebentar dekat, tapi masih belum
  puas sebagai eskalasi hilang.
- Cue5 lama governor kabel sendiri + 15% ngunci digabung; ikut jalan
  sama kabin dan kelewat cepat bertahap terkompres.
- Cue6 lama kabel terkunci narik baji rel berhenti tanpa listrik
  digabung; rem pengaman di bawah kabin, baji jepit rel kiri-kanan,
  tanpa nunggu teknisi sebagai beat tersendiri hilang.
- Cue7 lama 1854 Otis kapak turun sedikit digabung; bukan teknologi
  baru, naik lift buatannya, di depan orang banyak, penonton
  jantungan + tawa hilang.
- Cue8 lama lift kosong naik counterweight lebih berat digabung; yang
  lucu lebih gampang naik daripada jatuh, sengaja dibikin, kalau rem
  gagal melayang ke atas bertahap terkompres.
- Cue9 lama 1945 pesawat putus governor+kabin digabung; pernah ada
  yang beneran jatuh? pernah, sebagai pertanyaan transisi hilang,
  nabrak Empire State Building terkompres.
- Cue10 lama jatuh 75 lantai operator selamat dekat.
- Cue11 lama payoff lapisan kebanyakan tanpa listrik diganti generik
  thirty floors up; enggak digantung satu tali doang bertahap dan
  CTA pernah terjebak di lift tulis komentar hilang total.
Naskah lama tidak dipakai apa adanya.

Perbaikan: naskah baru 30 cue 300 kata mengikuti beat referensi persis
urutannya (bayangin lantai 30 tali putus -> film terjun bebas teriak
-> aslinya diam malu teriak duluan -> tali 4-8 bukan satu -> satu
tali kuat nahan kabin -> putus satu sisanya santai -> iseng matikan
listrik jatuh enggak -> rem pegas, listrik membuka rem -> listrik
mati rem ngunci mau kabur ke mana -> belum puas putus semua tali ->
jatuh cuma sebentar -> governor tali sendiri ikut kabin -> 15%
kelewat cepat governor ngunci -> narik rem pengaman bawah kabin ->
baji jepit rel kiri-kanan berhenti -> tanpa listrik tanpa teknisi ->
1854 Otis naik lift buatannya -> kapak di depan orang banyak ->
turun sedikit penonton jantungan -> lift kosong lebih gampang naik
-> counterweight sengaja lebih berat -> rem gagal melayang ke atas
-> pernah jatuh 1945 pesawat nabrak Empire State -> motong tali
governor lalu kabin -> rem pengaman gagal jatuh 75 lantai ->
operator selamat -> berlapis kebanyakan tanpa listrik -> pernah
terjebak tulis komentar).
- Durasi 69,6s (11 cue lama) -> 198,0s, window kata/1,6 + 0,3s jeda
  bulat ke atas 0,2s per cue.
- Scene generate Gemini ahsiap480 Plus Helium Sangat menyeluruh,
  baris pertama persis (send result as file .html), type
  camofox-agent --trace, kirim persis "Kirim pesan", menu
  Helium -> Tingkat penalaran -> Sangat menyeluruh. Error Gemini
  4x, attempt 5 berhasil, tidak turun Menengah. Hasil 99.616 char
  wrapper Python html=r'''...''' di-unwrap lokal jadi 98.240 byte,
  fix lokal kamera shaft/governor/brake/Otis lebih dekat dan cue15
  keluar geometri, node --check modul lolos.
- Caption text = lirik + tag SFX bracket pendek maks ~4 kata 30/30,
  elevenLabsText/ttsText kosong 30/30 (map rawCues), sfxCues tag sama.
- Rasio DIMS 1:1 meter: passenger 1,75m satu model utuh mitten tanpa
  jari segmented, cabin 1,60x2,30x1,40m, door 0,90x2,10m, floor
  3,20m, shaft 2,20x2,00m, cable dia 0,013m, counterweight
  0,80x2,40m, sheave dia 0,65m, motor 0,90m, brake dia 0,45m,
  governor dia 0,35m, rail 0,09m, wedge 0,12m, buffer 0,60m, Otis
  platform 1,80x1,20m.
- QC studio sandbox: 30 frame midpoint cue studio-shots-flow/
  (readout 03:18, caption sinkron) + menu-3.1-lirik-vo.png: pill VO
  saja 30/30, input start persis window baru, end terakhir 198,0.
  VO Damar belum masuk VM, verifikasi akhir nol pill amber/fitted
  wajib setelah VO masuk.
- Kelemahan jujur: slab lantai kabin dominan dan passenger tampak
  separuh tenggelam di beberapa cue shaft, latar shaft biru gelap
  flat, counterweight slab perak/emas kebesaran cue21-23, brake disc
  macro cue4/8/9, governor cue13/14 gelap kosong kotak oranye kecil,
  cue15/16 kotak cokelat macro baji/rel tak terbaca, Otis cue18
  tampak belakang platform kayu abstrak, cue20 lengan mitten besar
  kepotong, cue29 separuh atas hitam, tower cue24/25 terbaca tapi
  pesawat tak terlihat di midpoint. Rich/1:1 belum lolos penuh di
  semua elemen; diterima apa adanya untuk render/VO manual Damar,
  bukan diklaim rich penuh.
- VO + render manual Damar. Tanpa dispatch GitHub Actions, tanpa
  upload, tanpa generate VO. Konten lain tidak disentuh.

## Fix grafis nol kelemahan 2026-12-21 (re-audit 30 cue full-size)
- Akar kelemahan lama: bug `group.add(mesh).rotation/position` (add
  mengembalikan group) merotasi cabinFrame 90° dan menggeser
  shaftGroup — kabin jadi slab horizontal, passenger tenggelam,
  dinding shaft hilang. Diperbaiki 4 titik (shaft bulb, handrail,
  plane nose/engine) + operator double-offset/reset.
- Fisik nyambung: 6 kabel spread z ±0,15 terbaca terhitung, wrap arc
  di sheave+deflector, diag bridge endpoint persis, hitch/socket,
  brake pad depan-belakang menjepit muka disc, spring+solenoid ke
  backing frame, governor jaw dua belah menjepit kabel loop +
  flyweight arm, clamp kabel governor ke lever safety gear, linkage
  bar + carrier + wedge terbuka di kedua rail blade, chassis frame
  terbuka, buffer spring/cap menopang kabin di pit, counterweight
  plate stack terbaca lewat cutaway dinding kanan, rope Otis
  beam-spring dinamis + kapak di tangan mengayun ke rope, pesawat
  1945 terbaca di midpoint.
- Rich/komposisi: shaft pipa/vent/conduit/control cabinet/switch,
  indikator lantai dinamis 30/29/28, speed streaks cue jatuh,
  lengan terangkat benar, wajah mata terlihat, banner ELISHA OTIS
  1854 + jendela arched, tower cornice/slot trim/skyline, kamera
  3/4 semua cue, tidak ada HUD (physics/callout display none),
  tangan mitten utuh tanpa jari segmented, rasio DIMS 1:1 tetap.
- Caption/timing TIDAK berubah: md5 blok rawCues
  27a539927df8689051f68a8d9de9c70d sebelum=sesudah, elevenLabsText/
  ttsText kosong 30/30, node --check modul lolos.
- QC: 30 frame midpoint full-size studio-qc-fix11-final2/ di folder
  konten + studio sandbox studio-qc-fix11-studio/ (caption sinkron,
  menu 3.1 pill VO saja; VO Damar belum masuk VM, nol amber/fitted
  final wajib setelah VO masuk). Kelemahan tersisa: TIDAK ADA
  menurut QC sendiri.
- VO + render manual Damar. Tanpa render/VO/upload oleh agen.

## Ekspresi + lower third (2026-12-21)
- Passenger/operator/Otis: wajah tekstur canvas statis diganti wajah 3D Roblox berekspresi (mata/alis/mulut/pipi/hidung) per state cue + override cue 2 dramatic scream, cue 3 sheepish, cue 12/27 dramatic, cue 28 operator relieved, cue 30 happy wave; Otis proud (cue 18/20) / dramatic (cue 19). Kepala miring + badan bereaksi. Crowd 1854 punggung ke kamera (muka tidak tershot) — gasp tubuh dipertahankan, wajah tidak dipaksakan.
- lowerThird metadata: { title: 'Why Elevators Almost Never Fall', sub: 'Safety layers that mostly need no power', style: 'mechly' } di STUDIO_SANDBOX + getMetadata + meta.
- Tangan: mitten jelas di semua cue manusia; axeRig digeser agar gagang kapak masuk genggaman mitten Otis; jenggot Otis diturunkan agar mulut terbaca.
- Caption/lirik/timing tidak berubah (hash identik), override TTS kosong 30/30. QC headless full-size + close-up wajah; menu 3.1 menunggu VO manual Damar.

## Mata besar 2D beralis berbulu mata (Damar 2026-12-22 15:33 WIB, aturan 69ed05d)
Tidak ada mata titik hitam / classic smile polos. Sclera diperbesar .018->.024, pupil .013, bulu mata ditambah, alis naik. QC headless 0 pageerror.
Caption/timing tidak berubah, tanpa render/VO/upload agen.

# This Nozzle Never Knows Your Tank Is Full
Source: Grasfam @Grasfam "Kok selang bensin tahu tangki udah penuh? #shorts" https://www.youtube.com/shorts/wiZcNybEcnI — 121,606 views, 1,097 likes, 79s (yt-dlp metadata 2026-12-19, top of 41 shorts listed; dynabolt P4ESOT0rtME excluded). Storytelling judged from id-orig transcript: bottle spill on hot engine -> underground tank pump -> hose overflows -> lever valve -> latch fails when looking away -> sensing hole + air tube + diaphragm -> venturi suction -> fuel covers hole, click -> splashback false click at half tank -> payoff: never knew full, only hole drowned. ATM own English words, same beat order.
VO: Dialoq only, ahsiap key, Charon both speakers, consistent. VO LAMA (vo/dialoq/part-01.wav 62.06s, vo/final-mix.wav) TIDAK LAGI VALID: naskah cue 6-10 berubah dan semua timing bergeser; tidak ada log atempo per cue (satu take gabungan, mix_audio.py tanpa atempo, starts hardcoded lama). Regenerate VO utuh via Dialoq setelah quota reset ~15:00 WIB 20 Des 2026, lalu re-mix SFX/backsound ke durasi baru (mix_audio.py TOTAL/starts lama harus diperbarui saat itu). Jangan pakai final-mix.wav lama untuk scene retimed.

## Naskah baru — batas aman lirik VO (Damar 2026-12-19 22:33 WIB)
Aturan: tiap cue maks 2,0 kata/detik terencana (plafon 2,2), cue ideal 10–14 kata, maks mutlak 16. Window cue = kata/2,0 + 0,4 detik jeda, dibulatkan KE ATAS ke 0,2 detik terdekat. Angka dihitung kata ucapannya. Atempo target 1,00x, maks 1,05x. Tetap 11 cue, tidak ada cue dipecah; beat/fakta kunci/mekanisme dipertahankan. Cue yang teksnya dipotong/diubah: 6, 7, 8, 9, 10.
Audit: kata total 151 -> 141, cue maks 17 -> 14 kata, durasi 62.5s -> 75.2s.
1. This nozzle clicks off by itself, but it never knows your tank is full.
2. Pour from a bottle, and one splash lands on a hot engine.
3. So fuel hides in an underground tank, pumped up through a hose.
4. But a plain hose keeps pouring, long after the tank overflows.
5. So the nozzle gets a lever. Squeeze, fuel flows. Release, a valve snaps shut.
6. A latch holds the lever open, until you look away and it floods again.
7. Engineers drill a tiny hole near the tip, tube leading to a rubber diaphragm.
8. Inside, fuel squeezes through a narrow throat, sucking air through that tube.
9. When fuel covers the hole, suction grabs the diaphragm and trips the latch. Click.
10. Squeeze too hard, splashback covers the hole early, clicking at half a tank.
11. It never knew full. It only felt that tiny hole drown.

## Timing
| Cue | Kata | Window (s) | Start–End (s) | Kata/detik |
|---|---|---|---|---|
| 1 | 14 | 7.4 | 0.0–7.4 | 1.89 |
| 2 | 12 | 6.4 | 7.4–13.8 | 1.88 |
| 3 | 12 | 6.4 | 13.8–20.2 | 1.88 |
| 4 | 11 | 6.0 | 20.2–26.2 | 1.83 |
| 5 | 14 | 7.4 | 26.2–33.6 | 1.89 |
| 6 | 14 | 7.4 | 33.6–41.0 | 1.89 |
| 7 | 14 | 7.4 | 41.0–48.4 | 1.89 |
| 8 | 12 | 6.4 | 48.4–54.8 | 1.88 |
| 9 | 14 | 7.4 | 54.8–62.2 | 1.89 |
| 10 | 13 | 7.0 | 62.2–69.2 | 1.86 |
| 11 | 11 | 6.0 | 69.2–75.2 | 1.83 |
| Total | 141 | 75.2 | 0.0–75.2 | 1.88 |

## Build ulang v2 (Damar 2026-12-19 23:55 WIB)
Scene lama REJECT grafis kacau. Syarat utama: rasio benda 1:1 real world (nozzle 0,28m, tangki motor 0,45m, motor 2,0x1,1m, pompa 1,5x0,9m, selang dia 0,025m, kanopi 5m). Cutaway via kamera dekat ke nozzle ukuran asli, bukan nozzle diperbesar.
VO digenerate manual oleh Damar via ElevenLabs/Gemini. Window mengikuti laju VO asli: kata/1.0 + 0,6s jeda bulat ke atas 0,2s. Lirik 141 kata 11 cue tidak berubah.
| Cue | Kata | Window (s) | Start-End (s) |
|---|---|---|---|
| 1 | 14 | 14.6 | 0.0-14.6 |
| 2 | 12 | 12.6 | 14.6-27.2 |
| 3 | 12 | 12.6 | 27.2-39.8 |
| 4 | 11 | 11.6 | 39.8-51.4 |
| 5 | 14 | 14.6 | 51.4-66.0 |
| 6 | 14 | 14.6 | 66.0-80.6 |
| 7 | 14 | 14.6 | 80.6-95.2 |
| 8 | 12 | 12.6 | 95.2-107.8 |
| 9 | 14 | 14.6 | 107.8-122.4 |
| 10 | 13 | 13.6 | 122.4-136.0 |
| 11 | 11 | 11.6 | 136.0-147.6 |
| Total | 141 | 147.6 | 0.0-147.6 |

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
Data test ElevenLabs studio #3: cue1 13 kata VO 8,1s, cue2 14 kata VO 8,3s (~1,6-1,7 kata/detik); window kata/1,0+0,6 menyisakan gap kosong 5,5s. Window baru = kata/1,6 + 0,3s jeda, bulat ke atas 0,2s. Durasi 147.6s -> 92.4s. Lirik final tidak diubah.

| Cue | Kata | Window (s) | Start-End (s) |
|---|---|---|---|
| 1 | 14 | 9.2 | 0.0-9.2 |
| 2 | 12 | 7.8 | 9.2-17.0 |
| 3 | 12 | 7.8 | 17.0-24.8 |
| 4 | 11 | 7.2 | 24.8-32.0 |
| 5 | 14 | 9.2 | 32.0-41.2 |
| 6 | 14 | 9.2 | 41.2-50.4 |
| 7 | 14 | 9.2 | 50.4-59.6 |
| 8 | 12 | 7.8 | 59.6-67.4 |
| 9 | 14 | 9.2 | 67.4-76.6 |
| 10 | 13 | 8.6 | 76.6-85.2 |
| 11 | 11 | 7.2 | 85.2-92.4 |
| Total | 141 | 92.4 | 0.0-92.4 |

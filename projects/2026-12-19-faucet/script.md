# Every Faucet Is Just a Hole With a Lid
Source: Grasfam https://www.youtube.com/shorts/gRfgS4EjNyE "Isi keran ternyata kayak gini" id-orig transcript downloaded 2026-12-19. ATM beat-per-beat own English words.
VO: digenerate MANUAL oleh Damar via ElevenLabs/Gemini dari lirik final di bawah. Agen tidak generate VO. VO tidak boleh dipercepat (atempo 1,00x); window cue mengikuti durasi VO asli.

## Naskah baru — batas aman lirik VO (Damar 2026-12-19 22:33 WIB)
Aturan: tiap cue maks 2,0 kata/detik terencana (plafon 2,2), cue ideal 10–14 kata, maks mutlak 16. Window cue = kata/2,0 + 0,4 detik jeda, dibulatkan KE ATAS ke 0,2 detik terdekat. Angka dihitung kata ucapannya. Atempo target 1,00x, maks 1,05x. Tetap 11 cue, tidak ada cue dipecah; beat/fakta kunci/mekanisme dipertahankan. Cue yang teksnya dipotong/diubah: 1, 2, 3, 5, 6, 7, 8, 9, 10, 11.
Audit: kata total 181 -> 149, cue maks 20 -> 14 kata, durasi 74.5s -> 79.4s.
1. Every faucet is a hole with a lid; a flooded bathroom proved it.
2. Pipe spring water straight indoors, and it never stops. The floor becomes a pool.
3. Screw a threaded stem tipped with rubber. Turn it down, rubber seals the hole.
4. One stream only, though. Your head gets soaked while your back stays dry.
5. Punch holes in a can, fit it over the outlet: stream becomes a shower.
6. Then freezing mountain water arrives, so a heater and second pipe join in.
7. Two taps, hot and cold: balancing them scalds you, then chills you, every time.
8. Both pipes meet in one lever, around a hollow ball between rubber seals.
9. Tilt left hot, right cold, center warm. Every tilt grinds the rubber thinner.
10. Until it drips. Swap in two ceramic discs, one fixed, one turning, barely wearing.
11. Lift, turn, warm water. Every faucet does one job: opening and closing a hole.

## Retime VO asli (Damar 2026-12-19 23:30 WIB)
Rencana 2,0 kata/detik terbukti masih terlalu cepat untuk VO manual Damar: contoh #4 cue2, 13 kata VO asli 12,4 detik (~1,05 kata/detik), dipaksa window 7s = pill amber 1,75x di menu 3.1 Lirik VO Timeline. Data VO per cue tidak ada di VM, jadi dipakai laju konservatif turunan titik data itu: window baru = kata/1,0 + 0,6 detik jeda, dibulatkan ke atas ke 0,2 detik. Lirik TIDAK dipotong lagi dan VO TIDAK dipercepat; window mengikuti VO. Durasi 79.4s -> 155.6s. Scene di-retime piecewise-linear per cue di `gemini-result-retimed.html` (backup versi 2,0 kata/detik: `gemini-result-retimed-2wps.html`). Verifikasi akhir wajib setelah VO Damar masuk: menu 3.1 nol pill amber (percepatan >1,15x), idealnya rate 1,00x tanpa fitted.

## Timing
| Cue | Kata | Window (s) | Start–End (s) | Kata/detik |
|---|---|---|---|---|
| 1 | 13 | 13.6 | 0.0–13.6 | 0.96 |
| 2 | 14 | 14.6 | 13.6–28.2 | 0.96 |
| 3 | 14 | 14.6 | 28.2–42.8 | 0.96 |
| 4 | 13 | 13.6 | 42.8–56.4 | 0.96 |
| 5 | 14 | 14.6 | 56.4–71.0 | 0.96 |
| 6 | 13 | 13.6 | 71.0–84.6 | 0.96 |
| 7 | 14 | 14.6 | 84.6–99.2 | 0.96 |
| 8 | 13 | 13.6 | 99.2–112.8 | 0.96 |
| 9 | 13 | 13.6 | 112.8–126.4 | 0.96 |
| 10 | 14 | 14.6 | 126.4–141.0 | 0.96 |
| 11 | 14 | 14.6 | 141.0–155.6 | 0.96 |
| Total | 149 | 155.6 | 0.0–155.6 | 0.96 |

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
Data test ElevenLabs studio #3: cue1 13 kata VO 8,1s, cue2 14 kata VO 8,3s (~1,6-1,7 kata/detik); window kata/1,0+0,6 menyisakan gap kosong 5,5s. Window baru = kata/1,6 + 0,3s jeda, bulat ke atas 0,2s. Durasi 155.6s -> 98.2s. Lirik final tidak diubah.

| Cue | Kata | Window (s) | Start-End (s) |
|---|---|---|---|
| 1 | 13 | 8.6 | 0.0-8.6 |
| 2 | 14 | 9.2 | 8.6-17.8 |
| 3 | 14 | 9.2 | 17.8-27.0 |
| 4 | 13 | 8.6 | 27.0-35.6 |
| 5 | 14 | 9.2 | 35.6-44.8 |
| 6 | 13 | 8.6 | 44.8-53.4 |
| 7 | 14 | 9.2 | 53.4-62.6 |
| 8 | 13 | 8.6 | 62.6-71.2 |
| 9 | 13 | 8.6 | 71.2-79.8 |
| 10 | 14 | 9.2 | 79.8-89.0 |
| 11 | 14 | 9.2 | 89.0-98.2 |
| Total | 149 | 98.2 | 0.0-98.2 |

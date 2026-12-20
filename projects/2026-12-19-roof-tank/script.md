# Your Roof Tank Is Stored Pressure
Source: Grasfam https://www.youtube.com/shorts/ILVjz87Bb7M "Kok tandon air selalu di atap?" id-orig transcript downloaded 2026-12-19. ATM beat-per-beat own English words.
VO: digenerate MANUAL oleh Damar via ElevenLabs/Gemini dari lirik final di bawah. Agen tidak generate VO. VO tidak boleh dipercepat (atempo 1,00x); window cue mengikuti durasi VO asli.

## Naskah baru — batas aman lirik VO (Damar 2026-12-19 22:33 WIB)
Aturan: tiap cue maks 2,0 kata/detik terencana (plafon 2,2), cue ideal 10–14 kata, maks mutlak 16. Window cue = kata/2,0 + 0,4 detik jeda, dibulatkan KE ATAS ke 0,2 detik terdekat. Angka dihitung kata ucapannya. Atempo target 1,00x, maks 1,05x. Tetap 11 cue, tidak ada cue dipecah; beat/fakta kunci/mekanisme dipertahankan. Cue yang teksnya dipotong/diubah: 1, 2, 3, 5, 6, 8, 9.
Audit: kata total 177 -> 147, cue maks 20 -> 14 kata, durasi 73.0s -> 78.2s.
1. Almost every house puts its water tank on the roof, despite the pumping work.
2. Put the tank on the ground, level with the tap, and get a drip.
3. No push means the pump must wake every single time you turn a tap.
4. Then the power dies, and your water dies with it.
5. Lift it to the roof instead: pump fills it once, then gravity takes over.
6. Its weight shoves water downhill: each extra meter adds a tenth of a bar.
7. Even in a blackout, taps keep flowing until that roof tank runs dry.
8. But the upstairs shower stays weak, sitting just one meter below the tank.
9. Raise it on a tower, seven meters above the shower, and widen the pipe.
10. Straighten the bends, vent the trapped air bubble, and the flow stops stuttering.
11. That roof tank was never storage. It is stored pressure for the whole house.

## Retime VO asli (Damar 2026-12-19 23:30 WIB)
Rencana 2,0 kata/detik terbukti masih terlalu cepat untuk VO manual Damar: contoh #4 cue2, 13 kata VO asli 12,4 detik (~1,05 kata/detik), dipaksa window 7s = pill amber 1,75x di menu 3.1 Lirik VO Timeline. Data VO per cue tidak ada di VM, jadi dipakai laju konservatif turunan titik data itu: window baru = kata/1,0 + 0,6 detik jeda, dibulatkan ke atas ke 0,2 detik. Lirik TIDAK dipotong lagi dan VO TIDAK dipercepat; window mengikuti VO. Durasi 78.2s -> 153.6s. Scene di-retime piecewise-linear per cue di `gemini-result-retimed.html` (backup versi 2,0 kata/detik: `gemini-result-retimed-2wps.html`). Verifikasi akhir wajib setelah VO Damar masuk: menu 3.1 nol pill amber (percepatan >1,15x), idealnya rate 1,00x tanpa fitted.

## Timing
| Cue | Kata | Window (s) | Start–End (s) | Kata/detik |
|---|---|---|---|---|
| 1 | 14 | 14.6 | 0.0–14.6 | 0.96 |
| 2 | 14 | 14.6 | 14.6–29.2 | 0.96 |
| 3 | 14 | 14.6 | 29.2–43.8 | 0.96 |
| 4 | 10 | 10.6 | 43.8–54.4 | 0.94 |
| 5 | 14 | 14.6 | 54.4–69.0 | 0.96 |
| 6 | 14 | 14.6 | 69.0–83.6 | 0.96 |
| 7 | 13 | 13.6 | 83.6–97.2 | 0.96 |
| 8 | 13 | 13.6 | 97.2–110.8 | 0.96 |
| 9 | 14 | 14.6 | 110.8–125.4 | 0.96 |
| 10 | 13 | 13.6 | 125.4–139.0 | 0.96 |
| 11 | 14 | 14.6 | 139.0–153.6 | 0.96 |
| Total | 147 | 153.6 | 0.0–153.6 | 0.96 |

## Retime 1,6 kata/detik (koreksi Damar 2026-12-20 07:33-07:37 WIB)
Data test ElevenLabs studio #3: cue1 13 kata VO 8,1s, cue2 14 kata VO 8,3s (~1,6-1,7 kata/detik); window kata/1,0+0,6 menyisakan gap kosong 5,5s. Window baru = kata/1,6 + 0,3s jeda, bulat ke atas 0,2s. Durasi 153.6s -> 96.8s. Lirik final tidak diubah.

| Cue | Kata | Window (s) | Start-End (s) |
|---|---|---|---|
| 1 | 14 | 9.2 | 0.0-9.2 |
| 2 | 14 | 9.2 | 9.2-18.4 |
| 3 | 14 | 9.2 | 18.4-27.6 |
| 4 | 10 | 6.6 | 27.6-34.2 |
| 5 | 14 | 9.2 | 34.2-43.4 |
| 6 | 14 | 9.2 | 43.4-52.6 |
| 7 | 13 | 8.6 | 52.6-61.2 |
| 8 | 13 | 8.6 | 61.2-69.8 |
| 9 | 14 | 9.2 | 69.8-79.0 |
| 10 | 13 | 8.6 | 79.0-87.6 |
| 11 | 14 | 9.2 | 87.6-96.8 |
| Total | 147 | 96.8 | 0.0-96.8 |

# Part 3/3 ("Pukul 22.00"): Daftar SFX, Musik, dan Audio Cue Sheet

- **Serial:** Notifikasi dari Nomor Sendiri
- **Part:** 3/3 ("Pukul 22.00" - Final)
- **Durasi:** 55 detik (`1650` frame @ `30 fps`)
- **Jam di Layar:** `21.59` lalu meloncat melewati `22.00` ke `22.01`
- **Format Canvas:** `1080x1920` (9:16 vertikal, Two-Band L-Shaped Safe Zone)

## 1. Musik Latar (Non-Melodik)

| Waktu Masuk | Frame | Waktu Selesai | File Stem | Volume | Catatan Arahan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `0:00.40` | `12` | `0:55.00` | `public/sfx/serial/drone-p3.wav` | `0.30` (duck ke `0.13` saat narasi) | Drone sub-bass 48 Hz terdalam untuk puncak ketegangan menuju pukul 22.00. |

## 2. Daftar SFX (Sound Effects)

| No | Waktu Masuk | Frame (30fps) | File Stem | Volume | Adegan | Keterangan |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| 1 | `0:00.15` | `5` | `public/sfx/serial/ringtone.wav` | `0.85` | `p3-s1` Video Call | Dering pertama video call dari nomor duplikat |
| 2 | `0:02.10` | `63` | `public/sfx/serial/ringtone.wav` | `0.88` | `p3-s1` Video Call | Dering kedua sebelum terangkat otomatis |
| 3 | `0:04.40` | `132` | `public/sfx/serial/call-connect.wav` | `0.90` | `p3-s1` Video Call | Panggilan terangkat sendiri tanpa disentuh |
| 4 | `0:04.45` | `134` | `public/sfx/serial/glitch.wav` | `0.72` | `p3-s1` Video Call | Glitch pembuka POV dari sudut belakang kamar |
| 5 | `0:07.60` | `228` | `public/sfx/serial/breath.wav` | `0.65` | `p3-s1` Video Call | Napas tercekat melihat punggung sendiri |
| 6 | `0:11.35` | `341` | `public/sfx/serial/vibrate.wav` | `0.86` | `p3-s1` Video Call | Getar SMS darurat Nomor A |
| 7 | `0:11.40` | `342` | `public/sfx/serial/notif.wav` | `0.90` | `p3-s1` Video Call | Banner SMS: "Jangan menoleh! Matikan lampu sebelum 22.00." |
| 8 | `0:15.80` | `474` | `public/sfx/serial/notif.wav` | `0.88` | `p3-s2` Chat | Instruksi: "Di gelap dia tidak bisa meniru bayanganmu." |
| 9 | `0:19.55` | `587` | `public/sfx/serial/vibrate.wav` | `0.90` | `p3-s2` Chat | Getar 3 detik tersisa |
| 10 | `0:19.60` | `588` | `public/sfx/serial/notif.wav` | `0.92` | `p3-s2` Chat | Pesan terakhir: "Sekarang! 3 detik menuju 22.00!" |
| 11 | `0:19.65` | `590` | `public/sfx/serial/glitch.wav` | `0.62` | `p3-s2` Chat | Sinyal lintas waktu mulai melemah |
| 12 | `0:24.00` | `720` | `public/sfx/serial/tick.wav` | `0.82` | `p3-s3` Countdown | Hitung mundur 3 |
| 13 | `0:24.20` | `726` | `public/sfx/serial/breath.wav` | `0.75` | `p3-s3` Countdown | Napas berlari ke saklar |
| 14 | `0:25.20` | `756` | `public/sfx/serial/tick.wav` | `0.88` | `p3-s3` Countdown | Hitung mundur 2 |
| 15 | `0:26.40` | `792` | `public/sfx/serial/tick.wav` | `0.95` | `p3-s3` Countdown | Hitung mundur 1 |
| 16 | `0:28.00` | `840` | `public/sfx/serial/lamp-off.wav` | `0.96` | `p3-s4` Blackout | Saklar lampu dimatikan tepat di batas 22.00 |
| 17 | `0:29.00` | `870` | `public/sfx/serial/glitch.wav` | `0.85` | `p3-s4` Blackout | Glitch merah terakhir saat anomali terputus |
| 18 | `0:30.20` | `906` | `public/sfx/serial/tick.wav` | `0.70` | `p3-s4` Blackout | Jam bergerak ke 22.00 |
| 19 | `0:34.30` | `1029` | `public/sfx/serial/notif.wav` | `0.62` | `p3-s5` Twist | Konfirmasi pesan otomatis terkirim ke 21.47 |
| 20 | `0:42.40` | `1272` | `public/sfx/serial/breath.wav` | `0.72` | `p3-s5` Twist | Hening saat pantulan layar berkedip terlambat |
| 21 | `0:44.60` | `1338` | `public/sfx/serial/glitch.wav` | `0.58` | `p3-s5` Twist | Glitch halus penutup |
| 22 | `0:45.60` | `1368` | `public/sfx/serial/glitch.wav` | `0.60` | `p3-s6` Finale | Potongan hitam ke kalimat penutup |

## 3. Daftar Dialog / Narasi Suara (VO)

| Waktu Masuk | File Stem | Pembicara | Teks Persis Naskah |
| :--- | :--- | :--- | :--- |
| `0:05.00` | `public/sfx/serial/vo-p3-narration-1.mp3` | Rani | "Panggilan video itu terangkat sendiri. Kameranya menyorot punggungku dari sudut gelap kamar." |
| `0:30.30` | `public/sfx/serial/vo-p3-narration-2.mp3` | Rani | "Saklar kupencet tepat waktu. Jam akhirnya bergerak." |
| `0:34.60` | `public/sfx/serial/vo-p3-narration-3.mp3` | Rani | "Kamarku kembali kosong. Tapi di folder terkirim, HP-ku baru saja mengirim pesan ke pukul 21.47 kemarin." |

## 4. Rencana Distribusi Part 3 (Siap Salin)

- **Format Serial:** 3 Part Linear (penutup Series).
- **Caption:** `Tamat (3/3). Coba tonton ulang Part 1 sekarang, semua petunjuknya sudah ada sejak detik 0:41.`
- **Hashtag:** `#ceritaanimasi #misteri #thriller #plottwist #fyp`
- **Komentar sematan:** `Sekarang coba balik ke Part 1 dan cek detik 0:41. Sadarkah kamu siapa yang sebenarnya berkedip terlambat di akhir Part 3?`

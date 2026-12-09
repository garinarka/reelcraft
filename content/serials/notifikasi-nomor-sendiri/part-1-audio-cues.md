# Part 1/3 ("Dua Aku"): Daftar SFX, Musik, dan Audio Cue Sheet

- **Serial:** Notifikasi dari Nomor Sendiri
- **Part:** 1/3 ("Dua Aku")
- **Durasi:** 55 detik (`1650` frame @ `30 fps`)
- **Jam di Layar:** `21.47` (konstan sepanjang Part 1)
- **Format Canvas:** `1080x1920` (9:16 vertikal)

## 1. Musik Latar (Non-Melodik)

| Waktu Masuk | Frame | Waktu Selesai | File Stem | Volume | Catatan Arahan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `0:03.00` | `90` | `0:55.00` | `public/sfx/serial/drone-p1.wav` | `0.26` (duck ke `0.13` saat narasi/suara pintu) | Drone sub-bass gelap tanpa melodi. Masuk tepat setelah hening Hook agar kontras tegang terasa, intensitas naik bertahap menuju akhir Part 1. |

> Hook `0:00.00` sampai `0:03.00` sengaja tanpa musik latar sesuai naskah: dua kali getar HP lalu hening total.

## 2. Daftar SFX (Sound Effects)

| No | Waktu Masuk | Frame (30fps) | File Stem | Volume | Adegan | Keterangan |
| :---: | :--- | :---: | :--- | :---: | :--- | :--- |
| 1 | `0:00.15` | `5` | `public/sfx/serial/vibrate.wav` | `0.90` | `p1-s1` Hook | Getar HP pertama di layar hitam saat notifikasi "Rani (Aku)" muncul |
| 2 | `0:00.95` | `29` | `public/sfx/serial/vibrate.wav` | `0.90` | `p1-s1` Hook | Getar HP kedua, lalu hening hingga `0:03.00` |
| 3 | `0:09.45` | `284` | `public/sfx/serial/vibrate.wav` | `0.75` | `p1-s2` Setup | Getar halus tepat sebelum SMS pertama tampil |
| 4 | `0:09.50` | `285` | `public/sfx/serial/notif.wav` | `0.85` | `p1-s2` Setup | Notifikasi pesan Nomor A: "Jangan buka pintu. Sekarang." |
| 5 | `0:12.30` | `369` | `public/sfx/serial/notif.wav` | `0.85` | `p1-s3a` Bukti | Notifikasi pesan Nomor A: "3 detik lagi lampu mati." |
| 6 | `0:13.50` | `405` | `public/sfx/serial/tick.wav` | `0.70` | `p1-s3a` Bukti | Hitung mundur angka `3` |
| 7 | `0:14.50` | `435` | `public/sfx/serial/tick.wav` | `0.78` | `p1-s3a` Bukti | Hitung mundur angka `2` |
| 8 | `0:15.50` | `465` | `public/sfx/serial/tick.wav` | `0.88` | `p1-s3a` Bukti | Hitung mundur angka `1` |
| 9 | `0:16.50` | `495` | `public/sfx/serial/lamp-off.wav` | `0.95` | `p1-s3b` Blackout | Lampu kos padam mendadak, layar hitam pekat 1 detik penuh |
| 10 | `0:17.50` | `525` | `public/sfx/serial/glitch.wav` | `0.85` | `p1-s3b` Blackout | Glitch RGB merah saat lampu menyala kembali |
| 11 | `0:20.30` | `609` | `public/sfx/serial/notif.wav` | `0.55` | `p1-s3c` Bukti | Bunyi halus saat balasan Rani ("Kamu siapa?") terkirim |
| 12 | `0:22.00` | `660` | `public/sfx/serial/breath.wav` | `0.65` | `p1-s3c` Bukti | Napas gugup saat indikator mengetik Nomor A muncul lama lalu hilang |
| 13 | `0:25.40` | `762` | `public/sfx/serial/notif.wav` | `0.85` | `p1-s4` Eskalasi | Notifikasi pesan Nomor A: "Aku kamu. Dari besok malam." |
| 14 | `0:25.45` | `764` | `public/sfx/serial/glitch.wav` | `0.55` | `p1-s4` Eskalasi | Glitch singkat bernuansa supernatural pada pesan lintas waktu |
| 15 | `0:28.00` | `840` | `public/sfx/serial/knock.wav` | `0.90` | `p1-s4` Eskalasi | Ketukan pelan pertama di pintu kos |
| 16 | `0:29.10` | `873` | `public/sfx/serial/knock.wav` | `0.92` | `p1-s4` Eskalasi | Ketukan pelan kedua di pintu kos |
| 17 | `0:30.20` | `906` | `public/sfx/serial/knock.wav` | `0.95` | `p1-s4` Eskalasi | Ketukan pelan ketiga diikuti jeda panjang tegang (`30.5s` sampai `33.4s`) |
| 18 | `0:34.75` | `1043` | `public/sfx/serial/vibrate.wav` | `0.80` | `p1-s4` Eskalasi | Getar mendesak sebelum peringatan Nomor A |
| 19 | `0:34.80` | `1044` | `public/sfx/serial/notif.wav` | `0.90` | `p1-s4` Eskalasi | Notifikasi pesan Nomor A: "Itu bukan aku di luar. Jangan buka." |
| 20 | `0:38.60` | `1158` | `public/sfx/serial/breath.wav` | `0.70` | `p1-s5` Petunjuk | Napas tertahan saat kamera menyorot wajah Rani yang membeku |
| 21 | `0:41.00` | `1230` | `public/sfx/serial/glitch.wav` | `0.48` | `p1-s5` Petunjuk | Desis glitch samar tepat selama 12 frame (`1230..1241`) pantulan "22.00" di kaca jendela |
| 22 | `0:49.00` | `1470` | `public/sfx/serial/glitch.wav` | `0.58` | `p1-s6` Cliffhanger | Glitch pendek saat layar memotong ke hitam dan muncul pertanyaan akhir |

## 3. Daftar Dialog / Narasi Suara (VO Preview)

| Waktu Masuk | Frame | Estimasi Selesai | File Stem | Pembicara | Teks Persis Naskah |
| :--- | :---: | :--- | :--- | :--- | :--- |
| `0:03.05` | `92` | `0:08.15` | `public/sfx/serial/vo-p1-narration-1.mp3` | Rani (ElevenLabs ID Web, `eleven_multilingual_v2`) | "Jam 21.47. Aku lagi rebahan. Tiba-tiba ada SMS dari nomorku sendiri." |
| `0:18.40` | `552` | `0:19.92` | `public/sfx/serial/vo-p1-narration-2.mp3` | Rani (ElevenLabs ID Web, `eleven_multilingual_v2`) | "Itu bukan kebetulan." |
| `0:45.20` | `1356` | `0:47.72` | `public/sfx/serial/vo-p1-door-voice.mp3` | Suara di balik pintu (ElevenLabs ID + filter teredam pintu kayu & lorong) | "Rani? Ini aku. Buka dong." |

> **Catatan Produksi & Compliance:** Preview memakai suara sintetis (`tts`), sehingga `publish-manifest.json` otomatis menandai `shopeeAiToggleRequired: true`. Untuk unggahan final bebas label AI voice, cukup timpa ketiga file di atas dengan rekaman suara asli dan ubah `provenance.voiceoverSource` di `part-1.json` menjadi `"human"`.

## 4. Rencana Distribusi Part 1 (Siap Salin)

- **Format Serial:** 3 Part Linear (masukkan ke fitur Series / Playlist berurutan).
- **Caption:** `Dua 'aku' di balik pintu. Perhatikan pantulan kaca di detik 0:41 sebelum lanjut ke Part 2.`
- **Hashtag:** `#ceritaanimasi #misteri #thriller #bersambung #fyp`
- **Komentar sematan:** `Perhatikan pantulan kaca di detik 0:41. Menurutmu siapa yang di balik pintu, dan siapa yang mengirim SMS? Tulis teorimu di bawah.`
- **Pancingan tonton ulang:** Cek angka merah samar di pantulan kaca jendela pada detik `0:41`.

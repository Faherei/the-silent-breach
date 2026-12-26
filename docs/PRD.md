# PRD — Product Requirements Document
## The Silent Breach

**Versi:** 0.1 — Draft baseline  
**Status:** Siap menjadi acuan awal implementasi; perlu validasi kelompok.

## 1. Visi produk
Membuat game simulasi keputusan etika siber yang membantu pegawai universitas berlatih merespons temuan kerentanan dan potensi paparan data secara bertanggung jawab.

**Tagline:** Your Ethics. Their Privacy. One Critical Decision.

## 2. Tujuan produk
- Mengajarkan perilaku pelaporan yang bertanggung jawab.
- Memperjelas batas otorisasi dalam security testing.
- Menekankan perlindungan data dan individu terdampak.
- Memberikan pengalaman belajar melalui feedback dan konsekuensi.

## 3. Persona
**Persona utama — IT Support Staff**
- Bekerja di universitas.
- Memiliki akses teknis terbatas sesuai tugas.
- Menemukan indikasi kelemahan sistem.
- Menghadapi tekanan atasan dan harus menentukan jalur eskalasi.

**Persona sekunder — Pegawai universitas**
- Bukan spesialis keamanan.
- Perlu memahami cara melaporkan indikasi insiden dan tidak menyebarkan informasi sensitif.

## 4. User journey
1. Pemain membuka game dan memilih Play.
2. Pemain membaca tujuan, peran, dan aturan.
3. Pemain mengikuti intro cerita.
4. Pemain menyelesaikan empat chapter keputusan.
5. Sistem menampilkan feedback setelah setiap pilihan.
6. Progress dan skor diperbarui.
7. Game menampilkan ending berdasarkan keputusan.
8. Pemain membaca learning summary dan dapat bermain ulang.

## 5. Fitur dan prioritas
| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| FR-01 | Main Menu | Play, How to Play, Learning Goals, Credits | Must |
| FR-02 | Story Intro | Menjelaskan latar, peran, dan insiden | Must |
| FR-03 | Chapter Navigation | Empat chapter dengan status progress | Must |
| FR-04 | Decision Challenge | Menampilkan situasi dan 2–3 pilihan | Must |
| FR-05 | Feedback | Menjelaskan alasan, risiko, dan tindakan lebih tepat | Must |
| FR-06 | Score System | Skor 0–400 berdasarkan pilihan | Must |
| FR-07 | Progress Indicator | Menampilkan chapter selesai/berjalan | Must |
| FR-08 | Ending Logic | Good / Mixed / Poor outcome | Must |
| FR-09 | Learning Summary | Menampilkan prinsip pembelajaran | Must |
| FR-10 | Badge | Memberikan badge berdasarkan performa | Should |
| FR-11 | Replay / Restart | Mengulang dari awal dan menghapus sesi | Must |
| FR-12 | Local Save | Menyimpan progres lokal secara opsional | Should |
| FR-13 | Responsive Layout | Layak pada laptop dan layar lebih kecil | Must |
| FR-14 | Sound / Animation | Efek suara atau animasi opsional | Could |

## 6. Aturan skor
- Setiap chapter bernilai maksimum 100 poin.
- Empat chapter menghasilkan maksimum 400 poin.
- Pilihan paling bertanggung jawab: +100.
- Pilihan berisiko tetapi masih dapat diperbaiki: +40 sampai +60.
- Pilihan yang melanggar prinsip utama: 0 sampai +20.
- Skor tidak boleh menjadi satu-satunya penentu pembelajaran; feedback tetap ditampilkan untuk semua pilihan.

**Badge baseline:**
- 320–400: Ethical Guardian
- 220–319: Responsible Responder
- 0–219: Needs Further Training

Ambang ini adalah keputusan desain game, bukan standar sertifikasi profesional.

## 7. Kriteria penerimaan produk
- Pemain dapat memulai game dari Main Menu.
- Pemain dapat menyelesaikan empat chapter.
- Setiap chapter menampilkan pilihan dan feedback.
- Pilihan memperbarui skor dan progress.
- Ending ditentukan oleh akumulasi keputusan.
- Learning summary muncul setelah ending.
- Restart mengembalikan skor, progress, dan state ke awal.
- Tidak ada data pribadi nyata atau fitur yang melakukan aktivitas keamanan terhadap sistem sungguhan.

## 8. Non-goals
Tidak membangun backend, akun pengguna, multiplayer, leaderboard online, integrasi LMS, atau simulasi eksploitasi teknis.

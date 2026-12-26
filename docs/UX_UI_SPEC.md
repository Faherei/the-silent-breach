# UX/UI Specification — The Silent Breach

## 1. Arah visual
- Tema: cybersecurity operations, profesional, bukan horor.
- Warna utama: navy gelap `#0B1220`, biru `#1769AA`, cyan `#55C7E8`.
- Warna status: hijau untuk tindakan bertanggung jawab, amber untuk peringatan, merah untuk risiko.
- Font: sans-serif modern yang mudah dibaca.
- Layout: panel tengah dengan lebar nyaman, header progress, kartu cerita, dan pilihan besar.

## 2. Daftar layar

### Screen 1 — Main Menu
Elemen:
- Logo/judul The Silent Breach.
- Tagline.
- Tombol Play Game, How to Play, Learning Goals, Credits.
- Ilustrasi ruang operasi IT universitas.
Aksi utama: Play Game membuka intro.

### Screen 2 — Story Intro
Elemen:
- Ringkasan insiden.
- Peran pemain.
- Tujuan misi.
- Tombol Lanjut.
Aksi: masuk Chapter 1.

### Screen 3 — Decision Challenge
Elemen:
- Label chapter dan progress.
- Judul situasi.
- Narasi.
- Kartu pilihan A/B/C.
- Skor dan progress ringkas.
Aksi: memilih satu opsi; setelah dipilih, tampilkan feedback.

### Screen 4 — Feedback
Elemen:
- Status keputusan.
- Judul feedback.
- Alasan dan konsekuensi.
- Prinsip pembelajaran.
- Tombol Lanjut.
Aksi: menuju chapter berikutnya.

### Screen 5 — Progress / Score
Dapat tampil sebagai panel ringkas di header atau layar transisi:
- Chapter selesai.
- Skor terkini.
- Badge sementara bila ada.

### Screen 6 — Ending
Elemen:
- Good / Mixed / Poor ending.
- Ringkasan konsekuensi.
- Total skor.
- Badge.

### Screen 7 — Learning Summary
Elemen:
- 4–5 prinsip inti.
- Tombol Main Lagi.
- Tombol Selesai.

## 3. Navigasi
Menu → Intro → Chapter 1 → Feedback → Chapter 2 → Feedback → Chapter 3 → Feedback → Chapter 4 → Feedback → Ending → Learning Summary.

## 4. Interaksi
- Kartu pilihan memiliki hover/focus state.
- Setelah pilihan dipilih, pilihan lain dinonaktifkan sampai pemain lanjut.
- Feedback selalu terlihat sebelum pemain berpindah chapter.
- Progress indicator menunjukkan 1/4 hingga 4/4.
- Restart meminta konfirmasi.

## 5. Responsivitas dan aksesibilitas
- Desktop: dua kolom opsional (cerita dan panel status).
- Mobile: satu kolom, tombol pilihan full-width.
- Gunakan label teks selain warna untuk status.
- Fokus keyboard terlihat jelas.
- Ukuran tombol nyaman disentuh.
- Hormati `prefers-reduced-motion`.

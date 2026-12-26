# Test Plan & Definition of Done
## The Silent Breach

## 1. Functional test cases
| ID | Skenario | Langkah | Hasil yang diharapkan |
|---|---|---|---|
| TC-01 | Main menu | Buka aplikasi | Menu tampil tanpa error |
| TC-02 | Start game | Klik Play | Intro tampil |
| TC-03 | Chapter sequence | Selesaikan tiap chapter | Chapter berjalan berurutan |
| TC-04 | Decision selection | Pilih satu opsi | Pilihan terkunci dan feedback tampil |
| TC-05 | Score update | Pilih opsi dengan nilai berbeda | Skor bertambah sesuai konfigurasi |
| TC-06 | Progress update | Selesaikan chapter | Progress bertambah |
| TC-07 | Consequence flags | Pilih opsi yang menetapkan flag | Flag tersimpan dalam state |
| TC-08 | Ending logic | Selesaikan game dengan kombinasi pilihan berbeda | Ending sesuai aturan skor dan flags |
| TC-09 | Learning summary | Capai ending | Ringkasan pembelajaran tampil |
| TC-10 | Restart | Klik Main Lagi dan konfirmasi | Skor/progress/flags kembali ke awal |
| TC-11 | Refresh persistence | Refresh saat fitur save aktif | State dipulihkan atau game memberi opsi mulai ulang |
| TC-12 | No persistence | Simulasikan localStorage tidak tersedia | Game tetap playable dalam sesi aktif |

## 2. Content and ethics review
- [ ] Tidak ada data pribadi nyata.
- [ ] Tidak ada instruksi eksploitasi sistem nyata.
- [ ] Pengujian keamanan secara eksplisit dibatasi oleh otorisasi.
- [ ] Feedback menjelaskan risiko dan perilaku yang lebih bertanggung jawab.
- [ ] Tidak ada klaim hukum spesifik tanpa verifikasi sumber.
- [ ] Istilah dan narasi konsisten dengan skenario Group 7.

## 3. Usability review
- [ ] Tujuan game mudah dipahami.
- [ ] Pemain mengetahui chapter/progress.
- [ ] Pilihan mudah dibaca dan diklik.
- [ ] Feedback muncul sebelum lanjut.
- [ ] Tampilan dapat digunakan pada resolusi laptop umum.
- [ ] Tombol keyboard/focus state berfungsi.

## 4. Definition of Done
- Seluruh Must-have PRD diimplementasikan.
- Empat chapter dan semua opsi telah diuji.
- Semua ending dapat dicapai melalui kombinasi keputusan yang sesuai.
- Skor, progress, badge, dan learning summary berfungsi.
- Tidak ada error kritis di console saat playthrough normal.
- Game dapat dijalankan dari instruksi README.
- Kelompok meninjau materi dan referensi sebelum merekam video.

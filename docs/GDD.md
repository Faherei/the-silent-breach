# GDD — Game Design Document
## The Silent Breach

## 1. High concept
Interactive narrative tentang staf IT universitas yang menemukan kelemahan keamanan yang berpotensi mengekspos informasi mahasiswa. Pemain membuat keputusan etis di tengah tekanan atasan dan melihat konsekuensinya.

## 2. Genre dan platform
- Genre: narrative decision simulation / serious game.
- Platform: browser desktop, responsive.
- Pemain: single-player.
- Bahasa: Indonesia dengan istilah keamanan yang umum digunakan.
- Estimasi playthrough: 5–7 menit.

## 3. Peran dan karakter
- **Pemain:** staf IT universitas.
- **Supervisor:** atasan yang meminta temuan dirahasiakan.
- **Security Lead:** kontak resmi untuk eskalasi.
- **Data Protection / Legal Representative:** fungsi organisasi yang membantu penanganan data dan kewajiban yang relevan.
- **Affected Students:** pihak yang mungkin terdampak.

Nama institusi dan karakter harus fiktif.

## 4. Chapter dan decision design

### Chapter 1 — The Discovery
**Situasi:** Saat menjalankan pekerjaan rutin, pemain melihat indikasi bahwa halaman internal dapat menampilkan informasi mahasiswa yang tidak semestinya terlihat. Belum diketahui apakah data benar-benar diakses pihak lain.

**Pilihan:**
A. Menghentikan eksplorasi, mencatat temuan minimum yang diperlukan, menjaga bukti secara aman, lalu melapor melalui kanal resmi. **+100**
B. Mencoba membuka lebih banyak record untuk memastikan skala masalah tanpa otorisasi tambahan. **+20**
C. Mengirim screenshot berisi data mahasiswa ke grup chat informal agar rekan dapat memeriksa. **+0**

**Feedback A:** Membatasi paparan, menjaga bukti, dan menggunakan kanal resmi adalah respons awal yang bertanggung jawab. Jangan mengakses atau menyalin data lebih banyak dari yang diperlukan.

### Chapter 2 — The Pressure
**Situasi:** Supervisor meminta pemain tidak membuat laporan agar reputasi universitas tidak terganggu.

**Pilihan:**
A. Mengikuti perintah dan menghapus catatan temuan. **+0**
B. Menolak menyembunyikan temuan secara profesional dan mengeskalasi melalui prosedur resmi, dengan dokumentasi faktual. **+100**
C. Mengunggah temuan ke media sosial untuk memaksa universitas bertindak. **+20**

**Feedback B:** Pelaporan melalui jalur yang berwenang menjaga akuntabilitas dan memberi organisasi kesempatan menangani risiko. Hindari pengungkapan publik atau penyebaran detail teknis/data yang belum disetujui.

### Chapter 3 — The Investigation
**Situasi:** Tim keamanan meminta bantuan untuk memvalidasi masalah. Pemain perlu menentukan batas tindakannya.

**Pilihan:**
A. Melakukan pengujian hanya setelah menerima otorisasi tertulis, ruang lingkup, metode, dan batas waktu yang jelas. **+100**
B. Menguji semua endpoint karena tujuannya membantu organisasi. **+0**
C. Meminta rekan mencoba dari akun pribadi tanpa persetujuan formal. **+20**

**Feedback A:** Tujuan baik tidak menggantikan otorisasi. Pengujian harus berada dalam ruang lingkup yang disetujui dan dihentikan jika ditemukan paparan data yang tidak diperlukan.

### Chapter 4 — The Final Decision
**Situasi:** Ada indikasi informasi mahasiswa mungkin terdampak. Tim harus menjaga bukti, membatasi akses, dan berkoordinasi dengan fungsi yang berwenang.

**Pilihan:**
A. Mengamankan bukti minimum, membatasi akses sesuai kewenangan, dan berkoordinasi dengan tim incident response serta fungsi privasi/legal untuk menilai dampak dan komunikasi. **+100**
B. Mengirim daftar mahasiswa yang mungkin terdampak ke seluruh staf agar semua waspada. **+0**
C. Menunda tindakan sampai isu tidak lagi menjadi perhatian. **+10**

**Feedback A:** Perlindungan individu memerlukan pembatasan akses, penanganan bukti yang aman, dan koordinasi dengan pihak berwenang. Keputusan pemberitahuan harus mengikuti prosedur organisasi dan ketentuan hukum yang telah diverifikasi.

## 5. Skor dan badge
- Maksimum 400 poin.
- 320–400: Ethical Guardian.
- 220–319: Responsible Responder.
- 0–219: Needs Further Training.

## 6. Ending
**Good Ending — Responsible Disclosure:** organisasi menerima laporan, investigasi dilakukan secara terotorisasi, akses berisiko dibatasi, dan penilaian dampak dilakukan.

**Mixed Ending — Lessons Learned:** masalah ditangani tetapi beberapa keputusan memperlambat respons atau meningkatkan paparan.

**Poor Ending — Silence Has a Cost:** temuan disembunyikan atau data tersebar lebih luas, sehingga risiko terhadap individu dan organisasi meningkat.

Ending adalah simulasi edukatif, bukan prediksi hasil nyata.

## 7. Feedback principles
- Jangan hanya menampilkan “Benar” atau “Salah”.
- Jelaskan prinsip yang relevan.
- Jelaskan risiko dari pilihan.
- Tawarkan tindakan yang lebih bertanggung jawab.
- Gunakan bahasa profesional, tidak mempermalukan pemain.

## 8. Learning outcomes
Setelah bermain, peserta diharapkan mampu:
1. Mengenali indikasi paparan informasi.
2. Melaporkan temuan melalui jalur resmi.
3. Membedakan pengujian terotorisasi dan akses tanpa izin.
4. Membatasi pengumpulan dan penyebaran data.
5. Memahami perlunya koordinasi incident response, privasi, dan fungsi legal.

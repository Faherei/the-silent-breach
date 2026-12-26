# SRS — Software Requirements Specification
## The Silent Breach

**Versi:** 0.1 — Draft baseline

## 1. Deskripsi sistem
Aplikasi game edukasi single-player berbasis browser. Sistem menyajikan cerita dan pilihan, menghitung skor, memperbarui progress, memilih ending, dan menampilkan ringkasan pembelajaran.

## 2. Rekomendasi arsitektur
Untuk proyek akademik yang perlu mudah dijalankan, gunakan frontend statis:
- HTML untuk struktur.
- CSS untuk layout, tema, responsivitas, dan animasi ringan.
- JavaScript modular untuk state dan logika game.
- `localStorage` untuk menyimpan progres lokal jika fitur save diterapkan.

Jika repository yang diberikan kelompok telah menggunakan framework, pertahankan stack tersebut kecuali ada alasan teknis kuat untuk berubah.

## 3. Modul logis
1. `GameShell`: layout utama, header, navigasi.
2. `ScreenRouter`: perpindahan menu, intro, chapter, feedback, ending.
3. `StoryEngine`: memuat narasi dan pilihan dari data.
4. `DecisionEngine`: memproses pilihan, skor, dan consequence flags.
5. `ProgressManager`: chapter completed/current.
6. `EndingEvaluator`: menentukan ending dari flag dan skor.
7. `SummaryRenderer`: menyajikan learning summary.
8. `Persistence`: simpan/muat/reset sesi lokal.

## 4. Kebutuhan fungsional
| ID | Kebutuhan sistem |
|---|---|
| SRS-F-01 | Sistem menampilkan menu utama. |
| SRS-F-02 | Sistem menampilkan intro dan instruksi. |
| SRS-F-03 | Sistem menampilkan chapter secara berurutan. |
| SRS-F-04 | Sistem menampilkan situasi dan pilihan keputusan. |
| SRS-F-05 | Sistem menerima satu pilihan untuk setiap challenge. |
| SRS-F-06 | Sistem menampilkan feedback pilihan. |
| SRS-F-07 | Sistem menghitung skor dan memperbarui progress. |
| SRS-F-08 | Sistem menyimpan consequence flags. |
| SRS-F-09 | Sistem menentukan ending berdasarkan skor dan flags. |
| SRS-F-10 | Sistem menampilkan badge dan learning summary. |
| SRS-F-11 | Sistem dapat melakukan restart penuh. |
| SRS-F-12 | Sistem tidak mengirim data permainan ke server eksternal. |

## 5. Kebutuhan non-fungsional
- **Usability:** instruksi singkat, pilihan jelas, feedback mudah dipahami.
- **Performance:** transisi layar terasa cepat pada laptop standar.
- **Compatibility:** browser desktop modern; layout tetap usable pada tablet/mobile.
- **Accessibility:** kontras teks memadai, tombol dapat dioperasikan keyboard, state tidak hanya dibedakan dengan warna.
- **Reliability:** semua pilihan dan cabang dapat diselesaikan; restart menghapus state lama.
- **Privacy:** tidak meminta nama, email, NIM, atau data pribadi pemain.
- **Maintainability:** cerita, pilihan, skor, dan feedback dipisahkan dari komponen UI.

## 6. Model data yang disarankan
```js
const gameState = {
  currentScreen: "menu",
  currentChapter: 0,
  score: 0,
  completedChapters: [],
  decisions: {},
  flags: {
    reportedThroughOfficialChannel: false,
    stayedWithinAuthorization: false,
    protectedEvidence: false,
    protectedAffectedPeople: false,
    concealedIncident: false
  }
};
```

Struktur konten challenge:
```js
{
  id: "C1",
  title: "The Discovery",
  situation: "Narasi situasi...",
  choices: [
    {
      id: "A",
      label: "Pilihan pemain",
      points: 100,
      feedbackTitle: "Tindakan bertanggung jawab",
      feedback: "Alasan dan konsekuensi...",
      flags: { protectedEvidence: true }
    }
  ],
  learningPoint: "Prinsip yang dipelajari."
}
```

## 7. Logika ending
- **Good Ending:** skor tinggi dan pemain melaporkan secara bertanggung jawab, tetap dalam batas otorisasi, menjaga bukti, serta melindungi individu terdampak.
- **Mixed Ending:** beberapa keputusan tepat, tetapi terdapat satu atau lebih kelalaian yang dapat diperbaiki.
- **Poor Ending:** pemain menyembunyikan insiden, melakukan akses tanpa izin, menyebarkan data, atau mengabaikan perlindungan individu.

Gunakan kombinasi skor dan consequence flags, bukan skor saja.

## 8. Penanganan error
- Jika data challenge tidak ditemukan, tampilkan pesan fallback dan tombol kembali ke menu.
- Cegah pilihan ganda pada challenge yang sama setelah feedback diberikan.
- Jika localStorage tidak tersedia, game tetap dapat dimainkan tanpa penyimpanan permanen.
- Tombol restart harus meminta konfirmasi sebelum menghapus progress.

## 9. Keamanan dan privasi
Game tidak boleh mengumpulkan informasi identitas pemain, tidak boleh mengakses sistem universitas, dan tidak boleh memuat data mahasiswa sungguhan. Seluruh nama, institusi, dan contoh record harus fiktif.

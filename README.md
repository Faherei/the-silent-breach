# The Silent Breach — Project Documentation Pack

Paket dokumentasi untuk ISM Gamification Project Group 7.

Isi:
- `docs/BRD.md` — Business Requirements Document
- `docs/PRD.md` — Product Requirements Document
- `docs/SRS.md` — Software Requirements Specification
- `docs/GDD.md` — Game Design Document
- `docs/UX_UI_SPEC.md` — UX/UI specification
- `docs/FLOWCHART.md` — Mermaid game flow and state diagram
- `docs/CONTENT_AND_REFERENCES.md` — learning content and references to verify
- `docs/TEST_PLAN.md` — test plan and Definition of Done
- `README_AGENT.md` — handoff instructions for coding agent
- `assets/game-concept-mockup.png` — concept visual mockup

Semua dokumen adalah baseline versi 0.1. Asumsi produk ditandai sebagai keputusan desain awal dan perlu divalidasi kelompok. Materi hukum harus diverifikasi dengan sumber resmi sebelum final.

## Menjalankan game

Aplikasi adalah game statis berbasis browser tanpa backend atau proses build. Dari root repository, jalankan server lokal:

```powershell
python -m http.server 8080 --directory src
```

Buka `http://localhost:8080/`. Hentikan server dengan `Ctrl+C`.

## Catatan implementasi

- Game menggunakan HTML/CSS/JavaScript ES Modules dan Web Audio API; tidak membutuhkan dependency pihak ketiga.
- Progres sesi disimpan lokal di browser melalui `localStorage`; tidak ada akun, backend, atau data pemain yang dikirim ke server.
- Nama institusi/record dalam skenario harus tetap fiktif. Game bukan alat scanning keamanan dan bukan nasihat hukum.
- Nilai pilihan saat ini berada di `src/js/data/storyData.js`. Periksa GDD sebelum mengubah skor; versi GDD yang tersedia menyebut Chapter 1 opsi B +20, sementara data aplikasi saat ini memiliki nilai berbeda. Perbedaan ini dicatat untuk review kelompok dan tidak diubah dalam stabilisasi ini.
- Favicon adalah aset SVG lokal `src/favicon.svg`; aplikasi tidak memuat `content.js` atau handler `unload`. Warning Permissions Policy `unload` yang muncul dengan label `content.js` belum dapat diatribusikan ke aplikasi atau extension tanpa pemeriksaan browser bersih.
- Browser-specific visual, audio, dan Console checks perlu dilakukan manual jika tidak tersedia browser automation.

## Struktur source

- `src/index.html` — screen dan kontrol game.
- `src/css/style.css` — theme, layout, interaction states, responsive dan reduced motion.
- `src/js/main.js` — screen rendering dan gameplay UI integration.
- `src/js/ui/screenRouter.js` — navigasi screen menu.
- `src/js/data/storyData.js` — chapter, keputusan, feedback dan ending copy.
- `src/js/engine/gameState.js` — skor, flags, badge, ending, serta local persistence.
- `src/js/engine/audioEngine.js` — SFX Web Audio dengan kontrol mute/volume.

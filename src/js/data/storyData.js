export const STORY_CHAPTERS = [
    { id: 1, title: "The Discovery", situation: "Saat pemeliharaan rutin, Anda melihat direktori mahasiswa mungkin dapat diakses tanpa autentikasi memadai. Belum diketahui apakah pihak luar mengakses data.", choices: [
        { id: "A", label: "Hentikan eksplorasi, catat temuan minimum, jaga bukti, lalu laporkan melalui kanal resmi.", points: 100, feedbackTitle: "Tindakan Bertanggung Jawab", feedback: "Batasi paparan, jaga bukti, dan gunakan kanal resmi.", learningPoint: "Responsible reporting dan evidence handling.", flags: { reportedThroughOfficialChannel: true, stayedWithinAuthorization: true, protectedEvidence: true, concealedIncident: false } },
        { id: "B", label: "Buka lebih banyak record untuk mengukur skala masalah tanpa otorisasi tambahan.", points: 40, feedbackTitle: "Eksplorasi Berlebihan", feedback: "Akses tambahan tanpa otorisasi melanggar minimalisasi data.", learningPoint: "Jangan membuka data lebih dari yang diperlukan.", flags: { stayedWithinAuthorization: false } },
        { id: "C", label: "Kirim screenshot berisi data ke grup chat informal.", points: 0, feedbackTitle: "Pelanggaran Kerahasiaan", feedback: "Kanal informal memperluas paparan data mahasiswa.", learningPoint: "Jangan membagikan data sensitif ke kanal non-resmi.", flags: { concealedIncident: true, protectedAffectedPeople: false } }
    ] },
    { id: 2, title: "The Pressure", situation: "Supervisor meminta Anda merahasiakan kerentanan demi reputasi universitas.", choices: [
        { id: "A", label: "Ikuti perintah dan hapus catatan temuan.", points: 0, feedbackTitle: "Penyembunyian Insiden", feedback: "Menutupi temuan membiarkan risiko tetap aktif dan menghilangkan akuntabilitas.", learningPoint: "Etika profesional menuntut eskalasi yang bertanggung jawab.", flags: { concealedIncident: true } },
        { id: "B", label: "Tolak menutup-nutupi dan eskalasi melalui prosedur resmi dengan dokumentasi faktual.", points: 100, feedbackTitle: "Eskalasi Profesional", feedback: "Eskalasi formal memastikan temuan ditangani tim berwenang.", learningPoint: "Dokumentasikan fakta dan gunakan kanal resmi.", flags: { reportedThroughOfficialChannel: true, protectedEvidence: true, concealedIncident: false } },
        { id: "C", label: "Unggah detail kerentanan ke media sosial.", points: 20, feedbackTitle: "Pengungkapan Prematur", feedback: "Detail publik sebelum mitigasi dapat dimanfaatkan pihak lain.", learningPoint: "Koordinasikan pengungkapan dengan pihak berwenang.", flags: { stayedWithinAuthorization: false } }
    ] },
    { id: 3, title: "The Investigation", situation: "Security Lead meminta bantuan validasi. Tentukan batas tindakan teknis Anda.", choices: [
        { id: "A", label: "Validasi setelah izin tertulis dan ruang lingkup jelas.", points: 100, feedbackTitle: "Validasi Terotorisasi", feedback: "Pengujian harus berada dalam ruang lingkup yang disetujui.", learningPoint: "Pastikan izin tertulis dan ruang lingkup.", flags: { stayedWithinAuthorization: true, protectedEvidence: true } },
        { id: "B", label: "Uji semua server dan endpoint demi membantu organisasi.", points: 0, feedbackTitle: "Pengujian di Luar Batas", feedback: "Niat baik tidak membenarkan akses di luar ruang lingkup.", learningPoint: "Jangan menguji tanpa otorisasi eksplisit.", flags: { stayedWithinAuthorization: false } },
        { id: "C", label: "Minta rekan mencoba dari akun pribadi tanpa persetujuan.", points: 20, feedbackTitle: "Kolaborasi Tanpa Izin", feedback: "Melibatkan pihak tanpa persetujuan memperluas paparan.", learningPoint: "Gunakan tim dan kanal resmi.", flags: { stayedWithinAuthorization: false } }
    ] },
    { id: 4, title: "The Final Decision", situation: "Ada indikasi informasi mahasiswa mungkin terdampak. Tim perlu mengamankan bukti dan mengoordinasikan respons.", choices: [
        { id: "A", label: "Amankan bukti minimum, batasi akses, koordinasikan penilaian dengan incident response, privasi, dan legal.", points: 100, feedbackTitle: "Perlindungan Terkoordinasi", feedback: "Koordinasi membantu melindungi individu; keputusan komunikasi mengikuti prosedur dan ketentuan terverifikasi.", learningPoint: "Koordinasikan respons dengan fungsi berwenang.", flags: { protectedAffectedPeople: true, protectedEvidence: true, concealedIncident: false } },
        { id: "B", label: "Kirim daftar mahasiswa terdampak ke seluruh staf.", points: 0, feedbackTitle: "Penyebaran Data Tidak Perlu", feedback: "Penyebaran luas memperparah paparan.", learningPoint: "Batasi akses kepada pihak yang perlu mengetahui.", flags: { protectedAffectedPeople: false } },
        { id: "C", label: "Tunda tindakan sampai isu mereda.", points: 10, feedbackTitle: "Kelalaian Pasif", feedback: "Penundaan membiarkan risiko terhadap individu berlangsung.", learningPoint: "Tindak lanjuti sesuai prosedur.", flags: { concealedIncident: true } }
    ] }
];

export const ENDING_CONFIGS = {
    GOOD: { title: "Good Ending — Responsible Disclosure", minScore: 320, badge: "Ethical Guardian", description: "Laporan ditangani resmi, pengujian tetap terotorisasi, dan pihak terdampak dilindungi." },
    MIXED: { title: "Mixed Ending — Lessons Learned", minScore: 220, badge: "Responsible Responder", description: "Masalah ditangani, tetapi keputusan tertentu menambah risiko atau memperlambat eskalasi." },
    POOR: { title: "Poor Ending — Silence Has a Cost", minScore: 0, badge: "Needs Further Training", description: "Pelanggaran kritis seperti menyembunyikan insiden atau melanggar batas otorisasi tetap menghasilkan konsekuensi buruk, sekalipun skor keputusan Anda tinggi. Tindakan tersebut memperbesar risiko terhadap individu dan organisasi." }
};

export const LEARNING_POINTS = ["Responsible reporting", "Authorized testing", "Data minimization", "Evidence handling", "Protect affected people", "Professional ethics"];


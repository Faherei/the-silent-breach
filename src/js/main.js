import { showScreen, bindNavigation } from "./ui/screenRouter.js";
import { gameState, loadState, resetState, clearSavedState, saveState, applyDecision, evaluateEnding, badgeForScore } from "./engine/gameState.js";
import { STORY_CHAPTERS, ENDING_CONFIGS } from "./data/storyData.js";
import { audioEngine } from "./engine/audioEngine.js";

function updateHeader() {
    const active = !["menu", "how-to-play", "learning-goals", "credits"].includes(gameState.currentScreen);
    ["status-score-container", "status-chapter-container", "btn-restart-top"].forEach(id => document.getElementById(id)?.classList.toggle("hidden", !active));
    document.getElementById("audio-toggle")?.setAttribute("aria-label", audioEngine.muted ? "Aktifkan efek suara" : "Matikan efek suara");
    if (active) {
        document.getElementById("header-score").textContent = gameState.score;
        const chapterScore = document.getElementById("chapter-score");
        if (chapterScore) chapterScore.textContent = gameState.score;
        const chapterCount = document.getElementById("chapter-count");
        if (chapterCount) chapterCount.textContent = `${Math.min(gameState.currentChapter + 1, 4)} dari 4`;
        document.getElementById("header-chapter").textContent = `${Math.min(gameState.currentChapter + 1, 4)}/4`;
    }
}
function renderChapter(index) {
    if (index >= STORY_CHAPTERS.length) return renderEnding();
    const chapter = STORY_CHAPTERS[index];
    gameState.currentChapter = index; gameState.currentScreen = "chapter";
    saveState(); updateHeader(); showScreen("chapter");
    document.getElementById("chap-number-badge").textContent = `CHAPTER ${chapter.id}`;
    document.getElementById("chap-title-header").textContent = chapter.title;
    document.getElementById("chap-progress-text").textContent = `${index + 1}/4`;
    const progressBar = document.getElementById("chap-progress-bar");
    progressBar.style.width = `${(index + 1) * 25}%`;
    progressBar.parentElement.setAttribute("aria-valuenow", String(index + 1));
    document.querySelectorAll(".chapter-steps [data-step]").forEach(step => {
        const stepNumber = Number(step.dataset.step);
        step.classList.toggle("is-complete", stepNumber < index + 1);
        step.classList.toggle("is-active", stepNumber === index + 1);
        if (stepNumber === index + 1) step.setAttribute("aria-current", "step"); else step.removeAttribute("aria-current");
    });
    document.getElementById("chap-situation-title").textContent = chapter.title;
    document.getElementById("chap-situation-desc").textContent = chapter.situation;
    const scene = document.getElementById("chapter-scene");
    const supervisorFigure = document.getElementById("scene-supervisor");
    scene.dataset.chapter = String(chapter.id);
    supervisorFigure.classList.toggle("hidden", chapter.id !== 2);
    document.getElementById("scene-kicker").textContent = chapter.id === 2 ? "PERCAKAPAN · RUANG KERJA IT" : "SITUASI · LINGKUNGAN KAMPUS";
    const contexts = [
        ["INCIDENT SIGNAL", "Vulnerability alert · Access review required", "!"],
        ["SUPERVISOR DIRECTIVE", "Reputational pressure · Escalation decision pending", "!"],
        ["INVESTIGATION STATUS", "Authorization boundary · Scope confirmation required", "S"],
        ["RESPONSE PRIORITY", "Affected people · Privacy coordination required", "P"]
    ];
    const [label, detail, icon] = contexts[index];
    document.getElementById("chapter-context-label").textContent = label;
    document.getElementById("chapter-context-detail").textContent = detail;
    document.getElementById("chapter-context-icon").textContent = icon;
    document.getElementById("chapter-context").dataset.chapter = String(chapter.id);

    // Each chapter uses a full-bleed environment plate with separate character layers.
    const illustration = document.getElementById("scene-illustration");
    const illustrationImage = document.getElementById("scene-illustration-image");
    const sceneArt = {
        1: { src: "./assets/scenes/chapter-1-background.png", alt: "Latar ruang operasi IT kampus dengan indikator akses direktori yang memerlukan pemeriksaan.", kicker: "THE DISCOVERY · DETEKSI AWAL", protagonistSrc: "./assets/characters/protagonist-neutral.png", protagonistAlt: "Staf IT mengamati temuan keamanan dengan saksama." },
        2: { src: "./assets/scenes/chapter-2-background.png", alt: "Ruang supervisor kampus dengan meja rapat dan cahaya monitor malam hari.", kicker: "THE PRESSURE · PERMINTAAN SUPERVISOR", protagonistSrc: "./assets/characters/protagonist-concerned.png", protagonistAlt: "Staf IT tampak cemas saat mendengar permintaan supervisor.", supervisorSrc: "./assets/characters/supervisor-speaking.png", supervisorAlt: "Supervisor berbicara sambil mengulurkan tangan secara persuasif." },
        3: { src: "./assets/scenes/chapter-3-background.png", alt: "Ruang validasi keamanan kampus dengan server dan diagram jaringan abstrak.", kicker: "VALIDASI TEROTORISASI · RUANG OPERASI IT", protagonistSrc: "./assets/characters/protagonist-concerned.png", protagonistAlt: "Staf IT memeriksa batas otorisasi dengan cermat." },
        4: { src: "./assets/scenes/chapter-4-background.png", alt: "Ruang koordinasi respons insiden dengan dashboard keamanan abstrak.", kicker: "RESPONS INSIDEN · PERLINDUNGAN MAHASISWA", protagonistSrc: "./assets/characters/protagonist-determined.png", protagonistAlt: "Staf IT siap mengoordinasikan respons perlindungan mahasiswa." }
    };
    const art = sceneArt[chapter.id];
    const protagonistFigure = document.getElementById("scene-protagonist");
    const protagonistImage = document.getElementById("scene-protagonist-image");
    const supervisorImage = document.getElementById("scene-supervisor-image");
    scene.dataset.sceneMode = art ? "illustrated" : "character";
    illustration.classList.toggle("hidden", !art);
    protagonistFigure.classList.toggle("hidden", !art);
    supervisorFigure.classList.toggle("hidden", !art?.supervisorSrc);
    if (art) {
        illustrationImage.src = art.src;
        illustrationImage.alt = art.alt;
        protagonistImage.src = art.protagonistSrc;
        protagonistImage.alt = art.protagonistAlt;
        if (art.supervisorSrc) {
            supervisorImage.src = art.supervisorSrc;
            supervisorImage.alt = art.supervisorAlt;
        }
        document.getElementById("scene-kicker").textContent = art.kicker;
    } else {
        illustrationImage.removeAttribute("src");
        document.getElementById("scene-kicker").textContent = chapter.id === 2 ? "PERCAKAPAN · RUANG KERJA IT" : "SITUASI · LINGKUNGAN KAMPUS";
    }    const container = document.getElementById("chap-choices-container"); container.replaceChildren();
    chapter.choices.forEach(choice => {
        const button = document.createElement("button"); button.className = "choice-card";
        button.dataset.choiceId = choice.id;
        button.setAttribute("aria-label", `Pilihan ${choice.id}: ${choice.label}`);
        button.textContent = `${choice.id}. ${choice.label}`;
        button.addEventListener("click", () => {
            if (button.disabled || gameState.decisions[chapter.id]) return;
            button.classList.add("is-selected");
            button.setAttribute("aria-pressed", "true");
            container.querySelectorAll(".choice-card").forEach(option => {
                option.disabled = true;
                option.classList.add("is-locked");
                if (option !== button) option.setAttribute("aria-pressed", "false");
            });
            audioEngine.init();
            if (applyDecision(chapter, choice)) {
                if (choice.points >= 100) audioEngine.playSuccess(); else audioEngine.playAlert();
                saveState(); renderFeedback(choice);
            }
        });
        container.appendChild(button);
    });
}
function renderFeedback(choice) {
    gameState.currentScreen = "feedback"; showScreen("feedback"); updateHeader();
    const chapterNumber = gameState.currentChapter + 1;
    const feedbackArt = {
        1: ["./assets/scenes/chapter-1-background.png", "./assets/characters/protagonist-neutral.png", "Staf IT menilai temuan akses di ruang operasi kampus."],
        2: ["./assets/scenes/chapter-2-background.png", "./assets/characters/protagonist-concerned.png", "Staf IT menghadapi tekanan supervisor di ruang kerja."],
        3: ["./assets/scenes/chapter-3-background.png", "./assets/characters/protagonist-concerned.png", "Staf IT memeriksa batas otorisasi di ruang validasi."],
        4: ["./assets/scenes/chapter-4-background.png", "./assets/characters/protagonist-determined.png", "Staf IT mengoordinasikan perlindungan mahasiswa."]
    }[chapterNumber];
    document.getElementById("screen-feedback").dataset.scene = String(chapterNumber);
    document.getElementById("feedback-background").src = feedbackArt[0];
    document.getElementById("feedback-character").src = feedbackArt[1];
    document.getElementById("feedback-character").alt = feedbackArt[2];
    document.getElementById("feedback-status-title").textContent = choice.feedbackTitle;
    const assessment = choice.points >= 100 ? "Tindakan bertanggung jawab" : choice.points >= 40 ? "Ada risiko yang perlu diperbaiki" : "Tindakan berisiko kritis";
    const assessmentElement = document.getElementById("feedback-assessment");
    assessmentElement.textContent = assessment;
    assessmentElement.dataset.level = choice.points >= 100 ? "positive" : choice.points >= 40 ? "warning" : "critical";
    document.getElementById("feedback-earned-points").textContent = choice.points;
    document.getElementById("feedback-user-choice").textContent = `“${choice.label}”`;
    document.getElementById("feedback-detail-desc").textContent = choice.feedback;
    document.getElementById("feedback-learning-point").textContent = choice.learningPoint;
    document.getElementById("btn-next-text").textContent = gameState.currentChapter === 3 ? "Lihat Evaluasi Akhir →" : "Lanjut ke Chapter Berikutnya →";
}
function renderEnding() {
    gameState.currentScreen = "ending"; showScreen("ending"); updateHeader();
    const endingType = evaluateEnding();
    const ending = ENDING_CONFIGS[endingType];
    // Keep the three documented outcomes while giving the final screen four art treatments.
    const endingScene = endingType === "GOOD" ? "coordinated" : endingType === "MIXED" ? "remediation" : gameState.flags.concealedIncident ? "concealment" : "exposure";
    const endingArt = {
        coordinated: ["./assets/scenes/chapter-4-background.png", "./assets/characters/protagonist-determined.png", "Respons insiden terkoordinasi di ruang operasi."],
        remediation: ["./assets/scenes/chapter-3-background.png", "./assets/characters/protagonist-concerned.png", "Evaluasi dan perbaikan berlangsung di ruang validasi."],
        concealment: ["./assets/scenes/chapter-2-background.png", "./assets/characters/supervisor-speaking.png", "Tekanan untuk menyembunyikan insiden di ruang supervisor."],
        exposure: ["./assets/scenes/chapter-1-background.png", "./assets/characters/protagonist-concerned.png", "Temuan keamanan dan risiko paparan data di ruang operasi."]
    }[endingScene];
    const endingScreen = document.getElementById("screen-ending");
    endingScreen.dataset.endingScene = endingScene;
    document.getElementById("ending-background").src = endingArt[0];
    document.getElementById("ending-character").src = endingArt[1];
    document.getElementById("ending-character").alt = endingArt[2];
    document.getElementById("ending-title").textContent = ending.title;
    document.getElementById("ending-score").textContent = gameState.score;
    document.getElementById("ending-badge").textContent = badgeForScore(gameState.score);
    document.getElementById("ending-desc").textContent = ending.description; saveState();
    renderSummaryContent();
}
function renderSummaryContent() {
    const endingType = evaluateEnding();
    const result = ENDING_CONFIGS[endingType];
    document.getElementById("summary-result").textContent = result.description;
    document.getElementById("summary-score").textContent = gameState.score;
    document.getElementById("summary-badge").textContent = badgeForScore(gameState.score);
    document.getElementById("summary-ending-title").textContent = result.title;
    const scoreFill = document.getElementById("summary-score-fill");
    scoreFill.style.width = `${Math.min(100, (gameState.score / 400) * 100)}%`;
    scoreFill.parentElement.setAttribute("aria-valuenow", String(gameState.score));
    const list = document.getElementById("summary-decisions"); list.replaceChildren();
    STORY_CHAPTERS.forEach(chapter => {
        const choice = chapter.choices.find(item => item.id === gameState.decisions[chapter.id]);
        const item = document.createElement("li");
        item.className = `summary-decision-card${choice?.points >= 100 ? " is-responsible" : choice ? " is-risky" : " is-pending"}`;
        const step = document.createElement("span"); step.className = "summary-decision-step"; step.textContent = `CH ${String(chapter.id).padStart(2, "0")}`;
        const copy = document.createElement("div"); copy.className = "summary-decision-copy";
        const title = document.createElement("strong"); title.textContent = chapter.title;
        const detail = document.createElement("p"); detail.textContent = choice ? choice.label : "Belum dijawab";
        const points = document.createElement("span"); points.className = "summary-decision-points"; points.textContent = choice ? `+${choice.points}` : "—";
        copy.append(title, detail); item.append(step, copy, points); list.appendChild(item);
    });
}
function renderSummary() {
    gameState.currentScreen = "summary"; showScreen("summary"); updateHeader();
    renderSummaryContent(); saveState();
}
document.addEventListener("DOMContentLoaded", () => {
    loadState(); bindNavigation();
    document.getElementById("btn-start")?.addEventListener("click", () => { audioEngine.init(); audioEngine.playClick(); gameState.currentScreen = "intro"; showScreen("intro"); updateHeader(); });
    const audioToggle = document.getElementById("audio-toggle");
    audioToggle?.addEventListener("click", event => {
        audioEngine.init();
        const muted = audioEngine.toggleMute();
        event.currentTarget.textContent = muted ? "Suara: Mati" : "Suara: Aktif";
        event.currentTarget.setAttribute("aria-pressed", String(!muted));
        event.currentTarget.setAttribute("aria-label", muted ? "Aktifkan efek suara" : "Matikan efek suara");
        if (!muted) audioEngine.playClick();
    });
    const audioVolume = document.getElementById("audio-volume");
    audioVolume?.addEventListener("input", event => audioEngine.setVolume(Number(event.currentTarget.value)));
    document.getElementById("btn-start-chapter-1")?.addEventListener("click", () => renderChapter(0));
    document.getElementById("btn-next-chapter")?.addEventListener("click", () => renderChapter(gameState.currentChapter + 1));
    document.getElementById("btn-view-summary")?.addEventListener("click", renderSummary);
    document.getElementById("btn-play-again")?.addEventListener("click", () => { resetState(); clearSavedState(); showScreen("menu"); updateHeader(); });
    document.getElementById("btn-restart-top")?.addEventListener("click", () => { if (confirm("Mulai ulang simulasi dari awal?")) { resetState(); clearSavedState(); showScreen("menu"); updateHeader(); } });
    if (gameState.currentScreen === "chapter") renderChapter(gameState.currentChapter);
    else if (gameState.currentScreen === "ending") renderEnding();
    else if (gameState.currentScreen === "summary") { showScreen("summary"); updateHeader(); renderSummaryContent(); }
    else if (gameState.currentScreen === "intro") { showScreen("intro"); updateHeader(); }
    else { showScreen(gameState.currentScreen || "menu"); updateHeader(); }
});



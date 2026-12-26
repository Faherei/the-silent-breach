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
    const container = document.getElementById("chap-choices-container"); container.replaceChildren();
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
    const ending = ENDING_CONFIGS[evaluateEnding()];
    document.getElementById("ending-title").textContent = ending.title;
    document.getElementById("ending-score").textContent = gameState.score;
    document.getElementById("ending-badge").textContent = badgeForScore(gameState.score);
    document.getElementById("ending-desc").textContent = ending.description; saveState();
    renderSummaryContent();
}
function renderSummaryContent() {
    const result = ENDING_CONFIGS[evaluateEnding()];
    document.getElementById("summary-result").textContent = result.description;
    document.getElementById("summary-score").textContent = gameState.score;
    document.getElementById("summary-badge").textContent = badgeForScore(gameState.score);
    const list = document.getElementById("summary-decisions"); list.replaceChildren();
    STORY_CHAPTERS.forEach(chapter => {
        const choice = chapter.choices.find(item => item.id === gameState.decisions[chapter.id]);
        const item = document.createElement("li"); item.textContent = `${chapter.title}: ${choice ? choice.label : "Belum dijawab"}`; list.appendChild(item);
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



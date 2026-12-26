const SCREENS = ["menu", "how-to-play", "learning-goals", "credits", "intro", "chapter", "feedback", "ending", "summary"];
const MODE_LABELS = {
    menu: "MISSION HUB", "how-to-play": "FIELD GUIDE", "learning-goals": "TRAINING OBJECTIVES",
    credits: "PROJECT FILE", intro: "MISSION BRIEF", chapter: "LIVE OPERATION",
    feedback: "DECISION REVIEW", ending: "MISSION DEBRIEF", summary: "AFTER ACTION REPORT"
};
export function showScreen(name) {
    if (!SCREENS.includes(name)) return false;
    document.body.dataset.screen = name;
    document.body.classList.toggle("cinematic-screen", ["menu", "how-to-play", "learning-goals", "credits", "intro", "chapter", "feedback", "ending", "summary"].includes(name));
    const modeLabel = document.getElementById("header-mode-text");
    if (modeLabel) modeLabel.textContent = MODE_LABELS[name] ?? "MISSION HUB";
    for (const screen of SCREENS) document.getElementById(`screen-${screen}`)?.classList.toggle("hidden", screen !== name);
    return true;
}
export function bindNavigation() {
    const routes = {
        "btn-how-to-play": "how-to-play", "btn-learning-goals": "learning-goals", "btn-credits": "credits",
        "btn-back-from-how": "menu", "btn-back-from-goals": "menu", "btn-back-from-credits": "menu",
        "nav-brand": "menu"
    };
    Object.entries(routes).forEach(([id, screen]) => document.getElementById(id)?.addEventListener("click", () => showScreen(screen)));
}


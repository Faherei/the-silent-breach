const SCREENS = ["menu", "how-to-play", "learning-goals", "credits", "intro", "chapter", "feedback", "ending", "summary"];
export function showScreen(name) {
    if (!SCREENS.includes(name)) return false;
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


export const createInitialState = () => ({
    currentScreen: "menu", currentChapter: 0, score: 0, completedChapters: [], decisions: {},
    flags: { reportedThroughOfficialChannel: false, stayedWithinAuthorization: true, protectedEvidence: false, protectedAffectedPeople: false, concealedIncident: false }
});
export const gameState = createInitialState();
export function resetState() { Object.assign(gameState, createInitialState()); }
export function applyDecision(chapter, choice) {
    if (gameState.decisions[chapter.id] || chapter.id !== gameState.completedChapters.length + 1) return false;
    if (!chapter.choices.some(item => item.id === choice.id)) return false;
    gameState.score = Math.min(400, gameState.score + Math.max(0, Math.min(100, choice.points)));
    gameState.decisions[chapter.id] = choice.id;
    gameState.completedChapters.push(chapter.id);
    for (const [flag, value] of Object.entries(choice.flags ?? {})) {
        if (typeof gameState.flags[flag] === "boolean") gameState.flags[flag] = flag === "stayedWithinAuthorization" || flag === "protectedAffectedPeople" ? gameState.flags[flag] && value : gameState.flags[flag] || value;
    }
    return true;
}
export function evaluateEnding() {
    const { score, flags } = gameState;
    if (flags.concealedIncident || !flags.stayedWithinAuthorization || (score < 220 && !flags.reportedThroughOfficialChannel)) return "POOR";
    if (score >= 320 && flags.reportedThroughOfficialChannel && flags.protectedEvidence) return "GOOD";
    return "MIXED";
}
export const badgeForScore = score => score >= 320 ? "Ethical Guardian" : score >= 220 ? "Responsible Responder" : "Needs Further Training";
const STORAGE_KEY = "silent-breach-game-state";
export function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState)); } catch { /* Game stays playable without persistence. */ } }
export function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && Array.isArray(saved.completedChapters) && typeof saved.score === "number") Object.assign(gameState, saved);
    } catch { /* Ignore unavailable or invalid storage. */ }
    return gameState;
}
export function clearSavedState() { try { localStorage.removeItem(STORAGE_KEY); } catch { /* Persistence is optional. */ } }
export const getProgress = () => Math.min(gameState.completedChapters.length, 4);


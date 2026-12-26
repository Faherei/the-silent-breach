# The Silent Breach

**Your Ethics. Their Privacy. One Critical Decision.**

The Silent Breach is a browser-based cybersecurity ethics simulation developed for the **ISM Gamification Project — Group 7**. Players take the role of a university IT staff member who discovers a possible exposure of student information and faces pressure to keep the finding quiet.

The game explores responsible vulnerability reporting, authorization boundaries, evidence handling, data minimization, and coordinated incident response through four decision chapters.

## Project Information

| Item | Description |
|---|---|
| Project | The Silent Breach |
| Course | Keamanan Sistem Informasi |
| Course collaboration | UPNVJ × UniSZA |
| Project team | ISM Gamification Project — Group 7 |
| Format | Interactive narrative / educational game |
| Platform | Modern web browser |
| Estimated playtime | 5–7 minutes |
| Technology | HTML, CSS, and JavaScript ES modules |

## Learning Objectives

After completing the simulation, players should be able to:

- Report security findings through appropriate official channels.
- Respect written authorization and the agreed testing scope.
- Minimize access to sensitive information and protect evidence.
- Respond to organizational pressure with professional accountability.
- Coordinate incident response to protect affected individuals.

## Game Flow

The game includes a full-scene main menu and story briefing, four decision chapters, feedback after every decision, an ending evaluation, and a visual learning summary. Separate screens explain the controls, learning objectives, and project credits.

1. **The Discovery** — Identify a possible exposure and choose how to report it while limiting access to data.
2. **The Pressure** — Respond to a supervisor who asks that the finding be concealed.
3. **The Investigation** — Decide whether and how to validate the finding within an authorized scope.
4. **The Final Decision** — Coordinate evidence handling and protection for potentially affected students.

## Features

- **Cinematic scene layout** — Full-screen illustrated environments, character art, and floating story panels.
- **Interactive decisions** — Three choices per chapter affect the score and critical decision flags.
- **Decision feedback** — Each choice receives a consequence and a related learning principle.
- **Three ending outcomes** — Good, Mixed, or Poor, determined by score and critical actions.
- **Four ending art treatments** — Distinct visual treatments represent coordinated response, remediation, concealment, and exposure outcomes.
- **Visual learning summary** — Review the final score, badge, four decisions, and key principles.
- **Game HUD** — Chapter progress, score, session restart, mute, and volume controls.
- **Responsive interface** — Layouts for desktop and smaller screens.
- **Local session persistence** — Progress is stored in browser `localStorage`.
- **Fictional scenario** — No real university systems, student records, or security tests are used.

## Project Credits

### Team members

| Name | Student ID |
|---|---|
| Dzaki Azharraya | 2310512139 |
| Fahri Muhaimin | 2310512143 |
| Juan Ersa Mujiono | 2310512149 |
| M Sereno Khalfan B | 2310512169 |

### Course instructors

- Dr. Widya Cholil, M.I.T
- Dr. Norhidayah binti Muhammad

## Technology

The project uses standard browser technologies and does not require a backend or third-party runtime dependencies.

- **HTML5** — Screens and interface structure.
- **CSS3** — Theme, full-scene layouts, responsive styling, and interaction states.
- **JavaScript ES modules** — Game flow, scoring, state, and screen navigation.
- **Web Audio API** — Sound effects and audio controls.
- **LocalStorage API** — Optional local progress persistence.

## Run Locally

### Requirements

- A modern web browser.
- Python 3 for the local HTTP server.

From the repository root, run:

```bash
python -m http.server 8080 --directory src
```

Then open [http://localhost:8080/](http://localhost:8080/) in a browser. Stop the server with `Ctrl+C` in the terminal.

## Project Structure

```text
the-silent-breach/
├── README.md
└── src/
    ├── assets/
    │   ├── characters/
    │   └── scenes/
    ├── css/
    │   └── style.css
    ├── favicon.svg
    ├── index.html
    └── js/
        ├── data/
        │   └── storyData.js
        ├── engine/
        │   ├── audioEngine.js
        │   └── gameState.js
        ├── ui/
        │   └── screenRouter.js
        └── main.js
```

## Source Code Responsibilities

| File | Responsibility |
|---|---|
| `src/index.html` | Game screens and interface elements |
| `src/css/style.css` | Theme, HUD, scene layouts, and responsive styles |
| `src/js/main.js` | Gameplay flow and screen content rendering |
| `src/js/ui/screenRouter.js` | Screen navigation and HUD mode labels |
| `src/js/data/storyData.js` | Chapters, decisions, feedback, and ending descriptions |
| `src/js/engine/gameState.js` | Scoring, decision flags, ending evaluation, and persistence |
| `src/js/engine/audioEngine.js` | Sound effects and audio controls |
| `src/assets/characters/` | Character illustrations and expressions |
| `src/assets/scenes/` | Full-scene environment illustrations |
| `src/favicon.svg` | Game emblem used by the browser and navbar |

## Scoring and Endings

Each chapter contributes points to a maximum score of 400. The ending uses both the accumulated score and critical decision flags, so a high score alone does not guarantee a Good outcome. The three outcomes are:

- **Good** — Responsible disclosure and coordinated handling.
- **Mixed** — The incident is handled, but some choices increase risk or delay response.
- **Poor** — Concealment, unauthorized actions, or other critical decisions leave serious risks.

The four ending visuals are presentation variants within these three outcome types; they do not add a fourth scoring outcome.

## Privacy and Limitations

- The game runs in the browser and does not require an account.
- Progress is stored locally and is not synchronized across devices.
- No player data is intentionally sent to an external server.
- The simulation does not connect to university systems or perform security testing.
- Characters, institutions, and records shown in the scenario are fictional.
- This educational simulation is not a security tool or legal advice. Follow organizational policy and authorized guidance in real incidents.

## License

No open-source license has been specified for this repository. All rights remain with their respective owners unless otherwise stated.

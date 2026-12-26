# The Silent Breach

**Your Ethics. Their Privacy. One Critical Decision.**

An interactive cybersecurity ethics simulation developed for the **ISM Gamification Project — Group 7**.

The Silent Breach places players in the role of an IT staff member who discovers a security vulnerability exposing student information. When a supervisor pressures them to remain silent to protect the institution's reputation, players must navigate a series of difficult decisions involving professional ethics, information security, and personal responsibility.

## Overview

The Silent Breach is a browser-based educational game designed to help players understand the ethical responsibilities of IT professionals when handling security incidents.

Through an interactive narrative, players explore the consequences of their decisions and learn why responsible vulnerability reporting, authorized security testing, and personal data protection matter.

**Project Details**

| Item | Description |
|---|---|
| Project | The Silent Breach |
| Type | Cybersecurity Ethics Simulation |
| Format | Interactive Narrative Game |
| Platform | Web Browser |
| Target Audience | University IT Staff and Employees |
| Estimated Playtime | 5–7 minutes |
| Development | HTML, CSS, and JavaScript |

## Learning Objectives

By completing the simulation, players should be able to:

- Understand the importance of responsible vulnerability reporting.
- Distinguish authorized security testing from unauthorized access.
- Recognize their responsibility to protect affected individuals and sensitive information.
- Apply professional ethics when facing organizational pressure.
- Understand the importance of following appropriate incident response procedures.

## Game Chapters

The experience consists of four interconnected chapters:

1. **The Discovery** — Identify a potential security exposure, preserve minimal evidence, and determine the appropriate reporting channel.
2. **The Pressure** — Face organizational pressure to conceal the incident and decide whether to uphold professional responsibilities.
3. **The Investigation** — Evaluate the boundaries of authorized security testing and avoid unauthorized access.
4. **The Final Decision** — Make decisions that prioritize affected individuals and responsible incident response.

## Key Features

- **Interactive Storytelling** — Explore a cybersecurity ethics scenario through narrative choices.
- **Decision-Based Gameplay** — Make decisions that influence the game's score, flags, and ending.
- **Multiple Endings** — Experience Good, Mixed, or Poor outcomes based on critical decisions.
- **Progress Tracking** — Follow chapter progression and review decision history.
- **Learning Feedback** — Receive explanations and ethical principles throughout the experience.
- **Audio Controls** — Optional sound effects with mute and volume controls.
- **Responsive Interface** — Designed for desktop, tablet, and mobile screen sizes.
- **Local Session Persistence** — Save game progress locally using browser storage.

## Technology Stack

The project uses standard web technologies without requiring a backend or third-party runtime dependencies.

- **HTML5** — Game structure and interface.
- **CSS3** — Visual design, responsive layout, and interaction states.
- **JavaScript (ES Modules)** — Gameplay logic, screen navigation, and state management.
- **Web Audio API** — Sound effect generation.
- **LocalStorage API** — Local game session persistence.

## Getting Started

### Prerequisites

- A modern web browser.
- Python 3 installed on your computer (for the local development server).

### Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Faherei/the-silent-breach.git
   ```

2. Navigate to the project directory:

   ```bash
   cd the-silent-breach
   ```

3. Start a local HTTP server from the `src` directory:

   ```bash
   python -m http.server 8080 --directory src
   ```

4. Open the following address in your browser:

   ```text
   http://localhost:8080/
   ```

5. To stop the server, press `Ctrl + C` in the terminal.

## Project Structure

```text
the-silent-breach/
├── .gitignore
├── README.md
├── src/
│   ├── css/
│   │   └── style.css
│   ├── favicon.svg
│   ├── index.html
│   └── js/
│       ├── data/
│       │   └── storyData.js
│       ├── engine/
│       │   ├── audioEngine.js
│       │   └── gameState.js
│       ├── ui/
│       │   └── screenRouter.js
│       └── main.js
```

### Source Code Responsibilities

| File | Responsibility |
|---|---|
| `src/index.html` | Game screens and interface elements |
| `src/css/style.css` | Theme, layout, responsive styling, and interaction states |
| `src/js/main.js` | Main application logic and gameplay UI integration |
| `src/js/ui/screenRouter.js` | Screen navigation |
| `src/js/data/storyData.js` | Chapter content, decision options, feedback, and ending data |
| `src/js/engine/gameState.js` | Score calculation, decision flags, ending evaluation, and local persistence |
| `src/js/engine/audioEngine.js` | Sound effect generation and audio controls |
| `src/favicon.svg` | Local application favicon |

## Gameplay and Scoring

Player decisions affect the simulation through a scoring and flag-based evaluation system.

The game evaluates decisions using two main factors:

- **Decision Score** — Represents the accumulated points from player choices.
- **Critical Decision Flags** — Track important ethical actions, including official reporting, authorization boundaries, evidence protection, and incident concealment.

The final outcome is determined by the game's evaluation rules rather than score alone.

Players can review their final score, achievement badge, decision history, and learning principles in the summary screen.

## Privacy and Security

The Silent Breach is a client-side educational simulation.

- No user account or authentication is required.
- No backend or external database is used.
- Game progress is stored locally in the browser through `localStorage`.
- No player data is intentionally transmitted to an external server.
- All institutions, individuals, and records represented in the scenario are fictional.

**Important:** This game is an educational simulation. It is not a security scanning tool, a penetration testing utility, or legal advice.

## Project Limitations

- The game operates entirely in the browser.
- Progress is stored locally and is not synchronized across devices.
- The simulation does not connect to real institutional systems.
- Scenario outcomes represent educational decision-making rather than actual legal determinations.

## License

No open-source license has been specified for this repository. All rights remain with their respective owners unless otherwise stated.
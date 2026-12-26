# Game Flow — The Silent Breach

## 1. High-level flow
```mermaid
flowchart TD
    A([Start]) --> B[Main Menu]
    B --> C[How to Play / Learning Goals]
    C --> D[Story Intro]
    B --> D
    D --> E[Chapter 1: The Discovery]
    E --> F[Feedback 1]
    F --> G[Chapter 2: The Pressure]
    G --> H[Feedback 2]
    H --> I[Chapter 3: The Investigation]
    I --> J[Feedback 3]
    J --> K[Chapter 4: The Final Decision]
    K --> L[Feedback 4]
    L --> M[Evaluate Score and Consequence Flags]
    M --> N{Outcome}
    N -->|High score + responsible flags| O[Good Ending]
    N -->|Mixed decisions| P[Mixed Ending]
    N -->|Concealment / unauthorized access / exposure| Q[Poor Ending]
    O --> R[Learning Summary + Badge]
    P --> R
    Q --> R
    R --> S{Play Again?}
    S -->|Yes| B
    S -->|No| T([End])
```

## 2. Decision flow — each chapter
```mermaid
flowchart TD
    A[Display situation] --> B[Player selects one option]
    B --> C[Lock other options]
    C --> D[Apply score and consequence flags]
    D --> E[Display feedback and learning point]
    E --> F{Next chapter?}
    F -->|Yes| G[Load next chapter]
    F -->|No| H[Evaluate ending]
```

## 3. State transition
```mermaid
stateDiagram-v2
    [*] --> Menu
    Menu --> Intro: Play
    Intro --> Chapter1
    Chapter1 --> Feedback1: Select decision
    Feedback1 --> Chapter2: Continue
    Chapter2 --> Feedback2: Select decision
    Feedback2 --> Chapter3: Continue
    Chapter3 --> Feedback3: Select decision
    Feedback3 --> Chapter4: Continue
    Chapter4 --> Feedback4: Select decision
    Feedback4 --> Ending: Continue
    Ending --> Summary
    Summary --> Menu: Restart
    Summary --> [*]: Finish
```

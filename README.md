# G0634 — Environmental Story (Organized Project)

This is a complete two-level, single-screen 2D HTML5 Canvas game project, organized into separate JavaScript modules, CSS and image assets.

## Open in VS Code
1. Download and extract `G0634_Environmental_Story_Pro.zip`.
2. In VS Code choose **File → Open Folder**.
3. Select the extracted `G0634_Environmental_Story_Pro` folder.
4. Open `index.html` with **Live Server**. If Live Server is not installed, open `index.html` directly in Chrome.

## Controls
- WASD / Arrow keys: Move
- E: Inspect a nearby glowing memory
- R: Restart the current level
- Restart button: Restart the current level

## Gameplay
- Level 1 — The Conservatory: Explore a low-hazard room and find four story fragments.
- Level 2 — The Flooded Archive: Find four story fragments before the timer ends. Furniture shifts over time.
- Every memory gives 250 points; Level 2 also awards a remaining-time bonus.
- Collect all memories to win. Running out of time in Level 2 triggers the lose state.

## Project structure
```text
G0634_Environmental_Story_Pro/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── levels.js
│   ├── input.js
│   ├── collision.js
│   ├── ui.js
│   ├── renderer.js
│   ├── game.js
│   └── main.js
└── assets/
    ├── images/
    │   ├── favicon.svg
    │   └── leaf-mark.svg
    └── audio/
        └── README.txt
```

## Customize
- Edit `js/levels.js` to change level names, story text, object positions, timer and colors.
- Edit `js/renderer.js` to change how the scene is drawn.
- Edit `css/style.css` to change the visual design.
- Edit `js/game.js` to change movement, score, interaction and win/lose rules.

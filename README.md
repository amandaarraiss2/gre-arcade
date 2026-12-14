# GRE Vocab Arcade

A self-initiated browser game that makes GRE vocabulary practice more interactive.

## Game modes

### Memory Dungeon
Choose the correct definition from four options. Correct answers take you deeper into the dungeon; incorrect answers cost a life.

### Word Match
Match ten words with their definitions. Check your answers, review incorrect pairs, retry, or start another round.

### Vocab Poker
Read a definition and choose the matching word from a hand of five cards. Track your score across rounds.

## Run locally

From the project folder, start a local server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. The game loads its vocabulary from `words.csv`, so don’t open `index.html` directly from Finder.

## Built with

HTML, CSS, and JavaScript

## Project files

- `index.html` — page structure
- `style.css` — styling
- `game.js` — menu and word-list loading
- `words.csv` — vocabulary and definitions
- `games/` — logic for the three game modes

/**
 * GRE Vocab Arcade - Main game loader
 * Shows a home screen to choose which minigame to play.
 */

let words = [];

function loadWords() {
  return fetch("words.csv")
    .then((response) => response.text())
    .then((text) => {
      const lines = text.trim().split("\n").slice(1);
      lines.forEach((line) => {
        const parts = line.split(",");
        if (parts.length >= 2) {
          words.push({
            word: parts[0].trim(),
            definition: parts.slice(1).join(",").trim(),
          });
        }
      });
      return words;
    });
}

function showHomeScreen() {
  if (words.length < 4) {
    document.getElementById("game").innerHTML =
      "<p>Not enough words to play. Need at least 4 in words.csv.</p>";
    return;
  }

  document.getElementById("game").innerHTML = `
    <h2>Choose a game</h2>
    <div class="game-menu">
      <button class="game-choice" onclick="startDungeonGame(words)">
        <span class="game-emoji">🗡</span>
        <span class="game-name">Memory Dungeon</span>
      </button>
      <button class="game-choice" onclick="startPokerGame(words)">
        <span class="game-emoji">🃏</span>
        <span class="game-name">Vocab Poker</span>
      </button>
      <button class="game-choice game-choice-center" onclick="startMatchGame(words)">
        <span class="game-emoji">↔️</span>
        <span class="game-name">Word Match</span>
      </button>
    </div>
  `;
}

function nextRound() {
  showHomeScreen();
}

loadWords().then(() => showHomeScreen());

/**
 * Memory Dungeon - Show a word, 4 definitions, pick the correct one.
 * Tracks dungeon depth. Wrong answer reduces HP.
 */

function startDungeonGame(words) {
  let depth = 1;
  let hp = 3;
  const maxHp = 3;

  function render() {
    if (words.length < 4) return;

    const correct = words[Math.floor(Math.random() * words.length)];
    const options = [correct];

    while (options.length < 4) {
      const w = words[Math.floor(Math.random() * words.length)];
      if (!options.some((o) => o.word === w.word && o.definition === w.definition)) {
        options.push(w);
      }
    }

    options.sort(() => Math.random() - 0.5);

    const gameEl = document.getElementById("game");
    gameEl.innerHTML = `
      <div class="game-header">
        <div>
          <h2 style="margin:0">🗡 Memory Dungeon</h2>
          <p class="dungeon-stats">Depth: ${depth} | HP: ${"❤️".repeat(hp)}${"🖤".repeat(maxHp - hp)}</p>
        </div>
        <button class="exit-btn" onclick="showHomeScreen()">Exit</button>
      </div>
      <div class="game-body">
        <div class="dungeon-word" id="question">${correct.word.toUpperCase()}</div>
        <div id="choices" class="dungeon-choices"></div>
        <p id="result"></p>
      </div>
    `;

    const choicesDiv = document.getElementById("choices");
    const resultEl = document.getElementById("result");

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.innerText = opt.definition;
      btn.onclick = () => {
        if (opt === correct) {
          resultEl.innerText = "✅ Correct! Deeper you go...";
          depth++;
          setTimeout(render, 800);
        } else {
          hp--;
          resultEl.innerText = `❌ Wrong! -1 HP. Correct: ${correct.definition}`;
          if (hp <= 0) {
            resultEl.innerHTML += `<br><strong>Game Over! Reached depth ${depth}.</strong>`;
            const btnRow = document.createElement("div");
            btnRow.style.marginTop = "16px";
            const playAgainBtn = document.createElement("button");
            playAgainBtn.innerText = "Play Again";
            playAgainBtn.onclick = () => startDungeonGame(words);
            const exitBtn = document.createElement("button");
            exitBtn.innerText = "Exit";
            exitBtn.onclick = showHomeScreen;
            btnRow.appendChild(playAgainBtn);
            btnRow.appendChild(exitBtn);
            document.getElementById("game").appendChild(btnRow);
          } else {
            setTimeout(render, 1500);
          }
        }
      };
      choicesDiv.appendChild(btn);
    });
  }

  render();
}

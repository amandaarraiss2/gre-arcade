/**
 * Vocab Poker - 5 random words, show a definition, pick the correct word.
 */

function startPokerGame(words) {
  let score = 0;
  let total = 0;

  function playRound() {
    if (words.length < 5) return;

    const hand = [];
    const used = new Set();

    while (hand.length < 5) {
      const w = words[Math.floor(Math.random() * words.length)];
      const key = `${w.word}|${w.definition}`;
      if (!used.has(key)) {
        used.add(key);
        hand.push(w);
      }
    }

    const correctIndex = Math.floor(Math.random() * 5);
    const correct = hand[correctIndex];

    const gameEl = document.getElementById("game");
    gameEl.innerHTML = `
      <div class="game-header">
        <h2>🃏 Vocab Poker</h2>
        <div style="display: flex; gap: 12px; align-items: center;">
          <span class="scoreboard">Score: ${score} / ${total}</span>
          <button class="exit-btn" onclick="showHomeScreen()">Exit</button>
        </div>
      </div>
      <div class="game-body">
        <p class="definition-label">Definition to match:</p>
        <p class="definition"><em>${correct.definition}</em></p>
        <p class="definition-label">Pick the correct word:</p>
        <div id="hand" class="poker-hand">
          <div class="poker-row poker-row-top"></div>
          <div class="poker-row poker-row-bottom"></div>
        </div>
        <p id="result"></p>
        <div id="next-row"></div>
      </div>
    `;

    const handDiv = document.getElementById("hand");
    const resultEl = document.getElementById("result");
    const nextRow = document.getElementById("next-row");
    let answered = false;

    const topRow = handDiv.querySelector(".poker-row-top");
    const bottomRow = handDiv.querySelector(".poker-row-bottom");

    hand.forEach((w, idx) => {
      const card = document.createElement("button");
      card.className = "poker-card";
      card.innerHTML = w.word;

      card.onclick = () => {
        if (answered) return;
        answered = true;
        total++;
        handDiv.querySelectorAll(".poker-card").forEach((b) => (b.disabled = true));
        if (w === correct) {
          score++;
          resultEl.innerText = "✅ Correct! Well played.";
        } else {
          resultEl.innerText = `❌ Wrong. The answer was: ${correct.word}`;
        }
        const nextBtn = document.createElement("button");
        nextBtn.innerText = "Next Round";
        nextBtn.onclick = playRound;
        nextRow.appendChild(nextBtn);
      };

      if (idx < 3) topRow.appendChild(card);
      else bottomRow.appendChild(card);
    });
  }

  playRound();
}

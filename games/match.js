/**
 * Word Match - 10 words on the left, 10 definitions on the right.
 * Click to pair them. Same color = your pair. Check when all matched.
 */

function startMatchGame(words) {
  let score = 0;
  let total = 0;

  const PAIR_COLORS = [
    "#fef08a", "#bbf7d0", "#bfdbfe", "#fbcfe8",
    "#ddd6fe", "#fed7aa", "#a5f3fc", "#fecaca",
    "#d9f99d", "#e9d5ff"
  ];

  function playRound(reusePairs) {
    if (words.length < 10) return;

    let pairs;
    if (reusePairs && reusePairs.length === 10) {
      pairs = reusePairs;
    } else {
      const used = new Set();
      pairs = [];
      while (pairs.length < 10) {
        const w = words[Math.floor(Math.random() * words.length)];
        const key = w.word + "|" + w.definition;
        if (!used.has(key)) {
          used.add(key);
          pairs.push(w);
        }
      }
    }

    const definitions = pairs.map(p => p.definition);
    definitions.sort(() => Math.random() - 0.5);

    const gameEl = document.getElementById("game");
    gameEl.innerHTML = `
      <div class="game-header">
        <h2>↔️ Word Match</h2>
        <div style="display: flex; gap: 12px; align-items: center;">
          <span class="scoreboard">${score} / ${total * 10} correct · ${total} round${total !== 1 ? 's' : ''}</span>
          <button class="exit-btn" onclick="showHomeScreen()">Exit</button>
        </div>
      </div>
      <div class="game-body">
        <p>Click a word, then a definition to pair them. Same color = your match. Click a paired item to unpair.</p>
        <div class="match-grid">
        <div id="words-column" class="match-column"></div>
        <div id="defs-column" class="match-column"></div>
      </div>
        <div id="check-row"></div>
        <div id="result"></div>
        <div id="next-row"></div>
      </div>
    `;

    const wordsCol = document.getElementById("words-column");
    const defsCol = document.getElementById("defs-column");
    const checkRow = document.getElementById("check-row");
    const resultEl = document.getElementById("result");
    const nextRow = document.getElementById("next-row");

    const matches = [];
    let selectedWord = null;
    let selectedWordEl = null;

    function updateCheckButton() {
      if (matches.length === 10) {
        checkRow.innerHTML = '<button id="check-btn">Check answers</button>';
        document.getElementById("check-btn").onclick = checkAnswers;
      } else if (checkRow.querySelector("#check-btn")) {
        checkRow.innerHTML = "";
      }
    }

    function checkAnswers() {
      const checkBtn = document.getElementById("check-btn");
      if (checkBtn) checkBtn.style.display = "none";
      let correct = 0;
      const wrongPairs = [];
      matches.forEach((m) => {
        const isCorrect = pairs[m.wordIdx].definition === definitions[m.defIdx];
        if (isCorrect) {
          correct++;
          m.wordEl.style.borderColor = "#22c55e";
          m.defEl.style.borderColor = "#22c55e";
        } else {
          wrongPairs.push(pairs[m.wordIdx]);
          m.wordEl.style.borderColor = "#ef4444";
          m.defEl.style.borderColor = "#ef4444";
        }
      });
      score += correct;
      total += 1;

      let resultHTML = `<strong>${correct} / 10 correct</strong>`;
      if (wrongPairs.length > 0) {
        resultHTML += `<div class="wrong-list"><p>Review:</p><ul>`;
        wrongPairs.forEach((w) => {
          resultHTML += `<li><strong>${w.word}:</strong> ${w.definition}</li>`;
        });
        resultHTML += `</ul></div>`;
      }
      resultHTML += `<div class="round-buttons">`;
      if (wrongPairs.length > 0) {
        resultHTML += `<button id="redo-btn">Redo</button>`;
      }
      resultHTML += `<button id="next-btn">Next Round</button></div>`;
      resultEl.innerHTML = resultHTML;

      const redoBtn = document.getElementById("redo-btn");
      const nextBtn = document.getElementById("next-btn");
      if (redoBtn) redoBtn.onclick = () => playRound(pairs);
      nextBtn.onclick = () => playRound();
    }

    pairs.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "match-item";
      el.textContent = p.word;
      el.dataset.wordIdx = i;
      el.onclick = () => {
        const existing = matches.find(m => m.wordIdx === i);
        if (existing) {
          existing.wordEl.style.backgroundColor = "";
          existing.wordEl.style.borderColor = "#facc15";
          existing.defEl.style.backgroundColor = "";
          existing.defEl.style.borderColor = "#facc15";
          matches.splice(matches.indexOf(existing), 1);
          updateCheckButton();
          return;
        }
        if (selectedWord === i) {
          selectedWordEl.style.borderColor = "";
          selectedWord = null;
          selectedWordEl = null;
          return;
        }
        if (selectedWord !== null) selectedWordEl.style.borderColor = "";
        selectedWord = i;
        selectedWordEl = el;
        el.style.borderColor = "#f59e0b";
      };
      wordsCol.appendChild(el);
    });

    definitions.forEach((def, i) => {
      const el = document.createElement("div");
      el.className = "match-item";
      el.textContent = def;
      el.dataset.defIdx = i;
      el.onclick = () => {
        const existing = matches.find(m => m.defIdx === i);
        if (existing) {
          existing.wordEl.style.backgroundColor = "";
          existing.wordEl.style.borderColor = "#facc15";
          existing.defEl.style.backgroundColor = "";
          existing.defEl.style.borderColor = "#facc15";
          matches.splice(matches.indexOf(existing), 1);
          updateCheckButton();
          return;
        }
        if (selectedWord === null) return;
        const color = PAIR_COLORS[matches.length];
        selectedWordEl.style.backgroundColor = color;
        selectedWordEl.style.borderColor = color;
        el.style.backgroundColor = color;
        el.style.borderColor = color;
        matches.push({
          wordIdx: selectedWord,
          defIdx: i,
          wordEl: selectedWordEl,
          defEl: el
        });
        selectedWord = null;
        selectedWordEl = null;
        updateCheckButton();
      };
      defsCol.appendChild(el);
    });
  }

  playRound();
}

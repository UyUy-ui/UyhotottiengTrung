// ==========================================================================
// QUIZRUNNER.JS — Component hiển thị & điều khiển một phiên làm bài trắc
// nghiệm (dùng chung cho: kiểm tra cuối bài học, kiểm tra hằng ngày, kiểm
// tra 60/214 bộ). Chỉ lo phần HIỂN THỊ + CHẤM ĐIỂM; việc quyết định làm gì
// sau khi xong bài (mở khoá bài, lưu lịch sử...) do nơi gọi xử lý qua callback.
// ==========================================================================

/**
 * @param {HTMLElement} container
 * @param {Array} questions   mảng câu hỏi từ quizEngine.generateQuiz()
 * @param {(result: {score:number, total:number, log:Array}) => void} onComplete
 */
export function runQuiz(container, questions, onComplete) {
  const state = { index: 0, score: 0, total: questions.reduce((s, q) => s + q.points, 0), log: [], answered: false };

  function renderHeader() {
    const percent = Math.round((state.index / questions.length) * 100);
    return `
      <div class="quiz-header">
        <div class="quiz-progress-track">
          <div class="progress-bar"><div class="progress-bar-fill" style="width:${percent}%"></div></div>
        </div>
        <span class="quiz-score-pill mono">Câu ${state.index + 1}/${questions.length} · ${state.score} điểm</span>
      </div>`;
  }

  function renderMatchingBody(q) {
    const leftItems = q.leftOrder.map((id) => q.pairs.find((p) => p.id === id));
    const rightItems = shuffleLocal(q.rightOrder.map((id) => q.pairs.find((p) => p.id === id)));
    return `
      <div class="prompt-text" style="margin-bottom:var(--sp-4);">${q.prompt}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);" id="matching-wrap">
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${leftItems.map((p) => `<button class="quiz-option match-left" data-id="${p.id}"><span class="opt-hanzi">${p.radical}</span></button>`).join("")}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${rightItems.map((p) => `<button class="quiz-option match-right" data-id="${p.id}"><span>${p.meaning}</span></button>`).join("")}
        </div>
      </div>`;
  }

  function shuffleLocal(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderQuestion() {
    const q = questions[state.index];
    state.answered = false;
    let body = "";

    if (q.mode === "matching") {
      body = renderMatchingBody(q);
    } else {
      body = `
        <div class="quiz-question-main">
          ${q.showHanzi ? `<div class="hanzi" style="${q.bigHanzi ? "font-size:6.5rem;" : ""}">${q.radical.radical}</div>` : ""}
          <div class="prompt-text">${q.prompt}</div>
        </div>
        <div class="quiz-options">
          ${q.options
            .map(
              (o, i) => `
            <button class="quiz-option" data-idx="${i}">
              ${o.label.length <= 2 ? `<span class="opt-hanzi">${o.label}</span>` : `<span>${o.label}</span>`}
              ${o.sub ? `<span class="mono" style="color:var(--color-text-faint);font-weight:400;">${o.sub}</span>` : ""}
            </button>`
            )
            .join("")}
        </div>`;
    }

    container.innerHTML = `
      ${renderHeader()}
      <div class="card quiz-card">
        <div class="quiz-question-label">Câu hỏi ${state.index + 1} · ${typeLabel(q.type)}</div>
        ${body}
        <div class="quiz-explain" id="quiz-explain">${q.explanation}</div>
      </div>
      <div class="quiz-footer">
        <button class="btn btn-primary" id="btn-next-question" style="display:none;">
          ${state.index === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}
        </button>
      </div>`;

    wireEvents(q);
  }

  function typeLabel(type) {
    const map = {
      "bothu-nghia": "Bộ thủ → Nghĩa", "nghia-bothu": "Nghĩa → Bộ thủ",
      "bothu-hanviet": "Bộ thủ → Hán Việt", "hanviet-bothu": "Hán Việt → Bộ thủ",
      "pinyin-bothu": "Pinyin → Bộ thủ", "bothu-pinyin": "Bộ thủ → Pinyin",
      "hinh-bothu": "Hình → Bộ thủ", "bothu-hinh": "Bộ thủ → Hình",
      "chuhan-bothu": "Chữ Hán → Bộ thủ", "ghep-cap": "Ghép cặp",
    };
    return map[type] ?? "Câu hỏi";
  }

  function wireEvents(q) {
    const explainEl = document.getElementById("quiz-explain");
    const nextBtn = document.getElementById("btn-next-question");
    nextBtn.addEventListener("click", () => {
      state.index++;
      if (state.index >= questions.length) onComplete({ score: state.score, total: state.total, log: state.log });
      else renderQuestion();
    });

    const finish = (earned) => {
      state.answered = true;
      state.score += earned;
      state.log.push({ q, earned });
      explainEl.classList.add("show");
      nextBtn.style.display = "inline-flex";
    };

    if (q.mode === "matching") {
      let selectedLeft = null, matchedCount = 0, mistakeMade = false;
      const wrap = document.getElementById("matching-wrap");
      wrap.querySelectorAll(".match-left").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (state.answered || btn.disabled) return;
          wrap.querySelectorAll(".match-left").forEach((b) => (b.style.outline = "none"));
          selectedLeft = btn;
          btn.style.outline = "2px solid var(--color-primary)";
        })
      );
      wrap.querySelectorAll(".match-right").forEach((btn) =>
        btn.addEventListener("click", () => {
          if (state.answered || btn.disabled || !selectedLeft) return;
          const correct = selectedLeft.dataset.id === btn.dataset.id;
          if (correct) {
            selectedLeft.classList.add("correct");
            btn.classList.add("correct");
            selectedLeft.disabled = true;
            btn.disabled = true;
            matchedCount++;
          } else {
            selectedLeft.classList.add("wrong");
            btn.classList.add("wrong");
            mistakeMade = true;
            setTimeout(() => { selectedLeft.classList.remove("wrong"); btn.classList.remove("wrong"); }, 500);
          }
          selectedLeft.style.outline = "none";
          selectedLeft = null;
          if (matchedCount === q.pairs.length) finish(mistakeMade ? Math.max(1, q.pairs.length - 1) : q.pairs.length);
        })
      );
    } else {
      container.querySelectorAll(".quiz-option[data-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.answered) return;
          const idx = Number(btn.dataset.idx);
          const correct = q.options[idx].correct;
          container.querySelectorAll(".quiz-option[data-idx]").forEach((b, i) => {
            b.disabled = true;
            if (q.options[i].correct) b.classList.add("correct");
            else if (i === idx) b.classList.add("wrong");
          });
          finish(correct ? 1 : 0);
        });
      });
    }
  }

  renderQuestion();
}

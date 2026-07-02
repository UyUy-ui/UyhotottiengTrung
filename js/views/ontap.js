// ==========================================================================
// VIEWS/ONTAP.JS — Trang Ôn tập: Flashcard / Ôn tập nhanh / Ôn chưa thành thạo
// ==========================================================================
import { getRadicalsByIds } from "../data.js";
import { getLearnedIds, getMasteredIds, addReviewHistoryEntry, recordAnswer } from "../storageV2.js";
import { grantXP, XP_REWARDS, checkAndUnlockBadges } from "../xpEngine.js";
import { celebrateIfNeeded } from "../ui.js";
import { generateQuiz, QUESTION_TYPES } from "../quizEngine.js";
import { runQuiz } from "../components/quizRunner.js";
import { fireConfetti } from "../confetti.js";
import { showToast } from "../toast.js";

const container = () => document.getElementById("ontap-content");
const PENDING_DECK_KEY = "radicals214_pendingDeck";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderHub() {
  const learnedIds = getLearnedIds();
  const masteredIds = new Set(getMasteredIds());
  const notMasteredCount = learnedIds.filter((id) => !masteredIds.has(id)).length;

  container().innerHTML = `
    <div class="deck-picker" style="flex-wrap:wrap;">
      <a href="#/flashcard" data-nav class="card card-hover deck-card" style="flex:1;min-width:240px;">
        <div style="font-size:28px;margin-bottom:8px;">🃏</div>
        <h3>1. Flashcard</h3>
        <p>Lật thẻ ôn lại toàn bộ ${learnedIds.length} bộ đã học, hoặc lọc riêng bộ yêu thích / chưa thành thạo.</p>
      </a>

      <div class="card card-hover deck-card" id="btn-quick-review" style="flex:1;min-width:240px;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:8px;">⚡</div>
        <h3>2. Ôn tập nhanh</h3>
        <p>Trắc nghiệm ngẫu nhiên 10 hoặc 20 câu, chỉ lấy từ ${learnedIds.length} bộ đã học.</p>
      </div>

      <div class="card ${notMasteredCount ? "card-hover" : ""} deck-card" id="btn-review-weak" style="flex:1;min-width:240px;cursor:${notMasteredCount ? "pointer" : "not-allowed"};${notMasteredCount ? "" : "opacity:.55;"}">
        <div style="font-size:28px;margin-bottom:8px;">🟡</div>
        <h3>3. Ôn bộ chưa thành thạo</h3>
        <p>${notMasteredCount} bộ đang ở trạng thái "Đã học" nhưng chưa đạt "Thành thạo" — luyện flashcard tập trung vào nhóm này.</p>
      </div>
    </div>
  `;

  document.getElementById("btn-quick-review").addEventListener("click", showQuickReviewPicker);
  document.getElementById("btn-review-weak").addEventListener("click", () => {
    const ids = learnedIds.filter((id) => !masteredIds.has(id));
    if (!ids.length) {
      showToast({ type: "info", title: "Bạn không còn bộ nào chưa thành thạo!", message: "Tuyệt vời, hãy học thêm bộ mới nhé." });
      return;
    }
    sessionStorage.setItem(PENDING_DECK_KEY, JSON.stringify(ids));
    window.location.hash = "#/flashcard";
  });
}

function showQuickReviewPicker() {
  const learnedIds = getLearnedIds();
  container().innerHTML = `
    <div class="breadcrumb"><a href="#" id="back-to-ontap-hub">← Ôn tập</a></div>
    <div class="card quiz-setup">
      <div class="feature-icon" style="margin:0 auto var(--sp-4);">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 4 4 4-4 4"/><path d="M2 8h6.5a4 4 0 0 1 3.5 2"/><path d="m18 20 4-4-4-4"/><path d="M2 16h6.5a4 4 0 0 0 3.5-2"/></svg>
      </div>
      <h2>Ôn tập nhanh</h2>
      <p>Chọn số câu — hệ thống sẽ chọn ngẫu nhiên từ ${learnedIds.length} bộ đã học của bạn.</p>
      <div class="hero-actions" style="justify-content:center;">
        <button class="btn btn-primary btn-lg" data-count="10" ${learnedIds.length < 1 ? "disabled" : ""}>10 câu</button>
        <button class="btn btn-outline btn-lg" data-count="20" ${learnedIds.length < 1 ? "disabled" : ""}>20 câu</button>
      </div>
    </div>
  `;
  document.getElementById("back-to-ontap-hub").addEventListener("click", (e) => { e.preventDefault(); renderHub(); });
  container().querySelectorAll("[data-count]").forEach((btn) => {
    btn.addEventListener("click", () => startQuickReview(Number(btn.dataset.count)));
  });
}

function startQuickReview(count) {
  const learnedIds = getLearnedIds();
  const pool = getRadicalsByIds(shuffle(learnedIds).slice(0, Math.min(count, learnedIds.length)));
  const questions = generateQuiz(pool, pool.length, QUESTION_TYPES.map((t) => t.key));

  container().innerHTML = "";
  const box = document.createElement("div");
  container().appendChild(box);

  runQuiz(box, questions, (result) => {
    result.log.forEach(({ q, earned }) => {
      if (q.radical) recordAnswer(q.radical.id, earned > 0);
      else if (q.mode === "matching" && earned === q.points) q.pairs.forEach((p) => recordAnswer(p.id, true));
    });
    addReviewHistoryEntry({ type: "quick-review", count: result.total });

    const percent = result.total ? Math.round((result.score / result.total) * 100) : 0;
    if (percent >= 80) fireConfetti(80);
    const xpResult = grantXP(result.score * XP_REWARDS.QUIZ_CORRECT);
    const newBadges = checkAndUnlockBadges();

    container().innerHTML = `
      <div class="card quiz-result">
        <h2>Kết quả ôn tập nhanh</h2>
        <div class="score-ring" style="--pct:${percent};"><span>${percent}%</span></div>
        <p>Bạn đạt <strong>${result.score}/${result.total}</strong> điểm — nhận <strong>+${result.score * XP_REWARDS.QUIZ_CORRECT} XP</strong>.</p>
        <div class="hero-actions" style="justify-content:center;">
          <button class="btn btn-primary" id="btn-back-ontap">Về trang Ôn tập</button>
        </div>
      </div>`;
    document.getElementById("btn-back-ontap").addEventListener("click", renderHub);
    setTimeout(() => celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges }), 400);
  });
}

export async function init() {
  renderHub();
}

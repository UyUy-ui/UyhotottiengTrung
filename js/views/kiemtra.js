// ==========================================================================
// VIEWS/KIEMTRA.JS — Trang Kiểm tra: hằng ngày / 60 bộ / 214 bộ
// ==========================================================================
import { getAllRadicals, getCommonRadicals, getRadicalsByIds } from "../data.js";
import { getLearnedIds, addQuizHistoryEntry, recordAnswer } from "../storageV2.js";
import { grantXP, XP_REWARDS, checkAndUnlockBadges } from "../xpEngine.js";
import { celebrateIfNeeded } from "../ui.js";
import { generateQuiz, QUESTION_TYPES } from "../quizEngine.js";
import { runQuiz } from "../components/quizRunner.js";
import { fireConfetti } from "../confetti.js";
import { showToast } from "../toast.js";

const container = () => document.getElementById("kiemtra-content");
const ALL_TYPES = QUESTION_TYPES.map((t) => t.key);

function renderHub() {
  const learnedIds = getLearnedIds();
  const commonTotal = getCommonRadicals().length;
  const learnedInCommon = learnedIds.filter((id) => getCommonRadicals().some((r) => r.id === id)).length;

  container().innerHTML = `
    <div class="deck-picker" style="flex-wrap:wrap;">
      <div class="card card-hover deck-card" id="card-daily" style="flex:1;min-width:240px;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:8px;">☀️</div>
        <h3>1. Kiểm tra hằng ngày</h3>
        <p>Chế độ mặc định — chỉ hỏi ${learnedIds.length} bộ bạn đã học, không có bộ chưa học nào xuất hiện.</p>
      </div>

      <div class="card card-hover deck-card" id="card-60" style="flex:1;min-width:240px;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:8px;">⭐</div>
        <h3>2. Kiểm tra 60 bộ thủ</h3>
        <p>Bạn đã học ${learnedInCommon}/${commonTotal} bộ trong nhóm thông dụng.</p>
      </div>

      <div class="card card-hover deck-card" id="card-214" style="flex:1;min-width:240px;cursor:pointer;">
        <div style="font-size:28px;margin-bottom:8px;">📚</div>
        <h3>3. Kiểm tra toàn bộ 214 bộ</h3>
        <p>Bạn đã học ${learnedIds.length}/214 bộ trong toàn bộ hệ thống Khang Hi.</p>
      </div>
    </div>
  `;

  document.getElementById("card-daily").addEventListener("click", () => {
    if (!learnedIds.length) {
      showToast({ type: "info", title: "Bạn chưa học bộ thủ nào", message: "Hãy học ít nhất 1 bộ trước khi làm bài kiểm tra." });
      return;
    }
    renderCountPicker({ title: "Kiểm tra hằng ngày", pool: getRadicalsByIds(learnedIds), scope: "daily" });
  });

  document.getElementById("card-60").addEventListener("click", () => renderScopeChoice(60));
  document.getElementById("card-214").addEventListener("click", () => renderScopeChoice(214));
}

function renderScopeChoice(scopeSize) {
  const fullPool = scopeSize === 60 ? getCommonRadicals() : getAllRadicals();
  const learnedIds = new Set(getLearnedIds());
  const learnedInScope = fullPool.filter((r) => learnedIds.has(r.id));
  const notice = learnedInScope.length < fullPool.length
    ? `<p style="color:var(--color-accent);">Bạn mới học ${learnedInScope.length}/${fullPool.length} bộ.</p>`
    : "";

  container().innerHTML = `
    <div class="breadcrumb"><a href="#" id="back-hub">← Kiểm tra</a></div>
    <div class="card quiz-setup">
      <h2>Kiểm tra ${scopeSize} bộ thủ</h2>
      ${notice}
      <div class="hero-actions" style="justify-content:center;flex-direction:column;align-items:center;gap:12px;">
        <button class="btn btn-primary btn-lg btn-block" style="max-width:340px;" id="btn-scope-all">A. Kiểm tra toàn bộ ${fullPool.length} bộ</button>
        <button class="btn btn-outline btn-lg btn-block" style="max-width:340px;" id="btn-scope-learned" ${learnedInScope.length === 0 ? "disabled" : ""}>
          B. Chỉ kiểm tra ${learnedInScope.length} bộ đã học
        </button>
      </div>
    </div>
  `;
  document.getElementById("back-hub").addEventListener("click", (e) => { e.preventDefault(); renderHub(); });
  document.getElementById("btn-scope-all").addEventListener("click", () =>
    renderCountPicker({ title: `Kiểm tra ${scopeSize} bộ (toàn bộ)`, pool: fullPool, scope: `${scopeSize}-all` })
  );
  document.getElementById("btn-scope-learned").addEventListener("click", () =>
    renderCountPicker({ title: `Kiểm tra ${scopeSize} bộ (đã học)`, pool: learnedInScope, scope: `${scopeSize}-learned` })
  );
}

function renderCountPicker({ title, pool, scope }) {
  const maxCount = pool.length;
  const options = [10, 15, 20, 30].filter((n) => n <= maxCount);
  if (!options.length || options[options.length - 1] !== maxCount) options.push(maxCount);

  container().innerHTML = `
    <div class="breadcrumb"><a href="#" id="back-hub2">← Kiểm tra</a></div>
    <div class="card quiz-setup">
      <h2>${title}</h2>
      <p>Chọn số câu hỏi (nguồn: ${maxCount} bộ thủ).</p>
      <div class="hero-actions" style="justify-content:center;flex-wrap:wrap;">
        ${options.map((n) => `<button class="btn btn-primary" data-n="${n}">${n} câu</button>`).join("")}
      </div>
    </div>
  `;
  document.getElementById("back-hub2").addEventListener("click", (e) => { e.preventDefault(); renderHub(); });
  container().querySelectorAll("[data-n]").forEach((btn) => {
    btn.addEventListener("click", () => startTest(pool, Number(btn.dataset.n), scope));
  });
}

function startTest(pool, count, scope) {
  const questions = generateQuiz(pool, count, ALL_TYPES);
  container().innerHTML = "";
  const box = document.createElement("div");
  container().appendChild(box);

  runQuiz(box, questions, (result) => {
    result.log.forEach(({ q, earned }) => {
      if (q.radical) recordAnswer(q.radical.id, earned > 0);
      else if (q.mode === "matching" && earned === q.points) q.pairs.forEach((p) => recordAnswer(p.id, true));
    });
    addQuizHistoryEntry({ score: result.score, total: result.total, scope });

    const percent = result.total ? Math.round((result.score / result.total) * 100) : 0;
    if (percent >= 80) fireConfetti(90);
    const xpResult = grantXP(result.score * XP_REWARDS.QUIZ_CORRECT + (percent === 100 ? XP_REWARDS.QUIZ_PERFECT_BONUS : 0));
    const newBadges = checkAndUnlockBadges();

    container().innerHTML = `
      <div class="card quiz-result">
        <h2>Kết quả bài kiểm tra</h2>
        <div class="score-ring" style="--pct:${percent};"><span>${percent}%</span></div>
        <p>Bạn đạt <strong>${result.score}/${result.total}</strong> điểm.</p>
        <div class="hero-actions" style="justify-content:center;">
          <button class="btn btn-primary" id="btn-back-kiemtra">Về trang Kiểm tra</button>
        </div>
      </div>`;
    document.getElementById("btn-back-kiemtra").addEventListener("click", renderHub);
    setTimeout(() => celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges }), 400);
  });
}

export async function init() {
  renderHub();
}

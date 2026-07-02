// ==========================================================================
// VIEWS/BAIHOC.JS — Chi tiết 1 chương chủ đề (route #/baihoc/:chuongId)
// Gồm: giới thiệu chủ đề, danh sách bộ thủ, Flashcard/Ôn tập/Kiểm tra riêng,
// và mục 🧠 Tư duy bộ thủ (liên tưởng, sơ đồ tư duy, luật suy luận, bài tập
// đoán nghĩa, tổng kết 1 phút).
// ==========================================================================
import { getRadicalsByChapter, getAllRadicals, getChapterMeta, getRadicalById, TOTAL_CHAPTERS } from "../data.js";
import {
  getLearnedIds, getMasteredIds, isLessonUnlocked, markRadicalLearned,
  recordAnswer, recordLessonQuizResult, getLessonProgress, LESSON_PASS_SCORE,
} from "../storageV2.js";
import { grantXP, XP_REWARDS, checkAndUnlockBadges } from "../xpEngine.js";
import { celebrateIfNeeded } from "../ui.js";
import { showToast } from "../toast.js";
import { fireConfetti } from "../confetti.js";
import { generateQuiz, QUESTION_TYPES, quizCountForChapterSize } from "../quizEngine.js";
import { runQuiz } from "../components/quizRunner.js";
import { getTuduyContent } from "../data/tuduy.js";

const container = () => document.getElementById("baihoc-content");
const PENDING_DECK_KEY = "radicals214_pendingDeck";

const STATUS_META = {
  new: { icon: "⭕", label: "Chưa học" },
  learning: { icon: "🟡", label: "Đã học" },
  mastered: { icon: "🟢", label: "Thành thạo" },
};

function radicalStatus(id) {
  if (getMasteredIds().includes(id)) return "mastered";
  if (getLearnedIds().includes(id)) return "learning";
  return "new";
}

// ------------------------------------------------------------------
// MỤC "🧠 TƯ DUY BỘ THỦ"
// ------------------------------------------------------------------
function renderTuduySection(chuongId) {
  const content = getTuduyContent(chuongId);
  if (!content) return "";

  const assocHTML = content.associations
    .map((a) => {
      const chars = a.radicals.map((id) => getRadicalById(id)?.radical).filter(Boolean).join("、");
      return `
      <div class="card" style="padding:var(--sp-4);">
        <div class="hanzi" style="font-size:var(--fs-xl);margin-bottom:8px;">${chars}</div>
        <div style="font-size:var(--fs-xs);font-weight:700;color:var(--color-text-faint);text-transform:uppercase;margin-bottom:6px;">Hãy nghĩ đến</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${a.thinkOf.map((t) => `<span class="badge badge-primary">${t}</span>`).join("")}
        </div>
      </div>`;
    })
    .join("");

  const mindmapHTML = content.mindmap
    .map((branch) => {
      const chars = branch.radicalIds.map((id) => getRadicalById(id)?.radical).filter(Boolean).join(" ");
      return `
      <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:var(--radius-md);background:var(--color-bg-soft);">
        <span style="font-size:20px;">${branch.icon}</span>
        <span style="font-weight:700;flex:1;">${branch.label}</span>
        <span class="hanzi" style="font-size:var(--fs-lg);color:var(--color-primary);">${chars}</span>
      </div>`;
    })
    .join("");

  const rulesHTML = content.rules
    .map(
      (r) => `
      <div style="display:flex;gap:10px;padding:12px 14px;border-radius:var(--radius-md);background:var(--color-primary-light);margin-bottom:8px;">
        <span style="font-size:18px;">🎯</span>
        <div>
          <div style="font-weight:700;">Nếu thấy ${r.trigger}</div>
          <div style="font-size:var(--fs-sm);color:var(--color-text-soft);">→ ${r.meaning}</div>
        </div>
      </div>`
    )
    .join("");

  const exercisesHTML = content.exercises
    .map(
      (ex, idx) => `
      <div class="card" style="padding:var(--sp-4);margin-bottom:var(--sp-3);" data-exercise="${idx}">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:10px;">
          <div class="hanzi" style="font-size:var(--fs-2xl);">${ex.char}</div>
          <div>
            <div class="mono" style="color:var(--color-text-faint);">${ex.pinyin}</div>
            <div style="font-size:var(--fs-xs);color:var(--color-text-faint);">Chữ này có bộ ${getRadicalById(ex.radicalId)?.radical ?? ""} — đoán xem liên quan đến gì?</div>
          </div>
        </div>
        <div class="quiz-options" style="margin-top:0;">
          ${ex.options
            .map((opt, i) => `<button class="quiz-option" data-opt="${i}" data-correct="${opt === ex.correctMeaning}"><span>${opt}</span></button>`)
            .join("")}
        </div>
        <div class="quiz-explain" data-explain>${ex.explanation}</div>
      </div>`
    )
    .join("");

  const summaryHTML = content.summary.map((s) => `<li style="margin-bottom:6px;">${s}</li>`).join("");

  return `
    <div class="card detail-section" style="margin-top:var(--sp-6);">
      <h2>🧠 Tư duy bộ thủ</h2>
      <p style="color:var(--color-text-soft);">Không chỉ ghi nhớ từng bộ thủ riêng lẻ — hãy hiểu QUY LUẬT để khi gặp một chữ Hán hoàn toàn mới, bạn vẫn có thể đoán được hướng nghĩa của nó.</p>

      <h3 style="font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.04em;color:var(--color-text-faint);margin:var(--sp-5) 0 var(--sp-3);">Khi gặp bộ thủ này, hãy nghĩ đến...</h3>
      <div class="example-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));">${assocHTML}</div>

      <h3 style="font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.04em;color:var(--color-text-faint);margin:var(--sp-6) 0 var(--sp-3);">🗺️ Sơ đồ tư duy</h3>
      <div style="display:flex;flex-direction:column;gap:8px;">${mindmapHTML}</div>

      <h3 style="font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.04em;color:var(--color-text-faint);margin:var(--sp-6) 0 var(--sp-3);">🎯 Luật suy luận — khi gặp chữ Hán mới</h3>
      <div>${rulesHTML}</div>

      <h3 style="font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.04em;color:var(--color-text-faint);margin:var(--sp-6) 0 var(--sp-3);">🔍 Bài tập: đoán nghĩa chữ Hán</h3>
      <div>${exercisesHTML}</div>

      <h3 style="font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:.04em;color:var(--color-text-faint);margin:var(--sp-6) 0 var(--sp-3);">📌 Chỉ cần nhớ (đọc trong 1 phút)</h3>
      <ul style="padding-left:20px;color:var(--color-text-soft);">${summaryHTML}</ul>
    </div>
  `;
}

function wireTuduyExercises() {
  container().querySelectorAll("[data-exercise]").forEach((card) => {
    const explainEl = card.querySelector("[data-explain]");
    card.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (card.dataset.answered) return;
        card.dataset.answered = "1";
        const correct = btn.dataset.correct === "true";
        card.querySelectorAll(".quiz-option").forEach((b) => {
          b.disabled = true;
          if (b.dataset.correct === "true") b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        explainEl.classList.add("show");
        if (correct) showToast({ type: "success", title: "Chính xác! 🎉" });
      });
    });
  });
}

// ------------------------------------------------------------------
// DANH SÁCH BỘ THỦ + HÀNH ĐỘNG CỦA CHƯƠNG
// ------------------------------------------------------------------
function renderChapterPage(chuongId) {
  const meta = getChapterMeta(chuongId);
  const radicals = getRadicalsByChapter(chuongId);
  const learnedCount = radicals.filter((r) => radicalStatus(r.id) !== "new").length;
  const allLearned = learnedCount === radicals.length;
  const progress = getLessonProgress()[String(chuongId)];
  const tuduy = getTuduyContent(chuongId);
  const introTip = tuduy?.summary?.[tuduy.summary.length - 1] ?? "";

  const cards = radicals
    .map((r) => {
      const status = radicalStatus(r.id);
      const meta2 = STATUS_META[status];
      return `
      <div class="card radical-card" style="cursor:default;">
        <span class="seal ${status === "mastered" ? "seal-stamped" : ""}">${String(r.id).padStart(3, "0")}</span>
        <a href="#/detail/${r.id}" data-nav class="hanzi" style="display:block;text-decoration:none;color:inherit;">${r.radical}</a>
        <div class="pinyin">${r.pinyin}</div>
        <div class="hanviet">${r.hanviet}</div>
        <div class="meaning">${r.meaning}</div>
        <div style="margin-top:10px;">
          ${
            status === "new"
              ? `<button class="btn btn-outline" style="width:100%;padding:8px;font-size:var(--fs-xs);" data-mark-learned="${r.id}">Đánh dấu đã học</button>`
              : `<span class="badge ${status === "mastered" ? "badge-primary" : "badge-gold"}" style="width:100%;justify-content:center;">${meta2.icon} ${meta2.label}</span>`
          }
        </div>
      </div>`;
    })
    .join("");

  container().innerHTML = `
    <div class="breadcrumb"><a href="#/lotrinh" data-nav>← Lộ trình 60 bộ</a></div>
    <div class="page-header">
      <h1>${meta.icon} Chương ${chuongId}: ${meta.name}</h1>
      <p>${radicals.length} bộ thủ. Học đủ tất cả rồi làm bài kiểm tra cuối chương (${quizCountForChapterSize(radicals.length)} câu, cần ≥${LESSON_PASS_SCORE} điểm) để mở khoá chương tiếp theo.</p>
      ${introTip ? `<div class="memory-tip-box" style="margin-top:var(--sp-3);">${introTip}</div>` : ""}
    </div>

    <div class="radical-grid" style="margin-bottom:var(--sp-5);">${cards}</div>

    <div class="deck-picker" style="margin-bottom:var(--sp-6);">
      <button class="card card-hover deck-card" id="btn-chapter-flashcard" style="flex:1;min-width:200px;text-align:left;">
        <div style="font-size:24px;margin-bottom:6px;">🃏</div>
        <h3>Flashcard</h3>
        <p>Lật thẻ ôn ${radicals.length} bộ của chương này.</p>
      </button>
      <button class="card card-hover deck-card" id="btn-chapter-review" style="flex:1;min-width:200px;text-align:left;">
        <div style="font-size:24px;margin-bottom:6px;">⚡</div>
        <h3>Ôn tập nhanh</h3>
        <p>Trắc nghiệm ngẫu nhiên chỉ trong chương này.</p>
      </button>
    </div>

    <div class="card" style="padding:var(--sp-6);text-align:center;margin-bottom:var(--sp-4);">
      ${
        progress?.completed
          ? `
        <div style="font-size:36px;">🎉</div>
        <h2>Bạn đã hoàn thành chương này!</h2>
        <p>Điểm cao nhất: <strong>${progress.bestScore}/100</strong>. Bạn có thể làm lại bài kiểm tra để ôn luyện thêm.</p>
        <button class="btn btn-primary btn-lg" id="btn-start-lesson-quiz">Làm lại bài kiểm tra</button>
      `
          : allLearned
          ? `
        <h2>Sẵn sàng kiểm tra!</h2>
        <p>Bạn đã học đủ ${radicals.length}/${radicals.length} bộ thủ. Làm bài kiểm tra (${quizCountForChapterSize(radicals.length)} câu) để mở khoá chương tiếp theo.</p>
        <button class="btn btn-primary btn-lg" id="btn-start-lesson-quiz">Bắt đầu làm bài kiểm tra</button>
      `
          : `
        <h2>Còn ${radicals.length - learnedCount} bộ chưa học</h2>
        <p>Hãy đánh dấu "Đã học" cho tất cả ${radicals.length} bộ thủ ở trên trước khi làm bài kiểm tra cuối chương.</p>
        <button class="btn btn-outline btn-lg" disabled>Bắt đầu làm bài kiểm tra</button>
      `
      }
    </div>

    ${renderTuduySection(chuongId)}
  `;

  wireTuduyExercises();

  container().querySelectorAll("[data-mark-learned]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.markLearned);
      markRadicalLearned(id);
      const xpResult = grantXP(XP_REWARDS.LEARN_RADICAL);
      const newBadges = checkAndUnlockBadges();
      showToast({ type: "success", title: `+${XP_REWARDS.LEARN_RADICAL} XP`, message: "Đã đánh dấu đã học!" });
      celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges });
      renderChapterPage(chuongId);
    });
  });

  document.getElementById("btn-start-lesson-quiz")?.addEventListener("click", () => startChapterQuiz(chuongId, radicals));
  document.getElementById("btn-chapter-flashcard")?.addEventListener("click", () => {
    const ids = radicals.filter((r) => radicalStatus(r.id) !== "new").map((r) => r.id);
    if (!ids.length) { showToast({ type: "info", title: "Chưa có bộ nào đã học trong chương này" }); return; }
    sessionStorage.setItem(PENDING_DECK_KEY, JSON.stringify(ids));
    window.location.hash = "#/flashcard";
  });
  document.getElementById("btn-chapter-review")?.addEventListener("click", () => startChapterQuiz(chuongId, radicals, true));
}

// ------------------------------------------------------------------
// BÀI KIỂM TRA CUỐI CHƯƠNG
// ------------------------------------------------------------------
function startChapterQuiz(chuongId, radicals, isPracticeOnly = false) {
  const count = isPracticeOnly ? Math.min(10, radicals.length * 2) : quizCountForChapterSize(radicals.length);
  const questions = generateQuiz(radicals, count, QUESTION_TYPES.map((t) => t.key), getAllRadicals());

  container().innerHTML = `<div class="breadcrumb" style="margin-bottom:var(--sp-4);"><span>${isPracticeOnly ? "Ôn tập nhanh" : "Bài kiểm tra cuối"} Chương ${chuongId}</span></div>`;
  const quizBox = document.createElement("div");
  container().appendChild(quizBox);

  runQuiz(quizBox, questions, (result) =>
    isPracticeOnly ? finishPracticeQuiz(chuongId, radicals, result) : finishChapterQuiz(chuongId, radicals, result)
  );
}

function finishPracticeQuiz(chuongId, radicals, result) {
  result.log.forEach(({ q, earned }) => {
    if (q.radical) recordAnswer(q.radical.id, earned > 0);
    else if (q.mode === "matching" && earned === q.points) q.pairs.forEach((p) => recordAnswer(p.id, true));
  });
  const percent = result.total ? Math.round((result.score / result.total) * 100) : 0;
  const xpResult = grantXP(result.score * XP_REWARDS.QUIZ_CORRECT);
  const newBadges = checkAndUnlockBadges();
  if (percent >= 80) fireConfetti(70);

  container().innerHTML = `
    <div class="card quiz-result">
      <h2>Kết quả ôn tập nhanh</h2>
      <div class="score-ring" style="--pct:${percent};"><span>${percent}%</span></div>
      <p>Bạn đạt <strong>${result.score}/${result.total}</strong> điểm.</p>
      <div class="hero-actions" style="justify-content:center;">
        <button class="btn btn-primary" id="btn-back-chapter">Quay lại chương</button>
      </div>
    </div>`;
  document.getElementById("btn-back-chapter").addEventListener("click", () => renderChapterPage(chuongId));
  setTimeout(() => celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges }), 400);
}

function finishChapterQuiz(chuongId, radicals, result) {
  const percent = result.total ? Math.round((result.score / result.total) * 100) : 0;

  result.log.forEach(({ q, earned }) => {
    if (q.mode === "matching") {
      if (earned === q.points) q.pairs.forEach((p) => recordAnswer(p.id, true));
    } else if (q.radical) {
      recordAnswer(q.radical.id, earned > 0);
    }
  });

  const { passed } = recordLessonQuizResult(chuongId, percent);
  const xpResult = grantXP(result.score * XP_REWARDS.QUIZ_CORRECT + (percent === 100 ? XP_REWARDS.QUIZ_PERFECT_BONUS : 0));
  const newBadges = checkAndUnlockBadges();

  if (passed) fireConfetti(120);

  container().innerHTML = `
    <div class="card quiz-result">
      <h2>${passed ? "🎉 Chúc mừng! Đã mở khoá chương tiếp theo" : "Chưa đạt yêu cầu"}</h2>
      <div class="score-ring" style="--pct:${percent};"><span>${percent}đ</span></div>
      <p>Bạn đạt <strong>${result.score}/${result.total}</strong> điểm (cần ≥${LESSON_PASS_SCORE}đ để mở khoá).</p>
      ${
        passed
          ? `<div class="hero-actions" style="justify-content:center;">
               <a href="#/lotrinh" data-nav class="btn btn-primary">Về Lộ trình 60 bộ</a>
               ${chuongId < TOTAL_CHAPTERS ? `<a href="#/baihoc/${chuongId + 1}" data-nav class="btn btn-outline">Học chương tiếp theo →</a>` : ""}
             </div>`
          : `<p style="color:var(--color-accent);">Hãy ôn tập lại mục 🧠 Tư duy bộ thủ và các bộ thủ trong chương này rồi làm lại bài kiểm tra.</p>
             <div class="hero-actions" style="justify-content:center;">
               <button class="btn btn-primary" id="btn-retry-lesson-quiz">Làm lại bài kiểm tra</button>
               <a href="#/flashcard" data-nav class="btn btn-outline">Ôn tập bằng Flashcard</a>
             </div>`
      }
    </div>
  `;

  document.getElementById("btn-retry-lesson-quiz")?.addEventListener("click", () => startChapterQuiz(chuongId, radicals));

  setTimeout(() => celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges }), 500);
}

export async function init(param) {
  const chuongId = Number(param);

  if (!chuongId || chuongId < 1 || chuongId > TOTAL_CHAPTERS) {
    container().innerHTML = `<div class="empty-state"><p>Chương không hợp lệ. <a href="#/lotrinh" data-nav style="color:var(--color-primary);font-weight:700;">Quay lại lộ trình</a></p></div>`;
    return;
  }
  if (!isLessonUnlocked(chuongId)) {
    container().innerHTML = `
      <div class="empty-state">
        <p>🔒 Chương ${chuongId} chưa được mở khoá. Hãy hoàn thành các chương trước đó với điểm ≥${LESSON_PASS_SCORE}.</p>
        <a href="#/lotrinh" data-nav style="color:var(--color-primary);font-weight:700;">Quay lại lộ trình</a>
      </div>`;
    return;
  }

  renderChapterPage(chuongId);
}

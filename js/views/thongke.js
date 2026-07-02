// ==========================================================================
// VIEWS/THONGKE.JS — Thống kê tổng hợp + Thành tích + Luyện tập hằng ngày
// ==========================================================================
import { getAllRadicals, getRadicalsByIds } from "../data.js";
import {
  getOverallStats, getLearnedIds, getDailyReviewSet, markDailyReviewComplete,
  getQuizHistoryV2, getReviewHistory,
} from "../storageV2.js";
import { computeLevel, BADGES, grantXP, XP_REWARDS, checkAndUnlockBadges } from "../xpEngine.js";
import { getProgress } from "../storage.js";
import { generateQuiz, QUESTION_TYPES } from "../quizEngine.js";
import { runQuiz } from "../components/quizRunner.js";
import { celebrateIfNeeded } from "../ui.js";
import { fireConfetti } from "../confetti.js";
import { showToast } from "../toast.js";

const container = () => document.getElementById("thongke-content");

const BADGE_ICON_PATHS = {
  seedling: `<path d="M12 22V12"/><path d="M12 12C6 12 4 8 4 4c6 0 8 3 8 8Z"/><path d="M12 12c6 0 8-4 8-8-6 0-8 3-8 8Z"/>`,
  book: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>`,
  flame: `<path d="M12 2c1 3-2 4-2 7a4 4 0 0 0 8 0c1.5 1.5 2 3.5 2 5.5A8 8 0 1 1 8 6.5C9.5 5 10.5 4 12 2Z"/>`,
  medal: `<circle cx="12" cy="15" r="6"/><path d="m9 10-3-7M15 10l3-7M9 15l1.5 1.5L15 13"/>`,
  crown: `<path d="m2 18 2-11 5 5 3-7 3 7 5-5 2 11Z"/><path d="M2 22h20"/>`,
  "calendar-star": `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m12 13 1.2 2.4 2.6.4-1.9 1.9.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.9 2.6-.4Z"/>`,
  target: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,
  sword: `<path d="m14.5 3.5 6 6L12 18l-4-1-1-4Z"/><path d="M2 22l6-6"/>`,
  star: `<path d="m12 2 3 7 7 1-5 5 1.5 7L12 18l-6.5 4L7 15 2 10l7-1Z"/>`,
};

function estimateStudyMinutes() {
  const quizCount = getQuizHistoryV2().length;
  const reviewCount = getReviewHistory().length;
  const learnedCount = getLearnedIds().length;
  return quizCount * 3 + reviewCount * 4 + learnedCount * 1;
}

function renderOverview() {
  const total = getAllRadicals().length || 214;
  const stats = getOverallStats(total);
  const { level } = computeLevel(getProgress().xp);
  const minutes = estimateStudyMinutes();
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  const cards = [
    { label: "Đã học", value: stats.learned, icon: "🟡" },
    { label: "Thành thạo", value: stats.mastered, icon: "🟢" },
    { label: "Chưa học", value: stats.notLearned, icon: "⭕" },
    { label: "Điểm trung bình", value: `${stats.avgScore}%`, icon: "📊" },
    { label: "Chuỗi học", value: `${stats.current} ngày`, icon: "🔥" },
    { label: "Câu đúng", value: stats.correct, icon: "✅" },
    { label: "Câu sai", value: stats.wrong, icon: "❌" },
    { label: "Thời gian học (ước tính)", value: `${hours}g ${mins}p`, icon: "⏱️" },
  ];

  return `
    <div class="home-stats" style="grid-template-columns:repeat(4,1fr);margin-bottom:var(--sp-5);">
      ${cards.map((c) => `
        <div class="card stat-card">
          <div style="font-size:20px;margin-bottom:6px;">${c.icon}</div>
          <span class="stat-value">${c.value}</span>
          <span class="stat-label">${c.label}</span>
        </div>`).join("")}
    </div>

    <div class="card" style="padding:var(--sp-5);margin-bottom:var(--sp-6);">
      <div class="section-title-row" style="margin-bottom:var(--sp-3);">
        <h2 style="font-size:var(--fs-md);margin:0;">Tiến độ tổng thể (Cấp độ ${level})</h2>
        <span class="mono" style="font-weight:700;color:var(--color-primary);">${stats.progressPercent}%</span>
      </div>
      <div class="progress-bar"><div class="progress-bar-fill" style="width:${stats.progressPercent}%"></div></div>
      <div style="font-size:var(--fs-xs);color:var(--color-text-faint);margin-top:6px;">${stats.learned}/${stats.total} bộ thủ đã học · Kỷ lục chuỗi: ${stats.longest} ngày</div>
    </div>
  `;
}

function renderChart() {
  const entries = [...getQuizHistoryV2(), ...getReviewHistory()];
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const count = entries.filter((e) => (e.date || "").slice(0, 10) === key).length;
    days.push({ label: d.getDate(), count });
  }
  const max = Math.max(1, ...days.map((d) => d.count));

  return `
    <div class="card chart-card" style="margin-bottom:var(--sp-6);">
      <h3 style="font-size:var(--fs-md);margin:0;">Hoạt động 14 ngày gần nhất</h3>
      <div class="mini-chart">
        ${days.map((d) => `
          <div class="bar-col">
            <div class="bar" style="height:${d.count ? Math.max(8, (d.count / max) * 100) : 8}%; background:${d.count ? "var(--color-primary)" : "var(--color-border-strong)"};"></div>
            <span class="bar-label">${d.label}</span>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderBadges() {
  const progress = getProgress();
  const cards = BADGES.map((b) => {
    const unlocked = b.check(progress);
    return `
      <div class="card badge-card ${unlocked ? "unlocked" : ""}">
        <div class="badge-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${BADGE_ICON_PATHS[b.icon] ?? BADGE_ICON_PATHS.star}</svg>
        </div>
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
      </div>`;
  }).join("");

  return `
    <div class="section-title-row"><h2>Thành tích</h2></div>
    <div class="badge-grid" style="margin-bottom:var(--sp-6);">${cards}</div>`;
}

function renderDailyPractice() {
  const learnedIds = getLearnedIds();
  if (!learnedIds.length) return "";
  const daily = getDailyReviewSet(learnedIds, 10);

  return `
    <div class="card" style="padding:var(--sp-6);text-align:center;margin-bottom:var(--sp-6);" id="daily-practice-box">
      <div style="font-size:32px;">${daily.completed ? "✅" : "🎯"}</div>
      <h2>Luyện tập hằng ngày</h2>
      <p>${daily.completed
        ? "Bạn đã hoàn thành luyện tập hôm nay — quay lại vào ngày mai để giữ chuỗi streak!"
        : `${daily.radicalIds.length} câu hỏi ngẫu nhiên từ các bộ đã học. Hoàn thành để tăng chuỗi ngày học của bạn.`}</p>
      ${daily.completed
        ? `<span class="badge badge-primary">🔥 Đã hoàn thành hôm nay</span>`
        : `<button class="btn btn-primary btn-lg" id="btn-start-daily">Bắt đầu luyện tập</button>`}
    </div>`;
}

function wireDailyPractice() {
  document.getElementById("btn-start-daily")?.addEventListener("click", () => {
    const learnedIds = getLearnedIds();
    const daily = getDailyReviewSet(learnedIds, 10);
    const pool = getRadicalsByIds(daily.radicalIds);
    const questions = generateQuiz(pool, pool.length, QUESTION_TYPES.map((t) => t.key));

    const box = document.getElementById("daily-practice-box");
    box.innerHTML = "";
    runQuiz(box, questions, (result) => {
      markDailyReviewComplete();
      const percent = result.total ? Math.round((result.score / result.total) * 100) : 0;
      fireConfetti(80);
      const xpResult = grantXP(result.score * XP_REWARDS.QUIZ_CORRECT + XP_REWARDS.DAILY_FIRST_ACTION);
      const newBadges = checkAndUnlockBadges();

      box.innerHTML = `
        <div class="quiz-result" style="padding:0;">
          <h2>🔥 Đã hoàn thành luyện tập hôm nay!</h2>
          <div class="score-ring" style="--pct:${percent};"><span>${percent}%</span></div>
          <p>Streak của bạn đã tăng thêm 1 ngày. Hẹn gặp lại ngày mai!</p>
        </div>`;
      showToast({ type: "success", title: "Streak +1", message: "Giữ vững chuỗi ngày học nhé!" });
      setTimeout(() => celebrateIfNeeded({ leveledUp: xpResult.leveledUp, level: xpResult.level, newBadges }), 400);
      setTimeout(init, 2500); // vẽ lại toàn trang để cập nhật số liệu mới nhất
    });
  });
}

export async function init() {
  container().innerHTML = `
    ${renderDailyPractice()}
    ${renderOverview()}
    ${renderChart()}
    ${renderBadges()}
  `;
  wireDailyPractice();
}

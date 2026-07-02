// ==========================================================================
// XPENGINE.JS — Quy đổi XP <-> Level, định nghĩa và kiểm tra huy hiệu
// ==========================================================================
import { getProgress, addXP as storageAddXP, unlockBadge, getLearnedCount } from "./storage.js";
import { getCommonRadicals } from "./data.js";

function learnedRadicalIdsV2() {
  try {
    return Object.keys(JSON.parse(localStorage.getItem("learnedRadicals") || "{}")).map(Number);
  } catch {
    return [];
  }
}
function lessonProgressV2() {
  try {
    return JSON.parse(localStorage.getItem("lessonProgress") || "{}");
  } catch {
    return {};
  }
}

// Điểm XP thưởng cho từng hành động — chỉnh ở đây để cân bằng game hoá.
export const XP_REWARDS = {
  LEARN_RADICAL: 10,      // đánh dấu "đã nhớ" một bộ thủ trong flashcard
  QUIZ_CORRECT: 8,         // mỗi câu trả lời đúng trong quiz
  QUIZ_PERFECT_BONUS: 40,  // thưởng thêm nếu đạt điểm tuyệt đối
  DAILY_FIRST_ACTION: 15,  // thưởng cho hoạt động học đầu tiên trong ngày
};

/** Ngưỡng XP cần để LÊN đến level (index 0 = level 1, không cần XP). */
function xpThresholdForLevel(level) {
  // Độ khó tăng dần: level càng cao càng cần nhiều XP hơn cho mỗi cấp.
  return Math.round(100 * level + 25 * level * (level - 1));
}

export function computeLevel(xp) {
  let level = 1;
  while (xp >= xpThresholdForLevel(level)) level++;
  const prevThreshold = level === 1 ? 0 : xpThresholdForLevel(level - 1);
  const nextThreshold = xpThresholdForLevel(level);
  const xpIntoLevel = xp - prevThreshold;
  const xpNeeded = nextThreshold - prevThreshold;
  return {
    level,
    xpIntoLevel,
    xpNeeded,
    percent: Math.min(100, Math.round((xpIntoLevel / xpNeeded) * 100)),
  };
}

/**
 * Cộng XP và trả về thông tin để UI hiển thị (có lên cấp hay không).
 * @param {number} amount
 */
export function grantXP(amount) {
  const before = computeLevel(getProgress().xp);
  const newXp = storageAddXP(amount);
  const after = computeLevel(newXp);
  return {
    xpGained: amount,
    totalXp: newXp,
    leveledUp: after.level > before.level,
    level: after.level,
  };
}

// ---------------------------------------------------------------------
// HUY HIỆU THÀNH TỰU
// ---------------------------------------------------------------------
export const BADGES = [
  { id: "first_step", title: "🌱 Bộ thủ đầu tiên", desc: "Học xong bộ thủ đầu tiên", icon: "seedling", check: (p) => getLearnedCount() >= 1 },
  { id: "lesson1_complete", title: "📖 Hoàn thành Bài 1", desc: "Vượt qua bài kiểm tra cuối Bài 1", icon: "book",
    check: () => Boolean(lessonProgressV2()["1"]?.completed) },
  { id: "ten_radicals", title: "Nhập môn", desc: "Hoàn thành 10 bộ thủ", icon: "book", check: () => getLearnedCount() >= 10 },
  { id: "fifty_radicals", title: "Kiên trì", desc: "Hoàn thành 50 bộ thủ", icon: "flame", check: () => getLearnedCount() >= 50 },
  { id: "common60_complete", title: "🥇 Hoàn thành 60 bộ", desc: "Học xong toàn bộ 60 bộ thủ thông dụng", icon: "medal",
    check: () => {
      const learned = new Set(learnedRadicalIdsV2());
      const common = getCommonRadicals();
      return common.length > 0 && common.every((r) => learned.has(r.id));
    } },
  { id: "hundred_radicals", title: "Học giả", desc: "Hoàn thành 100 bộ thủ", icon: "medal", check: () => getLearnedCount() >= 100 },
  { id: "all_radicals", title: "👑 Hoàn thành 214 bộ", desc: "Hoàn thành toàn bộ 214 bộ thủ", icon: "crown", check: () => getLearnedCount() >= 214 },
  { id: "streak_7", title: "🔥 Học liên tiếp 7 ngày", desc: "Học liên tục 7 ngày", icon: "flame", check: (p) => p.streak >= 7 },
  { id: "streak_30", title: "Chuỗi 30 ngày", desc: "Học liên tục 30 ngày", icon: "calendar-star", check: (p) => p.streak >= 30 },
  { id: "quiz_perfect", title: "Điểm tuyệt đối", desc: "Đạt 100% trong một bài kiểm tra", icon: "target", check: (p) => p.perfectQuizzes >= 1 },
  { id: "quiz_veteran", title: "Chiến binh Quiz", desc: "Hoàn thành 10 bài kiểm tra", icon: "sword", check: (p) => p.quizzesTaken >= 10 },
  { id: "level_5", title: "Cấp độ 5", desc: "Đạt cấp độ 5", icon: "star", check: (p) => computeLevel(p.xp).level >= 5 },
];

/** Kiểm tra toàn bộ badge, mở khoá cái nào đủ điều kiện, trả về mảng vừa mở mới. */
export function checkAndUnlockBadges() {
  const p = getProgress();
  const newlyUnlocked = [];
  for (const badge of BADGES) {
    if (p.badges.includes(badge.id)) continue;
    if (badge.check(p)) {
      unlockBadge(badge.id);
      newlyUnlocked.push(badge);
    }
  }
  return newlyUnlocked;
}

// ==========================================================================
// STORAGEV2.JS — Lớp lưu trữ cho hệ thống Lộ trình 60 bộ + trạng thái 3 cấp.
// Dùng ĐÚNG tên key theo yêu cầu (không prefix) để dễ tra cứu/debug:
//   learnedRadicals, masteredRadicals, dailyReview, quizHistory,
//   reviewHistory, streak, lessonProgress, unlockedLessons, favoriteRadicals
//
// Module này KHÔNG đụng tới các key cũ (radicals214_*) — chỉ ĐỌC chúng một
// lần duy nhất để di chuyển (migrate) dữ liệu sang schema mới, đảm bảo
// người dùng cũ không mất XP/streak/yêu thích/tiến độ đã có.
// ==========================================================================
import * as legacy from "./storage.js";
import { getRadicalsByChapter, TOTAL_CHAPTERS } from "./data.js";

export const KEYS = {
  LEARNED: "learnedRadicals",
  MASTERED: "masteredRadicals",
  DAILY_REVIEW: "dailyReview",
  QUIZ_HISTORY: "quizHistory",
  REVIEW_HISTORY: "reviewHistory",
  STREAK: "streak",
  LESSON_PROGRESS: "lessonProgress",
  UNLOCKED_LESSONS: "unlockedLessons",
  FAVORITES: "favoriteRadicals",
};
const MIGRATION_FLAG = "radicals214_v2_migrated";

// Ngưỡng để một bộ thủ được coi là "Thành thạo" (mục VII trong yêu cầu)
const MASTERY_MIN_CORRECT = 5;
const MASTERY_MIN_ACCURACY = 0.9;
// Ngưỡng điểm để mở khoá bài tiếp theo (mục VI)
export const LESSON_PASS_SCORE = 80;

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    return { ...structuredClone(fallback), ...JSON.parse(raw) };
  } catch (e) {
    console.error(`Lỗi đọc key "${key}", dùng mặc định:`, e);
    return structuredClone(fallback);
  }
}
function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  return value;
}

// ---------------------------------------------------------------------
// LEARNED RADICALS — trạng thái ⭕ Chưa học -> 🟡 Đã học
// Cấu trúc: { [id]: { learnedAt, correctCount, totalCount } }
// ---------------------------------------------------------------------
export function getLearnedMap() {
  return readJSON(KEYS.LEARNED, {});
}
function saveLearnedMap(map) {
  return writeJSON(KEYS.LEARNED, map);
}

export function isRadicalLearned(id) {
  return Boolean(getLearnedMap()[id]);
}

/** Đánh dấu "Đã học" — chỉ thêm mới nếu chưa có, không ghi đè thống kê đúng/sai đã tích luỹ. */
export function markRadicalLearned(id) {
  const map = getLearnedMap();
  if (map[id]) return map[id];
  map[id] = { learnedAt: new Date().toISOString(), correctCount: 0, totalCount: 0 };
  saveLearnedMap(map);
  recordStudyToday();
  return map[id];
}

export function getLearnedIds() {
  return Object.keys(getLearnedMap()).map(Number);
}

// ---------------------------------------------------------------------
// MASTERED RADICALS — trạng thái 🟢 Thành thạo
// ---------------------------------------------------------------------
export function getMasteredIds() {
  return readJSON(KEYS.MASTERED, { ids: [] }).ids;
}
function saveMasteredIds(ids) {
  return writeJSON(KEYS.MASTERED, { ids: Array.from(new Set(ids)) });
}

/**
 * Ghi nhận 1 lượt trả lời cho một bộ thủ (chỉ áp dụng cho bộ ĐÃ HỌC — theo
 * yêu cầu "không kiểm tra kiến thức chưa học" nên hàm này bỏ qua nếu bộ
 * chưa có trong learnedRadicals). Sau đó tự tính lại có đạt Thành thạo không.
 */
export function recordAnswer(id, isCorrect) {
  const map = getLearnedMap();
  const entry = map[id];
  if (!entry) return; // bộ chưa học -> không tính vào ngân hàng thống kê

  entry.totalCount += 1;
  if (isCorrect) entry.correctCount += 1;
  saveLearnedMap(map);
  recomputeMasteryFor(id, entry);
}

function recomputeMasteryFor(id, entry) {
  const accuracy = entry.totalCount ? entry.correctCount / entry.totalCount : 0;
  const qualifies = entry.correctCount >= MASTERY_MIN_CORRECT && accuracy >= MASTERY_MIN_ACCURACY;
  const mastered = new Set(getMasteredIds());
  if (qualifies) mastered.add(Number(id));
  else mastered.delete(Number(id)); // sai nhiều -> rớt hạng về "Đã học"
  saveMasteredIds(Array.from(mastered));
}

/** ⭕ chưa học | 🟡 đã học | 🟢 thành thạo */
export function getRadicalStatus(id) {
  if (getMasteredIds().includes(Number(id))) return "mastered";
  if (isRadicalLearned(id)) return "learning";
  return "new";
}

// ---------------------------------------------------------------------
// YÊU THÍCH
// ---------------------------------------------------------------------
// ---------------------------------------------------------------------
// YÊU THÍCH — nguồn sự thật vẫn là legacy storage.js (đã gắn UI sẵn ở
// list/detail/trang chủ); ở đây chỉ đọc/ghi mirror vào key "favoriteRadicals"
// theo đúng tên yêu cầu, đảm bảo luôn đồng bộ 100% với nguồn thật.
// ---------------------------------------------------------------------
export function getFavoriteIds() {
  return legacy.getProgress().favorites;
}
export function toggleFavoriteV2(id) {
  const active = legacy.toggleFavorite(id);
  writeJSON(KEYS.FAVORITES, { ids: legacy.getProgress().favorites });
  return active;
}

// ---------------------------------------------------------------------
// STREAK (chuỗi ngày học)
// ---------------------------------------------------------------------
export function getStreakInfo() {
  return readJSON(KEYS.STREAK, { current: 0, longest: 0, lastStudyDate: null });
}
export function recordStudyToday() {
  const s = getStreakInfo();
  const today = todayStr();
  if (s.lastStudyDate === today) return s;

  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;

  s.current = s.lastStudyDate === yStr ? s.current + 1 : 1;
  s.longest = Math.max(s.longest, s.current);
  s.lastStudyDate = today;
  return writeJSON(KEYS.STREAK, s);
}

// ---------------------------------------------------------------------
// LESSON PROGRESS — Lộ trình 60 bộ (6 bài x 10 bộ)
// ---------------------------------------------------------------------
export function getLessonProgress() {
  return readJSON(KEYS.LESSON_PROGRESS, {});
}
export function getUnlockedLessons() {
  const raw = readJSON(KEYS.UNLOCKED_LESSONS, { ids: [1] });
  return raw.ids.length ? raw.ids : [1]; // Bài 1 luôn mở
}
export function isLessonUnlocked(lessonNumber) {
  return getUnlockedLessons().includes(Number(lessonNumber));
}

/** Ghi kết quả bài kiểm tra cuối bài học; đạt >= 80 điểm thì mở khoá bài tiếp theo. */
export function recordLessonQuizResult(lessonNumber, scorePercent) {
  const progress = getLessonProgress();
  const key = String(lessonNumber);
  const prev = progress[key] ?? { completed: false, bestScore: 0, attempts: 0 };
  prev.attempts += 1;
  prev.bestScore = Math.max(prev.bestScore, scorePercent);
  const passed = scorePercent >= LESSON_PASS_SCORE;
  if (passed) prev.completed = true;
  progress[key] = prev;
  writeJSON(KEYS.LESSON_PROGRESS, progress);

  if (passed) {
    const unlocked = new Set(getUnlockedLessons());
    const next = Number(lessonNumber) + 1;
    if (next <= TOTAL_CHAPTERS) unlocked.add(next);
    writeJSON(KEYS.UNLOCKED_LESSONS, { ids: Array.from(unlocked) });
  }
  return { passed, prev };
}

// ---------------------------------------------------------------------
// ÔN TẬP HẰNG NGÀY (dailyReview)
// ---------------------------------------------------------------------
function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Lấy (hoặc sinh mới nếu sang ngày) bộ 10 câu ôn tập hằng ngày — chỉ từ bộ đã học. */
export function getDailyReviewSet(learnedIds, size = 10) {
  const today = todayStr();
  const cached = readJSON(KEYS.DAILY_REVIEW, { date: null, radicalIds: [], completed: false });
  if (cached.date === today && cached.radicalIds.length) return cached;

  const pool = shuffleArr(learnedIds).slice(0, Math.min(size, learnedIds.length));
  const fresh = { date: today, radicalIds: pool, completed: false };
  writeJSON(KEYS.DAILY_REVIEW, fresh);
  return fresh;
}
export function markDailyReviewComplete() {
  const cached = readJSON(KEYS.DAILY_REVIEW, { date: todayStr(), radicalIds: [], completed: false });
  cached.completed = true;
  writeJSON(KEYS.DAILY_REVIEW, cached);
  recordStudyToday();
  return cached;
}

// ---------------------------------------------------------------------
// LỊCH SỬ QUIZ / ÔN TẬP
// ---------------------------------------------------------------------
export function addQuizHistoryEntry(entry) {
  const list = readJSONArray(KEYS.QUIZ_HISTORY);
  list.push({ ...entry, date: new Date().toISOString() });
  writeJSON(KEYS.QUIZ_HISTORY, list.slice(-100));
  return list;
}
export function getQuizHistoryV2() {
  return readJSONArray(KEYS.QUIZ_HISTORY);
}
export function addReviewHistoryEntry(entry) {
  const list = readJSONArray(KEYS.REVIEW_HISTORY);
  list.push({ ...entry, date: new Date().toISOString() });
  writeJSON(KEYS.REVIEW_HISTORY, list.slice(-100));
  return list;
}
export function getReviewHistory() {
  return readJSONArray(KEYS.REVIEW_HISTORY);
}
function readJSONArray(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------
// DI CHUYỂN DỮ LIỆU CŨ (chạy 1 lần duy nhất, an toàn — không xoá dữ liệu cũ)
// ---------------------------------------------------------------------
export function migrateLegacyDataIfNeeded() {
  if (localStorage.getItem(MIGRATION_FLAG)) return;

  const old = legacy.getProgress();
  const map = getLearnedMap();
  const masteredSet = new Set(getMasteredIds());

  // Bộ nào cũ đã đánh dấu "known" -> coi như Đã học VÀ Thành thạo luôn,
  // để người dùng không bị mất tiến độ / phải học lại từ đầu.
  Object.entries(old.learned || {}).forEach(([id, info]) => {
    const numId = Number(id);
    if (!map[numId]) {
      map[numId] = {
        learnedAt: info.lastReview || new Date().toISOString(),
        correctCount: info.status === "known" ? 5 : 1,
        totalCount: info.status === "known" ? 5 : 2,
      };
    }
    if (info.status === "known") masteredSet.add(numId);
  });
  saveLearnedMap(map);
  saveMasteredIds(Array.from(masteredSet));

  // Yêu thích
  if (old.favorites?.length) writeJSON(KEYS.FAVORITES, { ids: old.favorites });

  // Streak
  if (old.streak || old.longestStreak) {
    writeJSON(KEYS.STREAK, {
      current: old.streak || 0,
      longest: old.longestStreak || old.streak || 0,
      lastStudyDate: old.lastStudyDate || null,
    });
  }

  // Lịch sử quiz cũ -> quizHistory mới (chỉ copy nếu quizHistory mới còn trống)
  const oldQuizHistory = legacy.getQuizHistory();
  if (oldQuizHistory.length && !readJSONArray(KEYS.QUIZ_HISTORY).length) {
    writeJSON(KEYS.QUIZ_HISTORY, oldQuizHistory.map((h) => ({ ...h, scope: "legacy" })));
  }

  // Mở khoá lộ trình 60 bộ dựa trên dữ liệu cũ: nếu người dùng đã "known"
  // đủ 10/10 bộ của 1 bài -> coi như đã hoàn thành bài đó, mở bài kế tiếp.
  const lessonProgress = getLessonProgress();
  const unlocked = new Set(getUnlockedLessons());
  for (let chuong = 1; chuong <= TOTAL_CHAPTERS; chuong++) {
    const radicals = getRadicalsByChapter(chuong);
    if (!radicals.length) continue;
    const allKnown = radicals.every((r) => old.learned?.[r.id]?.status === "known");
    if (allKnown) {
      lessonProgress[String(chuong)] = { completed: true, bestScore: 100, attempts: 1 };
      const next = chuong + 1;
      if (next <= TOTAL_CHAPTERS) unlocked.add(next);
    }
  }
  writeJSON(KEYS.LESSON_PROGRESS, lessonProgress);
  writeJSON(KEYS.UNLOCKED_LESSONS, { ids: Array.from(unlocked) });

  localStorage.setItem(MIGRATION_FLAG, "1");
  console.info("[bothu214] Đã di chuyển dữ liệu cũ sang schema Lộ trình 60 bộ.");
}

// ---------------------------------------------------------------------
// THỐNG KÊ TỔNG HỢP (dùng cho trang Thống kê ở Phần F)
// ---------------------------------------------------------------------
export function getOverallStats(totalRadicals) {
  const learnedCount = getLearnedIds().length;
  const masteredCount = getMasteredIds().length;
  const quizHistory = getQuizHistoryV2();
  const avgScore = quizHistory.length
    ? Math.round(quizHistory.reduce((s, q) => s + (q.total ? (q.score / q.total) * 100 : 0), 0) / quizHistory.length)
    : 0;
  const map = getLearnedMap();
  let correct = 0, wrong = 0;
  Object.values(map).forEach((e) => {
    correct += e.correctCount;
    wrong += e.totalCount - e.correctCount;
  });

  return {
    learned: learnedCount,
    mastered: masteredCount,
    notLearned: Math.max(0, totalRadicals - learnedCount),
    total: totalRadicals,
    avgScore,
    correct,
    wrong,
    progressPercent: totalRadicals ? Math.round((learnedCount / totalRadicals) * 100) : 0,
    ...getStreakInfo(),
  };
}

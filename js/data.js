// ==========================================================================
// DATA.JS — Nạp radicals.json một lần duy nhất và cung cấp các hàm truy vấn.
// ==========================================================================

let cache = null;

export async function loadRadicals() {
  if (cache) return cache;
  const res = await fetch("data/radicals.json");
  if (!res.ok) throw new Error(`Không thể tải radicals.json (${res.status})`);
  cache = await res.json();
  return cache;
}

/** Trả về mảng đã nạp — chỉ gọi sau khi loadRadicals() đã resolve ít nhất 1 lần. */
export function getAllRadicals() {
  return cache ?? [];
}

export function getRadicalById(id) {
  return (cache ?? []).find((r) => r.id === Number(id));
}

export function getRadicalsByIds(ids) {
  const set = new Set(ids.map(Number));
  return (cache ?? []).filter((r) => set.has(r.id));
}

/** Tìm kiếm theo chữ Hán, pinyin, Hán Việt hoặc nghĩa (không phân biệt hoa/thường, dấu). */
export function searchRadicals(query) {
  if (!query || !query.trim()) return cache ?? [];
  const q = normalize(query);
  return (cache ?? []).filter((r) =>
    normalize(r.radical).includes(q) ||
    normalize(r.pinyin).includes(q) ||
    normalize(r.hanviet).includes(q) ||
    normalize(r.meaning).includes(q) ||
    String(r.id) === q
  );
}

export function normalize(str) {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // bỏ dấu tiếng Việt/pinyin để tìm kiếm linh hoạt
}

export const THEME_LABELS = {
  "con-nguoi": "Con người",
  "dong-vat": "Động vật",
  "thuc-vat": "Thực vật",
  "thien-nhien": "Thiên nhiên",
  "do-vat-phuong-tien": "Đồ vật & phương tiện",
  "ngon-ngu-am-thanh": "Ngôn ngữ & âm thanh",
  "khac": "Khác",
};

export function getAllThemes() {
  const set = new Set();
  (cache ?? []).forEach((r) => r.themes.forEach((t) => set.add(t)));
  return Array.from(set);
}

export function getAllStrokeCounts() {
  const set = new Set((cache ?? []).map((r) => r.strokes));
  return Array.from(set).sort((a, b) => a - b);
}

// ---------------------------------------------------------------------
// LỘ TRÌNH 60 BỘ THỦ THÔNG DỤNG (6 bài x 10 bộ) — bổ sung, không đổi API cũ
// ---------------------------------------------------------------------
export const TOTAL_LESSONS = 6;
export const RADICALS_PER_LESSON = 10;
export const COMMON_RADICALS_TOTAL = 60;

/** 60 bộ thủ thông dụng, sắp xếp theo commonRank (1 -> 60), không theo thứ tự Khang Hi. */
export function getCommonRadicals() {
  return (cache ?? [])
    .filter((r) => r.commonRank != null)
    .sort((a, b) => a.commonRank - b.commonRank);
}

/** Trả về đúng 10 bộ thủ của một bài học (lessonNumber: 1-6). */
export function getRadicalsByLesson(lessonNumber) {
  return getCommonRadicals().filter((r) => r.lesson === Number(lessonNumber));
}

export function getLessonNumberOfRadical(id) {
  return getRadicalById(id)?.lesson ?? null;
}

// ---------------------------------------------------------------------
// 11 CHƯƠNG CHỦ ĐỀ (thay thế lộ trình 6 bài tuyến tính cũ) — bổ sung, không
// đổi API cũ ở trên (getCommonRadicals/getRadicalsByLesson vẫn hoạt động
// bình thường cho nơi nào còn dùng).
// ---------------------------------------------------------------------
let chapterCache = null;
export const TOTAL_CHAPTERS = 11;

export async function loadChapters() {
  if (chapterCache) return chapterCache;
  const res = await fetch("data/chapters.json");
  if (!res.ok) throw new Error(`Không thể tải chapters.json (${res.status})`);
  chapterCache = await res.json();
  return chapterCache;
}

export function getChapters() {
  return chapterCache ?? [];
}

export function getChapterMeta(chuongId) {
  return (chapterCache ?? []).find((c) => c.id === Number(chuongId));
}

/** Các bộ thủ của 1 chương, đã sắp theo đúng thứ tự sư phạm (chuongOrder). */
export function getRadicalsByChapter(chuongId) {
  return (cache ?? [])
    .filter((r) => r.chuong === Number(chuongId))
    .sort((a, b) => a.chuongOrder - b.chuongOrder);
}

export function getChapterNumberOfRadical(id) {
  return getRadicalById(id)?.chuong ?? null;
}


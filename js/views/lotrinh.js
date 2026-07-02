// ==========================================================================
// VIEWS/LOTRINH.JS — Danh sách 11 chương chủ đề trong Lộ trình 60 bộ thông dụng
// ==========================================================================
import { getRadicalsByChapter, getChapters, TOTAL_CHAPTERS } from "../data.js";
import { getLearnedIds, getMasteredIds, isLessonUnlocked, getLessonProgress } from "../storageV2.js";

const container = () => document.getElementById("lotrinh-content");

function chapterCardHTML(meta) {
  const radicals = getRadicalsByChapter(meta.id);
  const learnedIds = new Set(getLearnedIds());
  const masteredIds = new Set(getMasteredIds());
  const learnedCount = radicals.filter((r) => learnedIds.has(r.id)).length;
  const masteredCount = radicals.filter((r) => masteredIds.has(r.id)).length;

  const unlocked = isLessonUnlocked(meta.id);
  const progress = getLessonProgress()[String(meta.id)];
  const completed = Boolean(progress?.completed);
  const previewChars = radicals.slice(0, 6).map((r) => r.radical).join(" ");

  let statusBadge = "";
  if (completed) statusBadge = `<span class="badge badge-primary">✓ Hoàn thành · ${progress.bestScore}đ</span>`;
  else if (unlocked) statusBadge = `<span class="badge badge-gold">Đang học · ${learnedCount}/${radicals.length}</span>`;
  else statusBadge = `<span class="badge">🔒 Khoá</span>`;

  return `
    <div class="card ${unlocked ? "card-hover" : ""} deck-card" data-chuong="${meta.id}"
         style="${unlocked ? "cursor:pointer;" : "opacity:.55;cursor:not-allowed;"}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          <div style="font-size:var(--fs-xs);font-weight:700;color:var(--color-text-faint);text-transform:uppercase;letter-spacing:.04em;">Chương ${meta.id}</div>
          <h3 style="margin:4px 0;">${meta.icon} ${meta.name}</h3>
        </div>
        ${statusBadge}
      </div>
      <div class="hanzi" style="font-size:var(--fs-xl);margin:8px 0;color:${unlocked ? "var(--color-text)" : "var(--color-text-faint)"};">
        ${unlocked ? previewChars : "🔒 🔒 🔒 🔒 🔒"}
      </div>
      <div class="progress-bar"><div class="progress-bar-fill" style="width:${(learnedCount / radicals.length) * 100}%"></div></div>
      <div style="font-size:var(--fs-xs);color:var(--color-text-faint);margin-top:6px;">
        ${radicals.length} bộ thủ · Đã học ${learnedCount}/${radicals.length} · Thành thạo ${masteredCount}/${radicals.length}
      </div>
    </div>`;
}

export async function init() {
  const chapters = getChapters();
  const cards = chapters.map(chapterCardHTML).join("");

  container().innerHTML = `
    <div class="breadcrumb"><a href="#/hoc" data-nav>← Học bộ thủ</a></div>
    <div class="card" style="padding:var(--sp-5);margin-bottom:var(--sp-5);">
      <p style="margin:0;">60 bộ thủ thông dụng được chia thành <strong>${TOTAL_CHAPTERS} chương theo chủ đề</strong> (không đều số lượng) để bạn dễ liên tưởng và ghi nhớ — thay vì học theo thứ tự ngẫu nhiên. Hoàn thành bài kiểm tra mỗi chương (≥80 điểm) để mở khoá chương tiếp theo.</p>
    </div>
    <div class="deck-picker" style="flex-wrap:wrap;">${cards}</div>
  `;

  container()
    .querySelectorAll("[data-chuong]")
    .forEach((el) => {
      const chuongId = Number(el.dataset.chuong);
      if (!isLessonUnlocked(chuongId)) return;
      el.addEventListener("click", () => { window.location.hash = `#/baihoc/${chuongId}`; });
    });
}

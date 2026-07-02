// ==========================================================================
// VIEWS/HOC.JS — Trang hub "Học bộ thủ": chọn chế độ học
// ==========================================================================
import { getCommonRadicals } from "../data.js";
import { getLearnedIds, getMasteredIds, getLessonProgress } from "../storageV2.js";
import { TOTAL_CHAPTERS } from "../data.js";

const container = () => document.getElementById("hoc-content");

export async function init() {
  const commonIds = new Set(getCommonRadicals().map((r) => r.id));
  const learnedIds = getLearnedIds();
  const masteredIds = getMasteredIds();

  const learned60 = learnedIds.filter((id) => commonIds.has(id)).length;
  const lessonProgress = getLessonProgress();
  const completedLessons = Object.values(lessonProgress).filter((l) => l.completed).length;

  const learned214 = learnedIds.length;

  container().innerHTML = `
    <div class="deck-picker">
      <a href="#/lotrinh" data-nav class="card card-hover deck-card" style="flex:1;min-width:260px;">
        <div style="font-size:32px;margin-bottom:8px;">⭐</div>
        <h3>Lộ trình 60 bộ thủ thông dụng</h3>
        <p>11 chương theo chủ đề (Con người, Nhà cửa, Thiên nhiên, Động vật...) — học có hệ thống, mở khoá dần từng chương. Có mục 🧠 Tư duy bộ thủ giúp suy luận chữ Hán mới.</p>
        <div class="progress-bar" style="margin-top:12px;"><div class="progress-bar-fill" style="width:${Math.round((learned60 / 60) * 100)}%"></div></div>
        <div style="font-size:var(--fs-xs);color:var(--color-text-faint);margin-top:6px;">
          Đã học ${learned60}/60 bộ · Hoàn thành ${completedLessons}/${TOTAL_CHAPTERS} chương
        </div>
      </a>

      <a href="#/list" data-nav class="card card-hover deck-card" style="flex:1;min-width:260px;">
        <div style="font-size:32px;margin-bottom:8px;">📚</div>
        <h3>Toàn bộ 214 bộ thủ</h3>
        <p>Duyệt tự do toàn bộ 214 bộ thủ Khang Hi, tìm kiếm và lọc theo số nét, chủ đề — phù hợp để tra cứu hoặc học nâng cao.</p>
        <div class="progress-bar" style="margin-top:12px;"><div class="progress-bar-fill" style="width:${Math.round((learned214 / 214) * 100)}%"></div></div>
        <div style="font-size:var(--fs-xs);color:var(--color-text-faint);margin-top:6px;">
          Đã học ${learned214}/214 bộ · Thành thạo ${masteredIds.length} bộ
        </div>
      </a>
    </div>

    <div class="card" style="padding:var(--sp-5);margin-top:var(--sp-5);">
      <h3 style="font-size:var(--fs-md);margin-bottom:8px;">💡 Nên học theo lộ trình nào?</h3>
      <p style="margin:0;">Nếu bạn mới bắt đầu, hãy chọn <strong>Lộ trình 60 bộ thủ thông dụng</strong> — được chia thành 11 chương THEO CHỦ ĐỀ (Con người, Nhà cửa, Thiên nhiên, Động vật, Nông nghiệp, Vật liệu, Di chuyển, Sinh hoạt, Sức khỏe, Dễ nhầm lẫn...) để bạn dễ liên tưởng và ghi nhớ, có mục <strong>🧠 Tư duy bộ thủ</strong> giúp bạn hiểu quy luật thay vì học thuộc lòng, cùng bài kiểm tra cuối mỗi chương để đảm bảo bạn thực sự nhớ trước khi học tiếp. Sau khi hoàn thành, bạn có thể khám phá <strong>toàn bộ 214 bộ thủ</strong> Khang Hi.</p>
    </div>
  `;
}

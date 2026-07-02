// ==========================================================================
// QUIZENGINE.JS — Sinh câu hỏi trắc nghiệm dùng chung cho toàn bộ hệ thống
// Kiểm tra: bài kiểm tra cuối bài học, kiểm tra hằng ngày, kiểm tra 60/214 bộ.
//
// Mỗi câu hỏi trả về dạng chuẩn:
//   { type, points, radical|null, prompt, mode: 'choice'|'matching',
//     options?: [{label, sub?, correct}], pairs?: [...], explanation }
// ==========================================================================
import { getAllRadicals } from "./data.js";

export const QUESTION_TYPES = [
  { key: "bothu-nghia", label: "Bộ thủ → Nghĩa" },
  { key: "nghia-bothu", label: "Nghĩa → Bộ thủ" },
  { key: "bothu-hanviet", label: "Bộ thủ → Hán Việt" },
  { key: "hanviet-bothu", label: "Hán Việt → Bộ thủ" },
  { key: "pinyin-bothu", label: "Pinyin → Bộ thủ" },
  { key: "bothu-pinyin", label: "Bộ thủ → Pinyin" },
  { key: "hinh-bothu", label: "Hình → Bộ thủ" },
  { key: "bothu-hinh", label: "Bộ thủ → Hình" },
  { key: "chuhan-bothu", label: "Chữ Hán → Bộ thủ" },
  { key: "ghep-cap", label: "Ghép cặp" },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function sample(arr, n) { return shuffle(arr).slice(0, n); }

/** Lấy n bộ thủ khác biệt (theo key) làm phương án nhiễu, không trùng đáp án đúng. */
function distractorsBy(pool, target, n, keyFn) {
  const targetVal = keyFn(target);
  const seen = new Set([targetVal]);
  const result = [];
  for (const r of shuffle(pool)) {
    if (r.id === target.id) continue;
    const val = keyFn(r);
    if (seen.has(val)) continue;
    seen.add(val);
    result.push(r);
    if (result.length >= n) break;
  }
  return result;
}

/**
 * Sinh 1 câu hỏi cho `target` (bộ thủ cần hỏi), lấy phương án nhiễu từ `pool`.
 * @param {string} type một trong QUESTION_TYPES.key (trừ "ghep-cap")
 */
export function generateSingleQuestion(type, target, pool) {
  switch (type) {
    case "bothu-nghia": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.meaning);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.meaning, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: true,
        prompt: "Bộ thủ này có nghĩa là gì?", options,
        explanation: `${target.radical} (${target.pinyin}) — ${target.hanviet}: nghĩa là "${target.meaning}".` };
    }
    case "nghia-bothu": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.id);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.radical, sub: o.pinyin, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: false,
        prompt: `Đâu là bộ thủ có nghĩa "${target.meaning}"?`, options,
        explanation: `Đáp án đúng là ${target.radical} (${target.hanviet}).` };
    }
    case "bothu-hanviet": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.hanviet);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.hanviet, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: true,
        prompt: "Âm Hán Việt của bộ thủ này là gì?", options,
        explanation: `${target.radical} đọc là "${target.hanviet}" (${target.pinyin}).` };
    }
    case "hanviet-bothu": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.id);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.radical, sub: o.pinyin, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: false,
        prompt: `Đâu là bộ thủ có âm Hán Việt "${target.hanviet}"?`, options,
        explanation: `Đáp án đúng là ${target.radical} (${target.hanviet}).` };
    }
    case "pinyin-bothu": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.id);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.radical, sub: o.hanviet, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: false,
        prompt: `Đâu là bộ thủ có pinyin "${target.pinyin}"?`, options,
        explanation: `Đáp án đúng là ${target.radical} (${target.pinyin}).` };
    }
    case "bothu-pinyin": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.pinyin);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.pinyin, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: true,
        prompt: "Pinyin của bộ thủ này là gì?", options,
        explanation: `${target.radical} có pinyin là "${target.pinyin}".` };
    }
    case "hinh-bothu": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.hanviet);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: `${o.hanviet} · ${o.meaning}`, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: true, bigHanzi: true,
        prompt: "Quan sát hình dạng bộ thủ — đây là bộ nào?", options,
        explanation: `Đây là bộ ${target.radical} — ${target.hanviet} (${target.meaning}).` };
    }
    case "bothu-hinh": {
      const distractors = distractorsBy(pool, target, 3, (r) => r.id);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.radical, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: false,
        prompt: `Đâu là hình dạng đúng của bộ thủ "${target.hanviet}" (${target.meaning})?`, options,
        explanation: `Hình dạng đúng là ${target.radical}.` };
    }
    case "chuhan-bothu": {
      if (!target.examples?.length) return generateSingleQuestion("bothu-hanviet", target, pool); // dự phòng nếu chưa có ví dụ
      const ex = target.examples[Math.floor(Math.random() * target.examples.length)];
      const distractors = distractorsBy(pool, target, 3, (r) => r.id);
      const options = shuffle([target, ...distractors]).map((o) => ({ label: o.radical, sub: o.hanviet, correct: o.id === target.id }));
      return { type, points: 1, radical: target, mode: "choice", showHanzi: false,
        prompt: `Chữ "${ex.char}" (${ex.pinyin}: ${ex.meaning}) chứa bộ thủ nào?`, options,
        explanation: `Chữ "${ex.char}" chứa bộ ${target.radical} (${target.hanviet}).` };
    }
    default:
      return generateSingleQuestion("bothu-nghia", target, pool);
  }
}

/** Câu hỏi ghép cặp: 4 bộ thủ lấy từ `groupPool`, ghép đúng với nghĩa. */
export function generateMatchingQuestion(groupPool) {
  const group = sample(groupPool, Math.min(4, groupPool.length));
  const pairs = group.map((r) => ({ id: r.id, radical: r.radical, meaning: r.meaning }));
  return {
    type: "ghep-cap", points: pairs.length, radical: null, mode: "matching",
    prompt: "Ghép mỗi bộ thủ với đúng nghĩa của nó:",
    pairs,
    leftOrder: shuffle(pairs.map((p) => p.id)),
    rightOrder: shuffle(pairs.map((p) => p.id)),
    explanation: `Đáp án: ${pairs.map((p) => `${p.radical} = ${p.meaning}`).join(" · ")}`,
  };
}

/**
 * Sinh bộ câu hỏi kiểm tra.
 * @param {Array} targetPool  các bộ thủ SẼ ĐƯỢC HỎI (vd 10 bộ vừa học trong 1 bài)
 * @param {number} count      số câu hỏi
 * @param {string[]} allowedTypes  danh sách type được phép (mặc định: tất cả)
 * @param {Array} distractorPool  nguồn phương án nhiễu (mặc định: toàn bộ 214 bộ, để luôn đủ đáp án nhiễu)
 */
export function generateQuiz(targetPool, count, allowedTypes = QUESTION_TYPES.map((t) => t.key), distractorPool = null) {
  const fullPool = distractorPool ?? getAllRadicals();
  const targets = shuffle(targetPool);
  const questions = [];

  for (let i = 0; i < count; i++) {
    const type = allowedTypes[Math.floor(Math.random() * allowedTypes.length)];
    if (type === "ghep-cap") {
      questions.push(generateMatchingQuestion(targetPool.length >= 4 ? targetPool : fullPool));
    } else {
      const target = targets[i % targets.length];
      questions.push(generateSingleQuestion(type, target, fullPool));
    }
  }
  return questions;
}

export function scoreToPercent(score, total) {
  return total ? Math.round((score / total) * 100) : 0;
}

/**
 * Số câu kiểm tra cuối chương tỉ lệ theo số bộ thủ trong chương, theo đúng
 * mốc yêu cầu: 6 bộ → ~10 câu · 10 bộ → ~15 câu · 12-15 bộ → ~20 câu.
 */
export function quizCountForChapterSize(n) {
  return Math.max(8, Math.round((n * 4) / 3 + 2));
}

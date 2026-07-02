// ==========================================================================
// VIEWS/FLASHCARD.JS — Luyện ghi nhớ bằng thẻ lật hai mặt
// Theo yêu cầu mục III: CHỈ lấy các bộ thủ ĐÃ HỌC (không hiện bộ chưa học).
// ==========================================================================
import { getAllRadicals, getRadicalsByIds } from "../data.js";
import { grantXP, XP_REWARDS, checkAndUnlockBadges, computeLevel } from "../xpEngine.js";
import { getProgress, markLearned as legacyMarkLearned } from "../storage.js";
import { getLearnedIds, getMasteredIds, markRadicalLearned, recordAnswer } from "../storageV2.js";
import { celebrateIfNeeded } from "../ui.js";
import { fireConfetti } from "../confetti.js";
import { showToast } from "../toast.js";

const container = () => document.getElementById("flashcard-content");
const PENDING_DECK_KEY = "radicals214_pendingDeck"; // dùng bởi trang Ôn tập để tự khởi động phiên

/** Trạng thái phiên luyện tập hiện tại (reset mỗi lần chọn bộ mới). */
const session = {
  deck: [],       // mảng object bộ thủ
  index: 0,
  flipped: false,
  remembered: 0,
  forgotten: 0,
  xpEarned: 0,
  badges: [],
  leveledUp: false,
  level: 1,
};

let keyHandler = null;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ------------------------------------------------------------------
// MÀN CHỌN BỘ THẺ
// ------------------------------------------------------------------
function renderDeckPicker() {
  const learnedIds = getLearnedIds();
  const masteredIds = new Set(getMasteredIds());
  const favIds = getProgress().favorites.filter((id) => learnedIds.includes(id));
  const notMasteredIds = learnedIds.filter((id) => !masteredIds.has(id));

  const decks = [
    { key: "all", title: "Tất cả bộ đã học", desc: `${learnedIds.length} bộ`, ids: learnedIds, icon: "🀄" },
    { key: "notmastered", title: "Chưa thành thạo", desc: `${notMasteredIds.length} bộ cần ôn thêm`, ids: notMasteredIds, icon: "🟡" },
    { key: "favorites", title: "Bộ yêu thích", desc: `${favIds.length} bộ đã đánh dấu ★`, ids: favIds, icon: "★" },
  ];

  if (!learnedIds.length) {
    container().innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
        <p>Bạn chưa học bộ thủ nào. Hãy vào <a href="#/hoc" data-nav style="color:var(--color-primary);font-weight:700;">Học bộ thủ</a> để bắt đầu trước khi luyện Flashcard.</p>
      </div>`;
    return;
  }

  container().innerHTML = `
    <div class="deck-picker">
      ${decks
        .map(
          (d) => `
        <div class="card card-hover deck-card ${d.ids.length === 0 ? "empty-state" : ""}" data-deck="${d.key}" style="${d.ids.length === 0 ? "opacity:.55;cursor:not-allowed;" : ""}">
          <div style="font-size:28px;margin-bottom:8px;">${d.icon}</div>
          <h3>${d.title}</h3>
          <p>${d.desc}</p>
        </div>`
        )
        .join("")}
    </div>
    <div class="card" style="padding:var(--sp-5);text-align:center;color:var(--color-text-faint);font-size:var(--fs-sm);">
      💡 Mẹo: bấm vào thẻ để lật, dùng phím <strong>Space</strong> để lật và phím <strong>←</strong> / <strong>→</strong> để đánh dấu chưa nhớ / đã nhớ.
    </div>
  `;

  container()
    .querySelectorAll("[data-deck]")
    .forEach((el) => {
      el.addEventListener("click", () => {
        const key = el.dataset.deck;
        const deck = decks.find((d) => d.key === key);
        if (!deck.ids.length) {
          showToast({ type: "info", title: "Bộ này chưa có thẻ nào" });
          return;
        }
        startSession(getRadicalsByIds(deck.ids));
      });
    });
}

// ------------------------------------------------------------------
// PHIÊN LUYỆN TẬP
// ------------------------------------------------------------------
function startSession(pool) {
  session.deck = shuffle(pool);
  session.index = 0;
  session.flipped = false;
  session.remembered = 0;
  session.forgotten = 0;
  session.xpEarned = 0;
  session.badges = [];
  session.leveledUp = false;
  session.level = computeLevel(getProgress().xp).level;

  renderStage();
  attachKeyHandler();
}

function currentCard() {
  return session.deck[session.index];
}

function renderStage() {
  const total = session.deck.length;
  const percent = Math.round((session.index / total) * 100);
  const radical = currentCard();

  container().innerHTML = `
    <div class="flash-toolbar">
      <div class="flash-progress-track">
        <div class="progress-bar"><div class="progress-bar-fill" style="width:${percent}%"></div></div>
      </div>
      <span class="mono" style="font-weight:700;">${session.index + 1}/${total}</span>
      <button class="btn-icon" id="btn-shuffle-deck" title="Xáo trộn phần còn lại" aria-label="Xáo trộn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 4 4 4-4 4"/><path d="M2 8h6.5a4 4 0 0 1 3.5 2"/><path d="m18 20 4-4-4-4"/><path d="M2 16h6.5a4 4 0 0 0 3.5-2"/><path d="M14.5 10 22 8M14.5 14 22 16"/></svg>
      </button>
      <button class="btn-icon" id="btn-exit-deck" title="Thoát" aria-label="Thoát luyện tập">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>

    <div class="flash-stage">
      <div class="flashcard-scene">
        <div class="flashcard" id="flashcard-el">
          <div class="flash-face flash-face-front">
            <span class="hint">Bấm để lật thẻ</span>
            <div class="hanzi">${radical.radical}</div>
            <span class="badge badge-primary">${radical.strokes} nét</span>
          </div>
          <div class="flash-face flash-face-back">
            <span class="hint">Đáp án</span>
            <span class="detail-pinyin mono">${radical.pinyin}</span>
            <div class="hanviet-big">${radical.hanviet}</div>
            <div class="meaning">${radical.meaning}</div>
          </div>
        </div>
      </div>

      <div class="flash-actions">
        <button class="btn btn-forget" id="btn-forget">✕ Chưa nhớ</button>
        <button class="btn btn-remember" id="btn-remember">✓ Đã nhớ</button>
      </div>
    </div>
  `;

  const cardEl = document.getElementById("flashcard-el");
  cardEl.addEventListener("click", flipCard);

  document.getElementById("btn-forget").addEventListener("click", () => markCard(false));
  document.getElementById("btn-remember").addEventListener("click", () => markCard(true));
  document.getElementById("btn-shuffle-deck").addEventListener("click", () => {
    const rest = session.deck.slice(session.index + 1);
    session.deck = session.deck.slice(0, session.index + 1).concat(shuffle(rest));
    showToast({ type: "info", title: "Đã xáo trộn các thẻ còn lại" });
  });
  document.getElementById("btn-exit-deck").addEventListener("click", () => {
    detachKeyHandler();
    renderDeckPicker();
  });
}

function flipCard() {
  session.flipped = !session.flipped;
  document.getElementById("flashcard-el")?.classList.toggle("flipped", session.flipped);
}

function markCard(remembered) {
  const radical = currentCard();
  legacyMarkLearned(radical.id, remembered ? "known" : "learning");
  markRadicalLearned(radical.id); // đảm bảo có trong learnedRadicals (an toàn nếu vào từ link ngoài)
  recordAnswer(radical.id, remembered); // nuôi engine tính "Thành thạo"

  const xpAmt = remembered ? XP_REWARDS.LEARN_RADICAL : 2;
  const xpResult = grantXP(xpAmt);
  session.xpEarned += xpAmt;
  if (xpResult.leveledUp) { session.leveledUp = true; session.level = xpResult.level; }

  const newBadges = checkAndUnlockBadges();
  session.badges.push(...newBadges);

  if (remembered) session.remembered++;
  else session.forgotten++;

  session.index++;
  session.flipped = false;

  if (session.index >= session.deck.length) {
    detachKeyHandler();
    renderComplete();
  } else {
    renderStage();
  }
}

function attachKeyHandler() {
  detachKeyHandler();
  keyHandler = (e) => {
    if (e.code === "Space") { e.preventDefault(); flipCard(); }
    else if (e.code === "ArrowRight") markCard(true);
    else if (e.code === "ArrowLeft") markCard(false);
  };
  document.addEventListener("keydown", keyHandler);
}
function detachKeyHandler() {
  if (keyHandler) document.removeEventListener("keydown", keyHandler);
  keyHandler = null;
}

// ------------------------------------------------------------------
// MÀN HOÀN THÀNH
// ------------------------------------------------------------------
function renderComplete() {
  const total = session.deck.length;
  fireConfetti(120);

  container().innerHTML = `
    <div class="card flash-complete">
      <div style="font-size:48px;">🎉</div>
      <h2>Hoàn thành bộ thẻ!</h2>
      <p>Bạn vừa ôn qua <strong>${total}</strong> bộ thủ.</p>
      <div class="big-num">+${session.xpEarned} XP</div>
      <div class="icon-row" style="justify-content:center;gap:24px;margin:20px 0;">
        <span class="badge badge-primary">✓ Đã nhớ: ${session.remembered}</span>
        <span class="badge badge-accent">✕ Chưa nhớ: ${session.forgotten}</span>
      </div>
      <div class="hero-actions" style="justify-content:center;">
        ${session.forgotten > 0 ? `<button class="btn btn-outline" id="btn-retry-forgotten">Ôn lại ${session.forgotten} thẻ chưa nhớ</button>` : ""}
        <button class="btn btn-primary" id="btn-back-to-decks">Chọn bộ khác</button>
      </div>
    </div>
  `;

  document.getElementById("btn-back-to-decks").addEventListener("click", renderDeckPicker);
  document.getElementById("btn-retry-forgotten")?.addEventListener("click", () => {
    const attemptedIds = session.deck.map((r) => r.id);
    const progress = getProgress();
    const retryPool = getAllRadicals().filter(
      (r) => attemptedIds.includes(r.id) && progress.learned[r.id]?.status !== "known"
    );
    if (retryPool.length) startSession(retryPool);
    else renderDeckPicker();
  });

  // Hiện modal lên cấp / huy hiệu (nếu có) sau khi màn hoàn thành đã hiển thị.
  setTimeout(() => {
    const uniqueBadges = Array.from(new Map(session.badges.map((b) => [b.id, b])).values());
    celebrateIfNeeded({ leveledUp: session.leveledUp, level: session.level, newBadges: uniqueBadges });
  }, 500);
}

export async function init() {
  detachKeyHandler();
  const pendingRaw = sessionStorage.getItem(PENDING_DECK_KEY);
  if (pendingRaw) {
    sessionStorage.removeItem(PENDING_DECK_KEY);
    try {
      const ids = JSON.parse(pendingRaw);
      if (Array.isArray(ids) && ids.length) {
        startSession(getRadicalsByIds(ids));
        return;
      }
    } catch { /* rơi xuống hiển thị màn chọn bộ như bình thường */ }
  }
  renderDeckPicker();
}

# 部首214 — Uy Học Bộ Thủ

Ứng dụng web học 214 bộ thủ Khang Hi (Kangxi Radicals), xây dựng thuần
HTML5 · CSS3 · JavaScript ES6 (không framework). Dữ liệu bộ thủ đọc từ
`data/radicals.json`, tiến độ học lưu tại `localStorage` của trình duyệt.

## 🆕🆕 Lộ trình 60 bộ theo CHỦ ĐỀ (bản nâng cấp mới nhất) + Hệ "Tư duy bộ thủ"

Thay vì chia 60 bộ thành 6 bài x 10 bộ theo thứ tự cứng nhắc, lộ trình giờ chia
thành **11 chương theo chủ đề** (số lượng không đều, ưu tiên tính logic/liên
tưởng) — dữ liệu 214 bộ thủ và mọi chức năng khác **không đổi**:

| Chương | Chủ đề | Số bộ |
|---|---|---|
| 1 | 👤 Con người và cơ thể | 7 |
| 2 | 🏠 Nhà cửa và không gian | 5 |
| 3 | 🌿 Thiên nhiên và thời tiết | 7 |
| 4 | 🐄 Động vật | 5 |
| 5 | 🌾 Nông nghiệp và thực vật | 5 |
| 6 | 💰 Vật liệu và tài sản | 4 |
| 7 | 🚶 Di chuyển và đường sá | 4 |
| 8 | 👕 Sinh hoạt và trang phục | 3 |
| 9 | ❤️ Sức khỏe và cơ thể | 6 |
| 10 | 🔄 Các bộ thủ dễ nhầm lẫn | 8 |
| 11 | 📚 Các bộ thủ còn lại | 6 |

Dữ liệu chương lưu ở `data/chapters.json` + field `chuong`/`chuongOrder` bổ
sung trong `data/radicals.json` (field `commonRank`/`lesson` cũ vẫn giữ
nguyên, không xoá). Số câu kiểm tra cuối mỗi chương tỉ lệ theo số bộ
(`quizCountForChapterSize()` trong `js/quizEngine.js`): 6 bộ→~10 câu, 10 bộ→~15
câu, 12–15 bộ→~20 câu.

**Mỗi chương gồm**: giới thiệu chủ đề, danh sách bộ thủ (đánh dấu đã học),
Flashcard riêng, Ôn tập nhanh riêng, bài kiểm tra cuối chương (≥80đ mở khoá
chương tiếp), và mục mới **🧠 Tư duy bộ thủ** (`js/data/tuduy.js`) gồm:
liên tưởng theo nhóm bộ thủ, sơ đồ tư duy, luật suy luận "Nếu thấy X → Y",
bài tập đoán nghĩa chữ Hán tương tác, và tổng kết 5–10 gạch đầu dòng đọc
trong 1 phút — giúp người học suy luận chữ mới thay vì học thuộc lòng.



Ứng dụng giờ có 2 chế độ học song song, **không xoá dữ liệu/giao diện cũ**:

- **Trang chủ** (`#/home`) — 4 khối lớn: 📚 Học bộ thủ · 📖 Ôn tập · 📝 Kiểm tra · 📊 Thống kê
- **📚 Học bộ thủ** (`#/hoc`) — chọn giữa:
  - **⭐ Lộ trình 60 bộ thông dụng** (`#/lotrinh` → `#/baihoc/:chuongId`) — 11 chương theo chủ đề (xem bảng bên trên), chương sau chỉ mở khoá khi làm bài kiểm tra cuối chương đạt ≥80 điểm
  - **Toàn bộ 214 bộ** (`#/list`) — trang danh sách gốc, giữ nguyên
- **📖 Ôn tập** (`#/ontap`) — Flashcard / Ôn tập nhanh (10-20 câu ngẫu nhiên) / Ôn bộ chưa thành thạo — **chỉ lấy từ bộ đã học**
- **📝 Kiểm tra** (`#/kiemtra`) — Kiểm tra hằng ngày (chỉ bộ đã học) / Kiểm tra 60 bộ / Kiểm tra 214 bộ (mỗi loại có lựa chọn A. toàn bộ hoặc B. chỉ bộ đã học)
- **📊 Thống kê** (`#/thongke`) — đã học/thành thạo/chưa học, điểm TB, streak, đúng/sai, thời gian học ước tính, biểu đồ 14 ngày, huy hiệu, **Luyện tập hằng ngày** (10 câu/ngày, tăng streak)

### Trạng thái 3 cấp
⭕ **Chưa học** → 🟡 **Đã học** (bấm "Đánh dấu đã học") → 🟢 **Thành thạo** (tự động khi trả lời đúng ≥5 lần và tỉ lệ đúng ≥90%; tự rớt hạng nếu sai nhiều). Bộ thủ **chưa học sẽ không xuất hiện** trong Ôn tập / Kiểm tra hằng ngày.

### Bài kiểm tra cuối bài (bắt buộc)
Sau khi học đủ 10/10 bộ của 1 bài, phải làm bài kiểm tra 10 câu (9 dạng câu hỏi + ghép cặp, sinh ngẫu nhiên bằng `js/quizEngine.js`), đạt ≥80 điểm mới mở khoá bài kế tiếp. Dưới 80 điểm → hiển thị gợi ý ôn tập lại và làm lại bài kiểm tra.

### Không mất dữ liệu cũ
`js/storageV2.js` chứa hàm `migrateLegacyDataIfNeeded()` tự động chạy 1 lần khi mở app, chuyển toàn bộ XP/streak/yêu thích/tiến độ đã học từ schema cũ sang schema mới mà **không xoá key cũ**.

## Ý tưởng thiết kế

Chủ đề **"con dấu triện thư pháp"**: nền giấy dó ấm (`#F7F5EF`) / mực đêm
(`#0E1712` ở Dark Mode), điểm nhấn xanh lá ngọc bích `#1F7A4D`, đỏ son `#C0392B`
gợi dấu triện. Chữ Hán lớn dùng `Noto Serif SC`, giao diện dùng `Be Vietnam Pro`,
pinyin/số liệu dùng `JetBrains Mono`.

Thứ tự nét chữ hiển thị bằng thư viện **Hanzi Writer** (CDN, chạy phía trình
duyệt người dùng).

## Cấu trúc thư mục

```
radicals-app/
├── index.html
├── css/
│   ├── variables.css / base.css / components.css
│   ├── layout.css / views.css / animations.css / responsive.css
├── js/
│   ├── app.js                # Khởi động, đăng ký toàn bộ route
│   ├── router.js              # Hash-based SPA router
│   ├── data.js                 # Nạp radicals.json + truy vấn 60 bộ/bài học
│   ├── storage.js              # Schema cũ (tương thích ngược)
│   ├── storageV2.js            # Schema mới: learnedRadicals, masteredRadicals,
│   │                            # dailyReview, quizHistory, reviewHistory, streak,
│   │                            # lessonProgress, unlockedLessons, favoriteRadicals
│   ├── xpEngine.js             # XP, level, huy hiệu thành tựu
│   ├── quizEngine.js           # Sinh câu hỏi (9 dạng + ghép cặp) dùng chung
│   ├── toast.js / confetti.js / ui.js / strokeOrder.js
│   ├── components/
│   │   ├── radicalCard.js      # Thẻ bộ thủ (hiển thị 3 cấp trạng thái)
│   │   └── quizRunner.js       # Component chạy 1 phiên kiểm tra dùng chung
│   └── views/
│       ├── home.js  · list.js  · detail.js  · flashcard.js
│       ├── quiz.js  · progress.js  · settings.js   (giữ nguyên, vẫn hoạt động)
│       └── hoc.js · lotrinh.js · baihoc.js · ontap.js · kiemtra.js · thongke.js  (mới)
├── data/
│   └── radicals.json           # 214 bộ, có thêm field commonRank/lesson cho 60 bộ thông dụng
├── scripts/                     # Script tạo/vá dữ liệu (tham khảo, không cần chạy lại)
└── README.md
```

## Cách chạy

Cần server cục bộ (không mở trực tiếp `file://` vì `fetch()` sẽ bị chặn):

```bash
cd radicals-app
python3 -m http.server 8000
# mở http://localhost:8000
```


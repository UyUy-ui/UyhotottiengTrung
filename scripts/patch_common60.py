# -*- coding: utf-8 -*-
"""
Vá thêm 2 field vào data/radicals.json — KHÔNG xoá / sửa field nào đang có:

- commonRank: thứ hạng trong "60 bộ thủ thông dụng" (1-60), null nếu không thuộc nhóm này
- lesson: bài học 1-6 trong Lộ trình 60 bộ (mỗi bài 10 bộ), null nếu không thuộc nhóm này

Danh sách 60 bộ được chọn theo mức độ phổ biến trong tiếng Trung hiện đại / từ vựng HSK
cơ bản, KHÔNG theo thứ tự Khang Hi — sắp xếp thành 6 bài theo lộ trình sư phạm
(nét đơn giản, hình ảnh dễ liên tưởng học trước; bộ trừu tượng/phức tạp học sau).
"""
import json

# Mỗi dòng là 1 bài học (10 bộ / bài), ĐÚNG THỨ TỰ hiển thị trong lộ trình.
LESSONS = [
    # Bài 1 — Nét cơ bản & hình người/vật gần gũi nhất
    [1, 9, 18, 19, 30, 32, 37, 38, 39, 40],
    # Bài 2 — Bộ phận cơ thể & vật dụng thường gặp
    [42, 46, 50, 57, 61, 62, 63, 64, 69, 70],
    # Bài 3 — Thiên nhiên cơ bản (nhật, nguyệt, mộc, thủy, hỏa...)
    [72, 74, 75, 76, 77, 85, 86, 87, 93, 94],
    # Bài 4 — Đồ vật, ruộng đất, thân thể
    [96, 102, 106, 109, 112, 113, 115, 117, 118, 119],
    # Bài 5 — Tơ lụa, động vật, thực vật
    [120, 123, 124, 125, 128, 130, 140, 142, 144, 145],
    # Bài 6 — Ngôn ngữ, phương tiện, kim loại, thời tiết
    [149, 157, 159, 162, 163, 167, 169, 173, 184, 187],
]

rank_map = {}
lesson_map = {}
for lesson_idx, ids in enumerate(LESSONS, start=1):
    assert len(ids) == 10, f"Bài {lesson_idx} phải có đúng 10 bộ"
    for pos, radical_id in enumerate(ids, start=1):
        rank_map[radical_id] = (lesson_idx - 1) * 10 + pos
        lesson_map[radical_id] = lesson_idx

assert len(rank_map) == 60, "Phải có đúng 60 bộ thủ thông dụng, không trùng lặp"

with open("data/radicals.json", encoding="utf-8") as f:
    data = json.load(f)

for entry in data:
    rid = entry["id"]
    entry["commonRank"] = rank_map.get(rid)  # None -> null trong JSON
    entry["lesson"] = lesson_map.get(rid)

with open("data/radicals.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Đã gắn commonRank/lesson cho {len(rank_map)}/{len(data)} bộ thủ.")

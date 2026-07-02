# -*- coding: utf-8 -*-
"""
Vá thêm field `chuong` (1-11) vào data/radicals.json — KHÔNG xoá/sửa field cũ
(commonRank, lesson vẫn giữ nguyên để tương thích ngược, chỉ không còn được
UI sử dụng cho lộ trình mới).

60 bộ thủ thông dụng được phân loại lại theo CHỦ ĐỀ (không theo số lượng đều
nhau) để người học dễ liên tưởng — theo yêu cầu nâng cấp lộ trình học.
"""
import json

CHAPTERS = {
    1: ("Con người và cơ thể", "👤", [9, 10, 38, 39, 61, 64, 157]),
    2: ("Nhà cửa và không gian", "🏠", [40, 169, 63, 53, 27]),
    3: ("Thiên nhiên và thời tiết", "🌿", [72, 74, 46, 85, 86, 75, 173]),
    4: ("Động vật", "🐄", [93, 94, 187, 196, 195]),
    5: ("Nông nghiệp và thực vật", "🌾", [115, 119, 118, 140, 151]),
    6: ("Vật liệu và tài sản", "💰", [167, 96, 154, 112]),
    7: ("Di chuyển và đường sá", "🚶", [162, 60, 159, 144]),
    8: ("Sinh hoạt và trang phục", "👕", [145, 184, 108]),
    9: ("Sức khỏe và cơ thể", "❤️", [188, 130, 143, 128, 109, 30]),
    10: ("Các bộ thủ dễ nhầm lẫn", "🔄", [11, 32, 33, 31, 18, 73, 163, 170]),
    11: ("Các bộ thủ còn lại", "📚", [135, 50, 122, 97, 142, 137]),
}

chuong_map = {}
order_map = {}
for chuong_id, (name, icon, ids) in CHAPTERS.items():
    for pos, radical_id in enumerate(ids, start=1):
        chuong_map[radical_id] = chuong_id
        order_map[radical_id] = pos

all_ids = [i for ids in [v[2] for v in CHAPTERS.values()] for i in ids]
assert len(all_ids) == 60 and len(set(all_ids)) == 60, "Phải đúng 60 bộ, không trùng lặp"

with open("data/radicals.json", encoding="utf-8") as f:
    data = json.load(f)

for entry in data:
    rid = entry["id"]
    entry["chuong"] = chuong_map.get(rid)       # None nếu không thuộc 60 bộ thông dụng
    entry["chuongOrder"] = order_map.get(rid)

with open("data/radicals.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Đã gắn field 'chuong' cho {len(chuong_map)}/{len(data)} bộ thủ.")

# Xuất luôn bảng metadata chương ra 1 file riêng để data.js/JS đọc lại dễ dàng
chapter_meta = [
    {"id": k, "name": v[0], "icon": v[1], "radicalIds": v[2]}
    for k, v in CHAPTERS.items()
]
with open("data/chapters.json", "w", encoding="utf-8") as f:
    json.dump(chapter_meta, f, ensure_ascii=False, indent=2)
print("Đã tạo data/chapters.json")

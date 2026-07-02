// ==========================================================================
// TUDUY.JS — Nội dung "🧠 Tư duy bộ thủ" cho 11 chương chủ đề.
// Mục tiêu: không dạy học thuộc lòng từng bộ thủ riêng lẻ, mà tổng hợp
// thành QUY LUẬT giúp người học suy luận khi gặp chữ Hán mới.
// ==========================================================================

export const TUDUY_CONTENT = {
  1: {
    associations: [
      { radicals: [9, 10], thinkOf: ["Con người", "Nghề nghiệp", "Quan hệ", "Hành động"] },
      { radicals: [61], thinkOf: ["Cảm xúc", "Suy nghĩ", "Tâm trạng", "Tình cảm"] },
      { radicals: [64], thinkOf: ["Cầm", "Nắm", "Làm", "Động tác bằng tay"] },
      { radicals: [38, 39], thinkOf: ["Gia đình", "Giới tính", "Thế hệ", "Con cái"] },
      { radicals: [157], thinkOf: ["Chân", "Đi", "Chạy", "Di chuyển"] },
    ],
    mindmap: [
      { icon: "❤️", label: "Cảm xúc", radicalIds: [61] },
      { icon: "✋", label: "Hành động", radicalIds: [64] },
      { icon: "🦶", label: "Di chuyển", radicalIds: [157] },
      { icon: "👶", label: "Gia đình", radicalIds: [38, 39] },
      { icon: "🧍", label: "Bản thân con người", radicalIds: [9, 10] },
    ],
    rules: [
      { trigger: "忄 / 心 (đứng cạnh hoặc dưới chữ)", meaning: "80% khả năng chữ liên quan đến cảm xúc, tâm trạng, suy nghĩ." },
      { trigger: "扌 / 手", meaning: "Rất có khả năng liên quan đến một động tác/hành động bằng tay." },
      { trigger: "亻 / 人 (đứng cạnh chữ)", meaning: "Thường liên quan đến con người, nghề nghiệp hoặc quan hệ giữa người với người." },
      { trigger: "女", meaning: "Thường liên quan đến phụ nữ, hoặc mang tính chất nhẹ nhàng/gia đình." },
      { trigger: "足 (đứng cạnh chữ)", meaning: "Thường liên quan đến chân, các động tác di chuyển bằng chân." },
    ],
    exercises: [
      { char: "情", pinyin: "qíng", radicalId: 61, correctMeaning: "Cảm xúc", options: ["Cảm xúc", "Động vật", "Nhà cửa", "Kim loại"], explanation: "Bộ 忄 (Tâm) biểu thị cảm xúc — 情 nghĩa là \"tình cảm\"." },
      { char: "打", pinyin: "dǎ", radicalId: 64, correctMeaning: "Động tác bằng tay", options: ["Món ăn", "Động tác bằng tay", "Thời tiết", "Màu sắc"], explanation: "Bộ 扌 (Thủ) biểu thị hành động bằng tay — 打 nghĩa là \"đánh\"." },
      { char: "跑", pinyin: "pǎo", radicalId: 157, correctMeaning: "Di chuyển bằng chân", options: ["Di chuyển bằng chân", "Âm thanh", "Cây cối", "Nước"], explanation: "Bộ 足 (Túc) biểu thị hoạt động của chân — 跑 nghĩa là \"chạy\"." },
    ],
    summary: [
      "亻/人 → con người, nghề nghiệp, quan hệ, hành động của con người.",
      "忄/心 → cảm xúc, suy nghĩ, tâm trạng, tình cảm.",
      "扌/手 → cầm, nắm, làm — mọi động tác thực hiện bằng tay.",
      "足 → chân, đi, chạy, mọi hoạt động di chuyển bằng chân.",
      "女 → phụ nữ, gia đình, tính chất nhẹ nhàng.",
      "子 → con cái, thế hệ sau, trẻ em.",
      "儿 → thường xuất hiện ở đáy chữ, liên quan đến chân người hoặc trẻ nhỏ.",
      "Mẹo: nếu chữ mới có 1 trong các bộ trên, hãy nghĩ ngay đến CON NGƯỜI trước khi tra từ điển.",
    ],
  },

  2: {
    associations: [
      { radicals: [40], thinkOf: ["Mái nhà", "Nơi ở", "Sự che chở", "Không gian trong nhà"] },
      { radicals: [169, 63], thinkOf: ["Cửa", "Lối ra vào", "Ngăn cách trong/ngoài"] },
      { radicals: [53, 27], thinkOf: ["Công trình", "Mái hiên", "Vách núi/đá", "Kiến trúc"] },
    ],
    mindmap: [
      { icon: "🏠", label: "Mái che", radicalIds: [40, 53] },
      { icon: "🚪", label: "Cửa ra vào", radicalIds: [169, 63] },
      { icon: "🪨", label: "Vách đá / nền móng", radicalIds: [27] },
    ],
    rules: [
      { trigger: "宀 (trên đầu chữ)", meaning: "Gần như chắc chắn chữ liên quan đến nhà cửa, mái ấm, gia đình (家, 室, 安...)." },
      { trigger: "門/门", meaning: "Liên quan đến cửa, cổng, lối ra vào, hoặc một không gian được ngăn bởi cửa." },
      { trigger: "广", meaning: "Thường liên quan đến một công trình có mái che rộng (nhà kho, sảnh, tiệm)." },
      { trigger: "厂", meaning: "Gợi ý về vách núi, mỏm đá, hoặc nhà xưởng/công xưởng." },
    ],
    exercises: [
      { char: "家", pinyin: "jiā", radicalId: 40, correctMeaning: "Nhà cửa", options: ["Nhà cửa", "Con vật", "Cảm xúc", "Kim loại"], explanation: "Bộ 宀 (Miên) trên đầu chữ luôn gợi ý về mái nhà — 家 nghĩa là \"nhà\"." },
      { char: "问", pinyin: "wèn", radicalId: 169, correctMeaning: "Liên quan đến cửa/không gian", options: ["Thực vật", "Liên quan đến cửa/không gian", "Thời tiết", "Số đếm"], explanation: "Bộ 門/门 (Môn) gợi ý không gian được ngăn bởi cửa — 问 nghĩa là \"hỏi\" (đứng ở cửa hỏi vào)." },
    ],
    summary: [
      "宀 → mái nhà, luôn đứng trên đầu chữ, gợi ý về nơi ở/gia đình.",
      "門/门 và 戶/户 → cửa, cổng, lối ra vào.",
      "广 → công trình có mái hiên rộng (nhà kho, sảnh lớn).",
      "厂 → vách núi, mỏm đá, hoặc nhà xưởng.",
      "Mẹo: các bộ trong chương này thường nằm trên đầu hoặc bên trái chữ, đóng vai trò như một 'cái khung' bao lấy phần còn lại.",
    ],
  },

  3: {
    associations: [
      { radicals: [72, 74], thinkOf: ["Thời gian", "Ánh sáng", "Chu kỳ ngày/tháng"] },
      { radicals: [85], thinkOf: ["Nước", "Chất lỏng", "Sông hồ", "Ẩm ướt"] },
      { radicals: [86], thinkOf: ["Lửa", "Nhiệt độ", "Nấu nướng", "Cháy nổ"] },
      { radicals: [75], thinkOf: ["Cây cối", "Gỗ", "Đồ vật làm từ gỗ"] },
      { radicals: [46, 173], thinkOf: ["Địa hình", "Thời tiết", "Hiện tượng tự nhiên"] },
    ],
    mindmap: [
      { icon: "☀️", label: "Ánh sáng / thời gian", radicalIds: [72, 74] },
      { icon: "💧", label: "Nước / chất lỏng", radicalIds: [85] },
      { icon: "🔥", label: "Lửa / nhiệt", radicalIds: [86] },
      { icon: "🌳", label: "Cây cối / gỗ", radicalIds: [75] },
      { icon: "⛰️", label: "Địa hình / thời tiết", radicalIds: [46, 173] },
    ],
    rules: [
      { trigger: "氵(3 chấm nước bên trái)", meaning: "Thường liên quan đến nước hoặc chất lỏng (河, 汉, 洗...)." },
      { trigger: "灬 (4 chấm lửa bên dưới) / 火", meaning: "Thường liên quan đến lửa, nhiệt độ cao, hoặc nấu nướng." },
      { trigger: "木 (bên trái hoặc trọn chữ)", meaning: "Thường liên quan đến cây cối hoặc đồ vật làm từ gỗ." },
      { trigger: "日 (bên trái/trên chữ)", meaning: "Thường liên quan đến mặt trời, ánh sáng, hoặc thời gian trong ngày." },
      { trigger: "雨 (trên đầu chữ)", meaning: "Gần như chắc chắn liên quan đến hiện tượng thời tiết (雪, 雷, 雲...)." },
    ],
    exercises: [
      { char: "河", pinyin: "hé", radicalId: 85, correctMeaning: "Nước / chất lỏng", options: ["Nước / chất lỏng", "Lửa", "Con người", "Kim loại"], explanation: "Bộ 氵 (Thủy) bên trái luôn gợi ý về nước — 河 nghĩa là \"con sông\"." },
      { char: "烧", pinyin: "shāo", radicalId: 86, correctMeaning: "Lửa / nhiệt độ", options: ["Cây cối", "Lửa / nhiệt độ", "Cửa nhà", "Cảm xúc"], explanation: "Bộ 火 (Hỏa) gợi ý về lửa — 烧 nghĩa là \"đốt, nung\"." },
      { char: "林", pinyin: "lín", radicalId: 75, correctMeaning: "Cây cối", options: ["Cây cối", "Nước", "Động vật", "Trang phục"], explanation: "Hai chữ 木 ghép lại — 林 nghĩa là \"rừng\"." },
    ],
    summary: [
      "日 / 月 → thời gian, ánh sáng, chu kỳ ngày-tháng.",
      "氵/水 → nước, chất lỏng, sông hồ — luôn để ý 3 chấm bên trái.",
      "火/灬 → lửa, nhiệt độ, nấu nướng.",
      "木 → cây cối, gỗ, đồ vật làm từ gỗ.",
      "山 → núi, địa hình gồ ghề.",
      "雨 → mưa và các hiện tượng thời tiết khác, luôn nằm trên đầu chữ.",
      "Mẹo: đây là nhóm bộ thủ 'tượng hình' rõ nhất — hình dạng bộ thủ gần giống hệt vật thể ngoài đời thật.",
    ],
  },

  4: {
    associations: [
      { radicals: [93, 94], thinkOf: ["Gia súc", "Thú nuôi", "Sức kéo", "Trung thành"] },
      { radicals: [187], thinkOf: ["Tốc độ", "Di chuyển nhanh", "Cưỡi/chở"] },
      { radicals: [196, 195], thinkOf: ["Bay lượn (chim)", "Bơi lội (cá)", "Món ăn từ động vật"] },
    ],
    mindmap: [
      { icon: "🐮", label: "Gia súc / sức kéo", radicalIds: [93] },
      { icon: "🐕", label: "Thú nuôi trung thành", radicalIds: [94] },
      { icon: "🐎", label: "Di chuyển nhanh", radicalIds: [187] },
      { icon: "🐦", label: "Trên trời", radicalIds: [196] },
      { icon: "🐟", label: "Dưới nước", radicalIds: [195] },
    ],
    rules: [
      { trigger: "牛 / 牜", meaning: "Liên quan đến trâu bò, hoặc rộng hơn là gia súc, nông nghiệp." },
      { trigger: "犭(dạng đứng cạnh của 犬)", meaning: "Thường liên quan đến các loài thú 4 chân nói chung (không chỉ riêng chó)." },
      { trigger: "馬/马", meaning: "Liên quan đến ngựa, hoặc mang ý nghĩa tốc độ, sự di chuyển nhanh." },
      { trigger: "鳥/鸟", meaning: "Liên quan đến các loài chim." },
      { trigger: "魚/鱼", meaning: "Liên quan đến cá và các sinh vật dưới nước." },
    ],
    exercises: [
      { char: "骑", pinyin: "qí", radicalId: 187, correctMeaning: "Liên quan đến ngựa / di chuyển", options: ["Liên quan đến ngựa / di chuyển", "Cây cối", "Cảm xúc", "Vật liệu"], explanation: "Bộ 馬/马 (Mã) gợi ý về ngựa hoặc tốc độ — 骑 nghĩa là \"cưỡi\"." },
      { char: "鸡", pinyin: "jī", radicalId: 196, correctMeaning: "Loài chim", options: ["Loài chim", "Loài cá", "Nhà cửa", "Kim loại"], explanation: "Bộ 鳥/鸟 (Điểu) — 鸡 nghĩa là \"con gà\", một loài chim." },
    ],
    summary: [
      "牛/牜 → trâu, bò, gia súc.",
      "犬/犭 → chó và các loài thú 4 chân nói chung.",
      "馬/马 → ngựa, tốc độ, sự di chuyển nhanh.",
      "鳥/鸟 → các loài chim, sinh vật bay trên trời.",
      "魚/鱼 → cá, sinh vật dưới nước.",
      "Mẹo: hầu hết các bộ trong chương này khi đứng riêng đã CHÍNH LÀ tên con vật đó.",
    ],
  },

  5: {
    associations: [
      { radicals: [115, 119], thinkOf: ["Lúa gạo", "Ngũ cốc", "Thức ăn chính"] },
      { radicals: [118], thinkOf: ["Tre trúc", "Đồ dùng làm từ tre (sách, đũa, giỏ)"] },
      { radicals: [140], thinkOf: ["Cỏ cây", "Thực vật nói chung", "Thảo dược"] },
      { radicals: [151], thinkOf: ["Đậu, hạt", "Đồ đựng cổ (nghĩa gốc)"] },
    ],
    mindmap: [
      { icon: "🌾", label: "Lương thực", radicalIds: [115, 119] },
      { icon: "🎍", label: "Tre trúc", radicalIds: [118] },
      { icon: "🌿", label: "Thực vật nói chung", radicalIds: [140] },
      { icon: "🫘", label: "Hạt, đậu", radicalIds: [151] },
    ],
    rules: [
      { trigger: "艹 (trên đầu chữ)", meaning: "Gần như chắc chắn liên quan đến thực vật, cây cỏ, hoa lá." },
      { trigger: "禾", meaning: "Thường liên quan đến lúa, mùa màng, thu hoạch." },
      { trigger: "米", meaning: "Liên quan đến gạo hoặc các hạt ngũ cốc nhỏ." },
      { trigger: "⺮/竹", meaning: "Liên quan đến tre, hoặc đồ vật làm từ tre (sách, đũa, giỏ, bút)." },
    ],
    exercises: [
      { char: "花", pinyin: "huā", radicalId: 140, correctMeaning: "Thực vật", options: ["Thực vật", "Động vật", "Kim loại", "Thời tiết"], explanation: "Bộ 艹 (Thảo) trên đầu chữ — 花 nghĩa là \"hoa\"." },
      { char: "笑", pinyin: "xiào", radicalId: 118, correctMeaning: "Liên quan đến tre / đồ vật từ tre", options: ["Liên quan đến tre / đồ vật từ tre", "Liên quan đến nước", "Liên quan đến lửa", "Liên quan đến cửa"], explanation: "Bộ ⺮ (Trúc) trên đầu — dù nghĩa hiện đại của 笑 là \"cười\", gốc chữ liên quan đến hình ảnh tre uốn cong." },
    ],
    summary: [
      "艹 → cỏ cây, thực vật nói chung — luôn nằm trên đầu chữ.",
      "禾 → lúa, mùa màng, ngũ cốc.",
      "米 → gạo, hạt nhỏ.",
      "⺮/竹 → tre trúc, đồ vật làm từ tre.",
      "豆 → đậu, hạt — cũng là hình ảnh đồ đựng cổ có chân.",
      "Mẹo: nhóm bộ thủ này gắn liền với nông nghiệp nên xuất hiện rất nhiều trong tên món ăn và mùa vụ.",
    ],
  },

  6: {
    associations: [
      { radicals: [167], thinkOf: ["Kim loại", "Vàng bạc", "Tiền tệ", "Đồ kim khí"] },
      { radicals: [96], thinkOf: ["Ngọc quý", "Sự cao quý", "Trang sức"] },
      { radicals: [154], thinkOf: ["Tiền bạc", "Mua bán", "Của cải (vỏ sò cổ = tiền cổ)"] },
      { radicals: [112], thinkOf: ["Đá", "Vật liệu xây dựng", "Độ cứng/bền"] },
    ],
    mindmap: [
      { icon: "🥇", label: "Kim loại quý", radicalIds: [167, 96] },
      { icon: "💰", label: "Tiền bạc / của cải", radicalIds: [154] },
      { icon: "🪨", label: "Vật liệu cứng", radicalIds: [112] },
    ],
    rules: [
      { trigger: "釒/金 (bên trái chữ)", meaning: "Gần như chắc chắn liên quan đến kim loại (钱, 铁, 银...)." },
      { trigger: "貝/贝", meaning: "Liên quan đến tiền bạc, mua bán, của cải — vì vỏ sò từng là tiền tệ cổ." },
      { trigger: "石", meaning: "Liên quan đến đá hoặc vật liệu cứng, chắc." },
      { trigger: "玉 (thường viết gần giống 王)", meaning: "Liên quan đến ngọc quý, đồ trang sức, sự cao quý." },
    ],
    exercises: [
      { char: "钱", pinyin: "qián", radicalId: 167, correctMeaning: "Kim loại / tiền bạc", options: ["Kim loại / tiền bạc", "Thực vật", "Thời tiết", "Cảm xúc"], explanation: "Bộ 釒/金 (Kim) bên trái — 钱 nghĩa là \"tiền\"." },
      { char: "购", pinyin: "gòu", radicalId: 154, correctMeaning: "Mua bán / của cải", options: ["Mua bán / của cải", "Nhà cửa", "Động vật", "Cây cối"], explanation: "Bộ 貝/贝 (Bối) gợi ý về tiền bạc — 购 nghĩa là \"mua\"." },
    ],
    summary: [
      "釒/金 → kim loại, vàng bạc, luôn đứng bên trái chữ.",
      "貝/贝 → tiền bạc, mua bán, của cải — gốc từ vỏ sò cổ.",
      "玉/王 → ngọc quý, đồ trang sức (chú ý dễ nhầm với chữ 王 \"vua\").",
      "石 → đá, vật liệu cứng, xây dựng.",
      "Mẹo: nhóm bộ thủ này thường xuất hiện trong các chữ liên quan đến kinh tế, mua sắm, trang sức hiện đại.",
    ],
  },

  7: {
    associations: [
      { radicals: [162, 60], thinkOf: ["Đi bộ", "Bước chân", "Di chuyển chậm rãi"] },
      { radicals: [159], thinkOf: ["Xe cộ", "Phương tiện có bánh"] },
      { radicals: [144], thinkOf: ["Đường sá", "Hàng lối", "Di chuyển nói chung"] },
    ],
    mindmap: [
      { icon: "🚶", label: "Đi bộ", radicalIds: [162, 60] },
      { icon: "🚗", label: "Phương tiện", radicalIds: [159] },
      { icon: "🛣️", label: "Đường / hàng lối", radicalIds: [144] },
    ],
    rules: [
      { trigger: "辶 (bao quanh đáy-trái chữ)", meaning: "Gần như chắc chắn liên quan đến sự di chuyển, đi lại (这, 进, 过...)." },
      { trigger: "彳 (bên trái chữ)", meaning: "Gợi ý về bước đi, hành trình — thường mang nghĩa trừu tượng hơn 辶." },
      { trigger: "車/车", meaning: "Liên quan đến xe cộ, phương tiện có bánh." },
      { trigger: "行", meaning: "Liên quan đến đi lại, hàng lối, hoặc hành động nói chung." },
    ],
    exercises: [
      { char: "进", pinyin: "jìn", radicalId: 162, correctMeaning: "Di chuyển / đi lại", options: ["Di chuyển / đi lại", "Kim loại", "Cảm xúc", "Thời tiết"], explanation: "Bộ 辶 (Sước) — 进 nghĩa là \"tiến vào\"." },
      { char: "轻", pinyin: "qīng", radicalId: 159, correctMeaning: "Liên quan đến xe cộ", options: ["Liên quan đến xe cộ", "Liên quan đến nước", "Liên quan đến lửa", "Liên quan đến cây"], explanation: "Bộ 車/车 (Xa) — 轻 gốc nghĩa liên quan đến trọng lượng xe, nghĩa hiện đại là \"nhẹ\"." },
    ],
    summary: [
      "辶 → đi lại, di chuyển — bao quanh phần đáy-trái của chữ.",
      "彳 → bước đi, hành trình.",
      "車/车 → xe cộ, phương tiện có bánh.",
      "行 → đường đi, hàng lối, hoặc \"đi/làm\" nói chung.",
      "Mẹo: nhóm bộ thủ này rất hay xuất hiện trong các động từ chỉ hướng (đến, đi, qua, vào, ra).",
    ],
  },

  8: {
    associations: [
      { radicals: [145], thinkOf: ["Quần áo", "Trang phục", "Vải vóc"] },
      { radicals: [184], thinkOf: ["Ăn uống", "Thức ăn", "Cơm nước"] },
      { radicals: [108], thinkOf: ["Bát đĩa", "Đồ đựng trong bữa ăn"] },
    ],
    mindmap: [
      { icon: "👕", label: "Trang phục", radicalIds: [145] },
      { icon: "🍚", label: "Ăn uống", radicalIds: [184] },
      { icon: "🍽️", label: "Đồ đựng", radicalIds: [108] },
    ],
    rules: [
      { trigger: "衤/衣", meaning: "Liên quan đến quần áo, trang phục, vải vóc." },
      { trigger: "饣/食", meaning: "Gần như chắc chắn liên quan đến ăn uống, thức ăn." },
      { trigger: "皿 (đáy chữ)", meaning: "Liên quan đến bát đĩa, đồ đựng trong sinh hoạt." },
    ],
    exercises: [
      { char: "裙", pinyin: "qún", radicalId: 145, correctMeaning: "Trang phục", options: ["Trang phục", "Thức ăn", "Kim loại", "Động vật"], explanation: "Bộ 衤 (Y) — 裙 nghĩa là \"váy\"." },
      { char: "饭", pinyin: "fàn", radicalId: 184, correctMeaning: "Ăn uống", options: ["Ăn uống", "Nhà cửa", "Thời tiết", "Di chuyển"], explanation: "Bộ 饣/食 (Thực) — 饭 nghĩa là \"cơm\"." },
    ],
    summary: [
      "衤/衣 → quần áo, trang phục, vải vóc.",
      "饣/食 → ăn uống, thức ăn, cơm nước.",
      "皿 → bát đĩa, đồ đựng dùng trong bữa ăn.",
      "Mẹo: đây là nhóm bộ thủ gắn với đời sống thường ngày — cực kỳ hữu ích khi học từ vựng chủ đề ẩm thực và thời trang.",
    ],
  },

  9: {
    associations: [
      { radicals: [109], thinkOf: ["Mắt", "Nhìn", "Quan sát", "Thị giác"] },
      { radicals: [30], thinkOf: ["Miệng", "Ăn", "Uống", "Nói", "Gọi"] },
      { radicals: [128], thinkOf: ["Tai", "Nghe", "Âm thanh"] },
      { radicals: [188, 130, 143, 135], thinkOf: ["Cơ thể bên trong", "Sức khỏe", "Bệnh tật/y học"] },
    ],
    mindmap: [
      { icon: "👁", label: "Giác quan (nhìn)", radicalIds: [109] },
      { icon: "👂", label: "Giác quan (nghe)", radicalIds: [128] },
      { icon: "👄", label: "Giao tiếp", radicalIds: [30] },
      { icon: "🦴", label: "Cấu trúc cơ thể", radicalIds: [188, 130, 143, 135] },
    ],
    rules: [
      { trigger: "目", meaning: "Thường liên quan đến mắt, nhìn, quan sát, thị giác." },
      { trigger: "口", meaning: "Thường liên quan đến ăn, uống, nói hoặc giao tiếp bằng miệng." },
      { trigger: "耳", meaning: "Thường liên quan đến tai, nghe, âm thanh." },
      { trigger: "月 (khi mang nghĩa Nhục, thường ở bên trái chữ chỉ bộ phận cơ thể)", meaning: "Liên quan đến thịt hoặc các bộ phận cơ thể (khác với 月 \"mặt trăng\")." },
      { trigger: "骨", meaning: "Liên quan đến xương, cấu trúc cơ thể." },
    ],
    exercises: [
      { char: "看", pinyin: "kàn", radicalId: 109, correctMeaning: "Nhìn / quan sát", options: ["Nhìn / quan sát", "Nghe", "Nói", "Nếm"], explanation: "Bộ 目 (Mục) — 看 nghĩa là \"xem, nhìn\"." },
      { char: "喝", pinyin: "hē", radicalId: 30, correctMeaning: "Uống", options: ["Uống", "Nhìn", "Nghe", "Đi"], explanation: "Bộ 口 (Khẩu) liên quan đến miệng — 喝 nghĩa là \"uống\"." },
      { char: "胖", pinyin: "pàng", radicalId: 130, correctMeaning: "Liên quan đến cơ thể", options: ["Liên quan đến cơ thể", "Liên quan đến mặt trăng", "Liên quan đến cây cối", "Liên quan đến nước"], explanation: "Ở đây 月 mang nghĩa bộ Nhục (thịt/cơ thể), không phải mặt trăng — 胖 nghĩa là \"béo\"." },
    ],
    summary: [
      "目 → mắt, nhìn, quan sát, thị giác.",
      "耳 → tai, nghe, âm thanh.",
      "口 → miệng, ăn uống, nói, giao tiếp.",
      "骨 → xương, cấu trúc cơ thể.",
      "肉 / 月(dạng Nhục) → thịt, bộ phận cơ thể — LƯU Ý: khác 月 \"mặt trăng\" dù viết giống hệt, phải đoán qua ngữ cảnh.",
      "血 → máu.",
      "舌 → lưỡi.",
      "Mẹo: đây là nhóm bộ thủ về giác quan và cơ thể — ưu tiên nghĩ đến SỨC KHỎE/THÂN THỂ khi gặp các bộ này.",
    ],
  },

  10: {
    associations: [
      { radicals: [9, 11], thinkOf: ["Khác biệt duy nhất: 人 nét phẩy KHÔNG chạm nét mác; 入 hai nét CHẠM nhau ở đỉnh"] },
      { radicals: [32, 33], thinkOf: ["土 (Thổ): nét ngang DƯỚI dài hơn. 士 (Sĩ): nét ngang TRÊN dài hơn"] },
      { radicals: [72, 73], thinkOf: ["日 (Nhật): hình chữ nhật ĐỨNG, hẹp. 曰 (Viết): hình dẹt hơn, RỘNG ngang"] },
      { radicals: [30, 31], thinkOf: ["口 (Khẩu): ô vuông NHỎ, nghĩa miệng. 囗 (Vi): ô vuông TO, dùng làm khung bao ngoài (như trong 国, 园)"] },
      { radicals: [163, 170], thinkOf: ["阝bên PHẢI = 邑 (Ấp - làng xóm, địa danh). 阝bên TRÁI = 阜 (Phụ - gò đất, địa hình)"] },
      { radicals: [18], thinkOf: ["刀 đứng riêng = con dao. Ghép bên phải chữ khác viết gọn thành 刂 — vẫn là cùng 1 bộ, liên quan cắt/chém"] },
    ],
    mindmap: [
      { icon: "🆚", label: "人 vs 入", radicalIds: [9, 11] },
      { icon: "🆚", label: "土 vs 士", radicalIds: [32, 33] },
      { icon: "🆚", label: "日 vs 曰", radicalIds: [72, 73] },
      { icon: "🆚", label: "口 vs 囗", radicalIds: [30, 31] },
      { icon: "🆚", label: "阝trái vs 阝phải", radicalIds: [170, 163] },
    ],
    rules: [
      { trigger: "Gặp 人 hoặc 入 mà không chắc", meaning: "Nhìn 2 nét có CHẠM đỉnh không: chạm = 入 (vào), không chạm = 人 (người)." },
      { trigger: "Gặp 土 hoặc 士 mà không chắc", meaning: "So sánh 2 nét ngang: nét TRÊN dài hơn = 士, nét DƯỚI dài hơn = 土." },
      { trigger: "Gặp 阝ở bên TRÁI chữ", meaning: "Đó là 阜 (Phụ) — liên quan địa hình, gò đồi, độ cao (阳, 院...)." },
      { trigger: "Gặp 阝ở bên PHẢI chữ", meaning: "Đó là 邑 (Ấp) — liên quan làng xã, địa danh, khu hành chính (都, 郊...)." },
      { trigger: "Gặp 口 rất to bao quanh cả chữ", meaning: "Đó là 囗 (Vi) đóng vai trò khung bao ngoài, không phải nghĩa \"miệng\"." },
    ],
    exercises: [
      { char: "国", pinyin: "guó", radicalId: 31, correctMeaning: "Khung bao ngoài (Vi)", options: ["Miệng (Khẩu)", "Khung bao ngoài (Vi)", "Mặt trời", "Kẻ sĩ"], explanation: "Ô vuông to bao quanh toàn chữ là bộ 囗 (Vi), không phải 口 (Khẩu) — 国 nghĩa là \"quốc gia\"." },
      { char: "都", pinyin: "dōu", radicalId: 163, correctMeaning: "阝bên phải = Ấp (làng xã/địa danh)", options: ["阝bên phải = Ấp (làng xã/địa danh)", "阝bên phải = Phụ (gò đồi)", "Bộ Nhật (mặt trời)", "Bộ Khẩu (miệng)"], explanation: "阝 nằm bên PHẢI chữ 都 là bộ 邑 (Ấp) — liên quan đơn vị hành chính, địa danh." },
    ],
    summary: [
      "人 (không chạm đỉnh) khác 入 (chạm đỉnh) — nhìn kỹ điểm giao 2 nét.",
      "土 (nét dưới dài) khác 士 (nét trên dài) — chỉ khác độ dài 2 nét ngang.",
      "日 (hẹp, đứng, nghĩa mặt trời) khác 曰 (dẹt, ngang, nghĩa \"nói rằng\").",
      "口 (nhỏ, nghĩa miệng) khác 囗 (to, dùng làm khung bao ngoài chữ khác).",
      "刀 (đứng riêng) và 刂 (dạng gọn bên phải chữ) là CÙNG MỘT bộ thủ, chỉ khác cách viết.",
      "阝bên TRÁI = 阜 (gò đồi, địa hình) — 阝bên PHẢI = 邑 (làng xã, địa danh). Đây là cặp dễ nhầm nhất trong 214 bộ thủ!",
      "Mẹo cốt lõi: khi không chắc, hãy nhìn VỊ TRÍ xuất hiện của bộ thủ trong chữ (trái/phải/trên/dưới/bao ngoài) — vị trí thường quyết định đó là bộ nào.",
    ],
  },

  11: {
    associations: [
      { radicals: [135], thinkOf: ["Lưỡi", "Nói năng", "Nếm vị"] },
      { radicals: [50], thinkOf: ["Khăn vải", "Đồ dùng dệt từ vải nhỏ"] },
      { radicals: [122], thinkOf: ["Lưới", "Đan/bẫy/bắt"] },
      { radicals: [97], thinkOf: ["Dưa quả", "Hình dáng tròn/leo giàn"] },
      { radicals: [142], thinkOf: ["Côn trùng", "Sâu bọ", "Sinh vật nhỏ"] },
      { radicals: [137], thinkOf: ["Thuyền", "Phương tiện đường thủy"] },
    ],
    mindmap: [
      { icon: "👄", label: "Nói/nếm", radicalIds: [135] },
      { icon: "🧵", label: "Vải/lưới", radicalIds: [50, 122] },
      { icon: "🍈", label: "Cây quả", radicalIds: [97] },
      { icon: "🐛", label: "Sinh vật nhỏ", radicalIds: [142] },
      { icon: "⛵", label: "Phương tiện nước", radicalIds: [137] },
    ],
    rules: [
      { trigger: "舌", meaning: "Liên quan đến lưỡi, nói năng hoặc nếm vị." },
      { trigger: "巾", meaning: "Liên quan đến khăn, vải nhỏ, hoặc đồ dùng dệt." },
      { trigger: "网/罒", meaning: "Liên quan đến lưới, sự đan/bẫy/bắt." },
      { trigger: "虫", meaning: "Liên quan đến côn trùng, sâu bọ, sinh vật nhỏ." },
      { trigger: "舟", meaning: "Liên quan đến thuyền, phương tiện di chuyển trên nước." },
    ],
    exercises: [
      { char: "虽", pinyin: "suī", radicalId: 142, correctMeaning: "Liên quan đến côn trùng (gốc chữ)", options: ["Liên quan đến côn trùng (gốc chữ)", "Liên quan đến nước", "Liên quan đến lửa", "Liên quan đến xe cộ"], explanation: "Bộ 虫 (Trùng) nằm trong cấu tạo chữ 虽 (\"tuy\") dù nghĩa hiện đại đã trừu tượng hoá." },
      { char: "船", pinyin: "chuán", radicalId: 137, correctMeaning: "Phương tiện đường thủy", options: ["Phương tiện đường thủy", "Trang phục", "Kim loại", "Cảm xúc"], explanation: "Bộ 舟 (Chu) — 船 nghĩa là \"con thuyền\"." },
    ],
    summary: [
      "Chương này gồm các bộ thủ thông dụng nhưng KHÔNG thuộc hẳn một chủ đề lớn nào — học như các trường hợp riêng lẻ.",
      "舌 → lưỡi, nói năng, nếm vị.",
      "巾 → khăn, vải nhỏ.",
      "网/罒 → lưới, đan/bẫy.",
      "瓜 → dưa, quả có hình leo giàn.",
      "虫 → côn trùng, sâu bọ, sinh vật nhỏ.",
      "舟 → thuyền, phương tiện đường thủy.",
      "Mẹo: sau khi hoàn thành cả 11 chương, bạn đã có nền tảng để tự suy luận nghĩa của phần lớn chữ Hán thường gặp trong HSK 1-3.",
    ],
  },
};

export function getTuduyContent(chuongId) {
  return TUDUY_CONTENT[chuongId] ?? null;
}

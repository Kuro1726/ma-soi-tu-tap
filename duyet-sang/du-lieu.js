// Mỗi nhóm: tên, lời dẫn, các câu [mã, câu hỏi, giải thích, đáp án]. Mã cũ đã dùng thì không dùng lại cho câu khác.
const NHOM = [
  ['Lá Hành Quyết còn thiếu', 'Bạn đếm đủ 57 lá rồi, còn một lá chưa có trong game.', [
    ['cuoptrang', 'Lá Cướp Trăng ghi gì?', 'Gõ lại chữ trên lá, hoặc gửi ảnh cho Claude. Nhớ xem góc lá có mặt trời hay mặt trăng không.', []],
    ['dauvote', 'Góc lá Vote, Thị Trưởng, Dao Bạc có dấu mặt trời không?', 'Nhẫn Sói thì có. Ba lá này trong ảnh bị che mất góc.', ['Có cả ba', 'Không lá nào', 'Có lá có, lá không']]
  ]],
  ['Thử trên điện thoại', 'Claude chỉ thử được bằng trình duyệt trên máy tính, nên mấy câu này cần bạn cầm máy thử.', [
    ['giaodien', 'Giao diện mới đã đỡ rối chưa?', 'Màn nào còn rối thì ghi tên màn đó.', ['Ổn rồi', 'Vẫn rối']],
    ['chuong', 'Nhắm mắt có nghe chuông tới lượt không?', 'Có iPhone thì thử thêm lúc gạt sang im lặng.', ['Nghe rõ', 'Hơi nhỏ', 'Không nghe']],
    ['qr', 'Quét mã QR có vào được phòng không?', 'Tạo phòng, bấm nút mã QR cạnh nút Mời, lấy máy khác quét.', ['Vào được', 'Không vào được']]
  ]]
];
const CAU = NHOM.flatMap(x => x[2]);
const TRANH = [
 [
  "Vai mới của Nhiều Đêm",
  [
   ["thayte", "Thầy Tế"],
   ["thamtu", "Thám Tử"],
   ["badong", "Bà Đồng"],
   ["gakho", "Kẻ Khờ"],
   ["chuhoa", "Người Nhân Từ"],
   ["soidon", "Sói Đơn Độc"],
   ["phapsusoi", "Pháp Sư Sói"],
   ["giaochu", "Giáo Chủ"],
   ["giangho", "Giang Hồ"]
  ]
 ],
 [
  "Nhiều Đêm",
  [
   [
    "tapsu",
    "Tiên Tri Tập Sự"
   ],
   [
    "truonglang",
    "Trưởng Làng"
   ],
   [
    "hoangtu",
    "Hoàng Tử"
   ],
   [
    "gali",
    "Gã Lì"
   ],
   [
    "kebenh",
    "Kẻ Bệnh"
   ],
   [
    "lycan",
    "Người Máu Sói"
   ],
   [
    "bansoi",
    "Bán Sói"
   ],
   [
    "soicon",
    "Sói Con"
   ]
  ]
 ],
 [
  "Hành Quyết",
  [
   [
    "thiensu",
    "Thiên Sứ"
   ],
   [
    "phanboi",
    "Kẻ Phản Bội"
   ]
  ]
 ]
];
const NHAC = [];

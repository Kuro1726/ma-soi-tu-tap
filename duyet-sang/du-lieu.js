// Mỗi nhóm: tên, lời dẫn, các câu [mã, câu hỏi, giải thích, đáp án]. Mã cũ đã dùng thì không dùng lại cho câu khác.
const NHOM = [
  ['Luật mới thêm', 'Đáp án đầu tiên là cách game đang chạy.', [
    ['tsmacdinh', 'Hành Quyết: Thiên Sứ chết ban ngày thì Dân thắng, có để bật sẵn không?', 'Luật của Ludos không ghi điều này. Người máy chơi thử bàn 9 người có cả hai vai: bật thì Sói thắng 6%, tắt thì 45%.', ['Bật sẵn', 'Tắt sẵn']],
    ['ndthieu', 'Nhiều Đêm: còn vai nào trong hộp bạn hay chơi mà chưa có?', 'Đang có 16 vai ngoài Dân và Ma Sói. Ghi tên trên lá bài, kèm tác dụng nếu nhớ.', []],
    ['hqdau', 'Hành Quyết: dấu trên lá xếp vậy đúng chưa?', 'Mặt trời: Trục Xuất, Cấm, Cupid, Pháp Sư Câm, Thợ Săn, Tu Sĩ, Quan Tòa. Mặt trăng: Bảo Vệ, Cô Bé Ti Hí, Sói Trắng. Các lá khác không có dấu.', ['Đúng rồi', 'Có lá sai', 'Chờ ảnh thẻ thật']]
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

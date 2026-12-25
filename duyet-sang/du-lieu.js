// Mỗi nhóm: tên, lời dẫn, các câu [mã, câu hỏi, giải thích, đáp án]. Mã cũ đã dùng thì không dùng lại cho câu khác.
const THEM = ['Thêm', 'Không thêm'];
const NHOM = [
  ['Vai mới cho Nhiều Đêm', 'Đang có Tiên Tri, Bảo Vệ, Phù Thủy, Thợ Săn, Cupid. Vai bạn chọn sẽ có nút bật tắt cho chủ phòng.', [
    ['vtruonglang', 'Trưởng Làng', 'Cả làng bầu vào ngày đầu. Phiếu của người này tính gấp đôi. Chết thì chọn người thay.', THEM],
    ['vgialang', 'Già Làng', 'Phe Dân. Sói phải cắn hai lần mới chết.', THEM],
    ['vbansoi', 'Bán Sói', 'Ban đầu là Dân. Bị Sói cắn thì không chết mà thành Sói.', THEM],
    ['vsoicon', 'Sói Con', 'Phe Sói. Khi chết, đêm sau bầy Sói được cắn hai người.', THEM],
    ['vchandoi', 'Kẻ Chán Đời', 'Chơi một mình. Bị cả làng treo cổ thì thắng.', THEM],
    ['vkengoc', 'Kẻ Ngốc', 'Phe Dân. Bị treo cổ lần đầu thì lật bài và được tha, nhưng mất quyền bỏ phiếu.', THEM],
    ['vkhac', 'Còn vai nào bạn muốn có?', 'Ghi tên vai, kèm tác dụng nếu bạn nhớ.', []]
  ]],
  ['Luật chưa chắc', 'Luật gốc không nói rõ những chỗ này. Đáp án đầu tiên là cách game đang chạy.', [
    ['hqdau', 'Hành Quyết: dấu trên lá xếp vậy đúng chưa?', 'Mặt trời: Trục Xuất, Cấm, Cupid, Pháp Sư Câm, Thợ Săn, Tu Sĩ, Quan Tòa. Mặt trăng: Bảo Vệ, Cô Bé Ti Hí, Sói Trắng. Các lá khác không có dấu.', ['Đúng rồi', 'Có lá sai', 'Chờ ảnh thẻ thật']],
    ['hqbachia', 'Hành Quyết: bị Ba Chĩa lấy mất lá thì có rút bù không?', 'Không rút bù thì người đó chơi tiếp với ít lá hơn.', ['Không rút bù', 'Rút bù ngay']],
    ['hqtusi', 'Hành Quyết: người đang có Tu Sĩ có bị Tiên Tri soi không?', 'Tu Sĩ che chở, không ai tác động được cho tới lượt của họ.', ['Không bị soi', 'Vẫn bị soi']],
    ['hqhetgio', 'Hành Quyết: hết giờ mà chưa đánh thì sao?', '', ['App đánh hộ một lá', 'Mất lượt']],
    ['hqnangcao', 'Hành Quyết: thêm Thiên Sứ và Kẻ Phản Bội?', 'Hai vai nâng cao trong hộp, cho bàn 7 đến 9 người. Kẻ Phản Bội theo phe Sói nhưng soi ra Dân, Thiên Sứ theo phe Dân nhưng soi ra Sói.', ['Chưa cần', 'Thêm']],
    ['ndthuoc', 'Nhiều Đêm: Phù Thủy dùng cả hai bình trong một đêm được không?', 'Phù Thủy có một bình cứu và một bình độc cho cả ván.', ['Được', 'Mỗi đêm một bình']]
  ]],
  ['Thử trên điện thoại', 'Claude chỉ thử được bằng trình duyệt trên máy tính, nên mấy câu này cần bạn cầm máy thử.', [
    ['giaodien', 'Giao diện mới đã đỡ rối chưa?', 'Màn nào còn rối thì ghi tên màn đó.', ['Ổn rồi', 'Vẫn rối']],
    ['luot20', 'Hành Quyết: 20 giây một lượt', 'Chủ phòng vẫn đổi được từ 10 đến 60 giây.', ['Vừa', 'Vẫn lâu', 'Nhanh quá']],
    ['chuong', 'Nhắm mắt có nghe chuông tới lượt không?', 'Có iPhone thì thử thêm lúc gạt sang im lặng.', ['Nghe rõ', 'Hơi nhỏ', 'Không nghe']],
    ['qr', 'Quét mã QR có vào được phòng không?', 'Tạo phòng, bấm nút mã QR cạnh nút Mời, lấy máy khác quét.', ['Vào được', 'Không vào được']]
  ]]
];
const CAU = NHOM.flatMap(x => x[2]);
const TRANH = [
 [
  "Vai trong One Night và Nhiều Đêm",
  [
   [
    "soi",
    "Ma Sói"
   ],
   [
    "theosoi",
    "Kẻ Theo Sói"
   ],
   [
    "tientri",
    "Tiên Tri"
   ],
   [
    "trom",
    "Kẻ Trộm"
   ],
   [
    "gayroi",
    "Kẻ Gây Rối"
   ],
   [
    "say",
    "Kẻ Say"
   ],
   [
    "matngu",
    "Người Mất Ngủ"
   ],
   [
    "hoikin",
    "Hội Kín"
   ],
   [
    "dan",
    "Dân Làng"
   ],
   [
    "thosan",
    "Thợ Săn"
   ],
   [
    "chandoi",
    "Kẻ Chán Đời"
   ],
   [
    "baove",
    "Bảo Vệ"
   ],
   [
    "phuthuy",
    "Phù Thủy"
   ],
   [
    "cupid",
    "Cupid"
   ],
   [
    "nhanban",
    "Kẻ Nhân Bản"
   ]
  ]
 ],
 [
  "Hành Quyết",
  [
   [
    "hq-vote",
    "Vote"
   ],
   [
    "hq-thitruong",
    "Thị Trưởng"
   ],
   [
    "hq-daobac",
    "Dao Bạc"
   ],
   [
    "hq-nhansoi",
    "Nhẫn Sói"
   ],
   [
    "hq-trucxuat",
    "Trục Xuất"
   ],
   [
    "hq-cam",
    "Cấm"
   ],
   [
    "hq-hiepuoc",
    "Hiệp Ước"
   ],
   [
    "hq-soihu",
    "Sói Hú"
   ],
   [
    "hq-tieuphu",
    "Tiều Phu"
   ],
   [
    "hq-cobe",
    "Cô Bé Ti Hí"
   ],
   [
    "hq-anxa",
    "Ân Xá"
   ],
   [
    "hq-diembao",
    "Điềm Báo"
   ],
   [
    "hq-phapsucam",
    "Pháp Sư Câm"
   ],
   [
    "hq-lamquyen",
    "Lạm Quyền"
   ],
   [
    "hq-bachia",
    "Ba Chĩa"
   ],
   [
    "hq-soitrang",
    "Sói Trắng"
   ],
   [
    "hq-tusi",
    "Tu Sĩ"
   ],
   [
    "hq-quantoa",
    "Quan Tòa"
   ],
   [
    "vuot",
    "Vuốt Sói"
   ]
  ]
 ]
];
const NHAC = [
 [
  "nen-cho",
  "Phòng chờ",
  "69 giây, lặp lại"
 ],
 [
  "nen-dem",
  "Ban đêm",
  "96 giây, lặp lại"
 ],
 [
  "nen-ngay",
  "Ban ngày",
  "80 giây, lặp lại. Cố ý nhỏ nhất để dễ nói chuyện"
 ],
 [
  "nen-phieu",
  "Bỏ phiếu",
  "24 giây, lặp lại"
 ],
 [
  "nen-thang",
  "Khi bạn thắng",
  "10 giây"
 ],
 [
  "nen-thua",
  "Khi bạn thua",
  "10 giây"
 ],
 [
  "nd-sang-chet",
  "Giọng dẫn mẫu",
  "Câu báo sáng có người chết ở Nhiều Đêm"
 ]
];
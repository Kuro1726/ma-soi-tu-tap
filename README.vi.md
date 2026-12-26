# Wolf Hour · Ma Sói tụ tập

[English](README.md) · **Tiếng Việt**

Chơi Ma Sói mà không cần bộ bài, cũng không ai phải làm quản trò. Mỗi người mở link trên điện thoại, app chia vai, gọi đêm, bỏ phiếu và tính thắng thua.

**[Chơi ngay](https://wolf-hour.anhtupham17-work.workers.dev)** · **[Trang giới thiệu và trailer](https://wolf-hour.anhtupham17-work.workers.dev/gioi-thieu)**. Không cần cài hay đăng ký. Có một mình thì tạo phòng rồi bấm "Thêm người máy".

<p align="center"><img src="docs/gameplay.webp" width="300" alt="Cảnh chơi: nói dối trong chat, nói thật thì không ai tin, rồi trả đũa bằng bảy vote"></p>

## Ba chế độ

| One Night | Nhiều Đêm | Hành Quyết |
|:---:|:---:|:---:|
| <img src="landing/anh/on.webp" width="220" alt="One Night: Kẻ Trộm đổi lá trong đêm và thấy mình thành Ma Sói"> | <img src="landing/anh/nd.webp" width="220" alt="Nhiều Đêm: ban ngày"> | <img src="landing/anh/hq.webp" width="220" alt="Hành Quyết: bàn đánh bài có số vote"> |
| 3-10 người, 10 phút | 6-15 người, 25 phút | 5-9 người, 25 phút |
| Lá bị tráo trong lúc bạn ngủ | Ma Sói quen thuộc | Đánh bài, đủ 7 vote là chết |

## Chạy trên máy

Cần Node 22 trở lên, không phải cài thêm gì.

```
cd game
npm start
```

Mở http://localhost:8095. Kiểm tra bằng `npm test`. Cách sửa tranh, giọng, nhạc: [game/README.md](game/README.md).

| Thư mục | Nội dung |
|---|---|
| `game/` | Game đang chạy |
| `duyet-luat/` | Trang duyệt luật và bộ tính luật One Night (game dùng chung `one-night.js`) |
| `landing/` | Trang giới thiệu |
| `trailer/` | Mã dựng trailer từ ván thật, bản đang dùng ở `trailer/hyperframes/` |
| `mau-hinh/` | Cảnh mẫu, công thức hình và tiếng |
| `LUAT-ONE-NIGHT.md`, `THIET-KE.md` | Luật đã chốt và thiết kế |

## Nhạc, giọng và quyền

- Nhạc nền là của dự án: giai điệu tự viết, âm thanh tổng hợp bằng code trong `game/tools/tao-nhac.mjs`.
- Nhạc trailer: "In the Hall of the Mountain King" của Grieg, dàn nhạc Musopen thu, thuộc phạm vi công cộng ([nguồn](https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg)).
- Giọng dẫn tạo bằng edge-tts, xem `game/tools/tao-giong.py`.
- Phạm Anh Tú lên ý tưởng, chốt luật, duyệt hình và chơi thử. Code viết cùng Claude Code.
- Dự án làm cho bạn bè chơi, không thương mại, không liên quan tới Bézier Games hay Ludos Games. Tên và luật các bộ bài thuộc về chủ của chúng. Chưa cấp giấy phép mã nguồn mở: cứ đọc code, muốn dùng lại thì hỏi trước.

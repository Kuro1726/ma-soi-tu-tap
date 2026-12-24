# Ma Sói tụ tập

Chơi Ma Sói khi cả nhóm tụ tập mà không có bộ bài, hoặc chơi online. Mỗi người một điện thoại, app làm quản trò. Có ba bộ: One Night (3 đến 10 người), Nhiều Đêm (6 đến 15 người) và Hành Quyết (5 đến 9 người).

Chơi: https://ma-soi-tu-tap.anhtupham17-work.workers.dev

| Thư mục | Nội dung |
|---|---|
| `game/` | Game đang chạy, cách chạy trong [game/README.md](game/README.md) |
| `duyet-luat/` | Trang duyệt luật và bộ tính luật One Night (game dùng chung `one-night.js`) |
| `mau-hinh/` | Cảnh mẫu, công thức hình và tiếng |
| `LUAT-ONE-NIGHT.md`, `THIET-KE.md` | Luật đã chốt và thiết kế |

## Chạy thử

Cần Node 22 trở lên, không phải cài thêm gì.

```
cd game
npm start
```

Mở http://localhost:8095, tạo phòng rồi bấm "Thêm người máy" để thử một mình. Kiểm tra: `npm test`.

## Nhạc và giọng

- Nhạc nền (sáu file `nen-*.mp3`) là nhạc của dự án: giai điệu tự viết, âm thanh tự tổng hợp bằng code trong `game/tools/tao-nhac.mjs`, không dùng file âm thanh của người khác. Chạy lại file đó để tạo lại nhạc (cần ffmpeg).
- Giọng dẫn được tạo bằng edge-tts, xem `game/tools/tao-giong.py`.

Đây là dự án làm cho bạn bè chơi, không liên quan tới Bézier Games hay Ludos Games.

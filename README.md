# Ma Sói tụ tập

Chơi Ma Sói khi cả nhóm tụ tập mà không có bộ bài, hoặc chơi online. Mỗi người một điện thoại, app làm quản trò.

Chơi: https://ma-soi-tu-tap.anhtupham17-work.workers.dev

| Thư mục | Nội dung |
|---|---|
| `game/` | Game One Night đang chạy, cách chạy trong [game/README.md](game/README.md) |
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

- Nhạc nền ban đêm (Night Ambient 3 của AlkaKrab) không có trong repo, vì giấy phép không cho phát lại file gốc. Thiếu file thì game vẫn chạy, chỉ không có nhạc nền. Muốn có thì tự đặt một bản nhạc vào `game/public/tieng/nen-dem.mp3`.
- Giọng dẫn được tạo bằng edge-tts, xem `game/tools/tao-giong.py`.

Đây là dự án làm cho bạn bè chơi, không liên quan tới Bézier Games hay Ludos Games.

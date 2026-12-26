# Trailer Wolf Hour bằng HyperFrames (45 giây, 1080x1920)

Câu chuyện của Linh qua ba ván, mỗi ván một chế độ. Lá bài là diễn viên, điện thoại quay ván thật nằm ngay trong cảnh.

| Cảnh | File | Chuyện |
|---|---|---|
| Mở đầu | `phim/index.html` | Vòng bài nổ tung, năm điện thoại vào thay |
| Ván một, One Night | `phim/v1.html` | Linh trộm trúng lá Sói, nói dối, Khoa chết oan |
| Ván hai, Nhiều Đêm | `phim/v2.html` | Linh soi ra Sói thật, không ai tin, bị treo cổ |
| Ván ba, Hành Quyết | `phim/v3.html` | Bảy vote ghim lên lá của Hà, vỡ ra Ma Sói |

- `phim/assets/moc.js`: mốc giây của từng nhịp, hình và nhạc đọc chung. Đổi nhịp thì sửa ở đây.
- `phim/assets/chung.js`, `chung.css`: máy quay, lá bài, chữ, dùng cho ba cảnh đầu. Ván ba có code riêng trong file của nó.
- `phim/nhac-grieg.mjs`: nhạc, cắt từ `nhac-grieg.ogg`: "In the Hall of the Mountain King" của Grieg, dàn nhạc Musopen thu, thuộc phạm vi công cộng ([nguồn](https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg)). Mỗi ván kết bằng một cú chốt có ngân, đừng cắt ngang giữa câu nhạc.
- `phim/nhac-hop.mjs`: bản dự phòng tự viết theo giai điệu hộp nhạc của game (`NHAC=hop`).
- `phim/tieng.mjs`: ghép nhạc với tiếng động và giọng dẫn (`trailer/giong`).

Làm lại từ đầu (`T` là thư mục tạm):

1. Quay ván thật: `quay-on.mjs`, `quay-nd.mjs`, `quay-hq.mjs` trong `trailer/`, ví dụ `CHI=h-linh node trailer/quay-hq.mjs T/tam T/canh`. `CHI` chọn máy cần quay, càng ít máy thì hình càng mượt.
2. Trong `phim`: `npm install`, chép `node_modules/gsap/dist/gsap.min.js` vào `assets/`.
3. Cắt cảnh: `python cat.py T/canh v1` (và `mo`, `v2`, `v3`). Số giây cắt trong `cat.py` là của lần quay cũ, quay lại thì chỉnh theo. Ảnh `m-may1..4.webp` là màn vai của bốn máy kia, cắt từ cảnh quay.
4. Xuất: `bash xuat.sh T ra.mp4` (khoảng 10 phút), bản nháp nhanh: thêm `30` ở cuối.

`npx hyperframes check` chỉ soi `index.html`; muốn soi cảnh khác thì chép ra thư mục tạm rồi đổi tên thành `index.html`.

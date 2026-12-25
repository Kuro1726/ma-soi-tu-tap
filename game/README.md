# Wolf Hour (Ma Sói tụ tập): bản chơi được

- Chạy trên máy: `npm start`, mở `http://localhost:8095`. Máy khác cùng Wi-Fi mở địa chỉ mà cửa sổ in ra.
- Thử một mình: tạo phòng, bấm "Thêm người máy". Muốn đóng nhiều người: mở thêm `?may=2`, `?may=3`.
- Kiểm tra: `npm test` (luật và mạng), `node test/manhinh.mjs <thư mục ảnh> <số người máy> <chiều cao>` (bấm thật trên màn hình; `DB=1` bật Daybreak, `DB=dailoan` chọn bộ dựng sẵn), `node test/manhinh-luatnha.mjs`, `node test/manhinh-hq.mjs` và `node test/manhinh-nd.mjs` cùng tham số cho Hành Quyết và Nhiều Đêm.
- Soi mọi màn: `CHE=on|hq|nd N=<số người> [XA=1] [RONG=360] node test/manhinh-canh.mjs <thư mục ảnh> 0 <chiều cao>` dựng từng cảnh rồi soi chữ tràn, đè nhau. Bấm chơi trọn ván: `test/manhinh.mjs` (One Night), `manhinh-hq.mjs`, `manhinh-nd.mjs`, `manhinh-tap.mjs`.
- Đọc góp ý, báo lỗi người chơi gửi: `npm run gopy` (cần máy đã đăng nhập Cloudflare). Góp ý mới còn được nhắn vào Discord nếu đã đặt khóa bí mật `DISCORD_GOPY` (`wrangler secret put DISCORD_GOPY`, dán địa chỉ webhook của kênh). Chạy trên máy thì góp ý in ra cửa sổ `npm start`. Thử form: `node test/manhinh-gopy.mjs <thư mục ảnh> 0 <chiều cao>`.
- `public/qr.js` tự vẽ mã QR vào phòng ngay trên máy, thử bằng `node test/qr.mjs`.
- Sửa tranh lá bài: `tools/ve-vai.js`, rồi `node tools/xuat-la.mjs` để xuất lại `public/la/*.webp`. Nhân vật hiện lên ban đêm cắt từ cùng bản vẽ: `node tools/xuat-nhanvat.mjs` xuất `public/nv/*.webp`.
- Tạo giọng còn thiếu: `tools/tao-giong.py`. Dịch vụ giọng không chính thức, phải đổi nguồn trước khi phát hành.
- Bản trên mạng: https://wolf-hour.anhtupham17-work.workers.dev (đưa lên 25/12/2026). Cập nhật: `node ../../ben-nhau/node_modules/wrangler/bin/wrangler.js deploy`. Thử trên link thật: `node test/mang.mjs <link>` và `GOC=<link> node test/manhinh.mjs <thư mục ảnh>`.

Mỗi lần cập nhật: tăng `BAN` ở cả `phong.mjs` và `public/game.js`, máy nào còn mở bản cũ sẽ tự tải lại ở phòng chờ.

`phong.mjs` là chủ trò (luật, giờ giấc, ai được thấy gì). `chay.mjs` nối chủ trò với mạng. `server.mjs` và `worker.js` là hai nơi chạy. `public/` là màn hình chơi.

Đã có đủ ba chế độ, mã QR và tranh cho mọi lá. Chưa có: các gói mở rộng.
- Gọi bằng giọng (`public/voi.js`): chỉ hiện khi có người chọn "Ở xa"; ở bàn chỉ máy làm loa vào được. Tiếng đi thẳng giữa các máy, máy chủ chỉ chuyển lời hẹn nối và quyết ai được nói cho ai nghe (`nghe` trong `phong.mjs`). Thử: `node test/goi.mjs`, `node test/manhinh-goi.mjs <thư mục ảnh> 0 780`.
- Mạng nào chặn nối thẳng thì cần máy trung gian: tạo TURN key trong Cloudflare (Realtime > TURN Server) rồi đặt hai secret `TURN_KEY_ID`, `TURN_KEY_API_TOKEN` cho Worker. Chưa đặt thì game vẫn chạy, chỉ là có máy không gọi được.
- Màu và cách xếp của mọi màn nằm ở `public/mau.css`; `public/game.css` là hình khối gốc.

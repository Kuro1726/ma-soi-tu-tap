# Ma Sói tụ tập: bản chơi được

- Chạy trên máy: `npm start`, mở `http://localhost:8095`. Máy khác cùng Wi-Fi mở địa chỉ mà cửa sổ in ra.
- Thử một mình: tạo phòng, bấm "Thêm người máy". Muốn đóng nhiều người: mở thêm `?may=2`, `?may=3`.
- Kiểm tra: `npm test` (luật và mạng), `node test/manhinh.mjs <thư mục ảnh> <số người máy> <chiều cao>` (bấm thật trên màn hình; `DB=1` bật Daybreak, `DB=dailoan` chọn bộ dựng sẵn), `node test/manhinh-luatnha.mjs`, `node test/manhinh-hq.mjs` và `node test/manhinh-nd.mjs` cùng tham số cho Hành Quyết và Nhiều Đêm.
- `public/qr.js` tự vẽ mã QR vào phòng ngay trên máy, thử bằng `node test/qr.mjs`.
- Sửa tranh lá bài: `tools/ve-vai.js`, rồi `node tools/xuat-la.mjs` để xuất lại `public/la/*.webp`.
- Tạo giọng còn thiếu: `tools/tao-giong.py`. Dịch vụ giọng không chính thức, phải đổi nguồn trước khi phát hành.
- Bản trên mạng: https://ma-soi-tu-tap.anhtupham17-work.workers.dev (đưa lên 25/12/2026). Cập nhật: `node ../../ben-nhau/node_modules/wrangler/bin/wrangler.js deploy`. Thử trên link thật: `node test/mang.mjs <link>` và `GOC=<link> node test/manhinh.mjs <thư mục ảnh>`.

Mỗi lần cập nhật: tăng `BAN` ở cả `phong.mjs` và `public/game.js`, máy nào còn mở bản cũ sẽ tự tải lại ở phòng chờ.

`phong.mjs` là chủ trò (luật, giờ giấc, ai được thấy gì). `chay.mjs` nối chủ trò với mạng. `server.mjs` và `worker.js` là hai nơi chạy. `public/` là màn hình chơi.

Đã có đủ ba chế độ, mã QR và tranh cho mọi lá. Chưa có: các gói mở rộng.

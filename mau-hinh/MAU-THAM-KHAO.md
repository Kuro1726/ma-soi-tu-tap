# Mẫu tham khảo cho hình One Night

Xem ngày 24/12/2026. Chỉ học cách làm, không chép hình.

| Mẫu | Vì sao đẹp | Đã lấy gì |
|---|---|---|
| Ravenswatch (Passtech Games), ảnh trên gamebrain.co | Bóng đen ở gần, sương xanh sáng ở xa, nhân vật nổi lên nhờ khoảng sáng sau lưng | Cây khô đen làm khung, rừng nhạt dần vào sương, đầu Sói trước trăng |
| A Aldeia Adormece (Estaminé), bộ bài ma sói trên Behance | Chỉ hai họ màu và một màu nhấn, hình chuyển nhạt dần, khung mảnh, nhìn là ra vai | Khung mảnh theo màu phe, con mắt nhắm ở lưng bài, mỗi lá một hình lớn |
| Wolvesville | Dễ nhận vai, nhưng vui tươi kiểu hoạt hình | Mốc để tránh: game này u ám hơn |

## Công thức hình
- Giấy cắt nhiều lớp: mỗi lớp là một ảnh SVG có bóng đổ sẵn, khi chạy chỉ dịch chuyển lớp nên nhẹ máy. Toàn bộ vẽ bằng code trong `ve.js`, không dùng ảnh AI.
- Nền xanh rừng đêm. Màu đỏ cam chỉ dành cho Sói, màu xanh ngọc nhạt cho phe Dân.
- Cây che hai bên, giữa màn luôn trống cho nhân vật chính.

## Tiếng
- Giọng: `edge-tts` có sẵn trong `video-studio/.venv`, giọng NamMinh, đọc chậm 20%, hạ tông, thêm vang nhẹ. Giọng nữ HoaiMy bị máy chủ ngắt liên tục ngày 24/12/2026, thử lại sau. Dịch vụ này không chính thức, trước khi phát hành phải đổi nguồn giọng.
- Nhạc: tự tạo bằng code (`game/tools/tao-nhac.mjs`), thay cho bản của AlkaKrab từ ngày 25/12/2026 để dùng được trong repo công khai.

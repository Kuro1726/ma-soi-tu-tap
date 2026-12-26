# Đoạn thử trailer bằng HyperFrames: ván ba, Hành Quyết

Lá bài của Hà treo trên thòng lọng. Mỗi vote trong ván thật là một lá bay từ điện thoại lên ghim vào nó; đủ 7 thì vỡ, lộ Ma Sói. Hình ở `van-ba/index.html`, mốc thời gian ở biến `S`.

Làm lại từ đầu (đứng ở thư mục wolf-hour, `T` là thư mục tạm):

1. Quay ván thật, chỉ máy của Linh cho mượt: `CHI=h-linh node trailer/quay-hq.mjs T/tam T/canh`
2. Cắt cảnh theo mốc tiếng: `python trailer/hyperframes/van-ba/cat.py T/canh/h-linh trailer/hyperframes/van-ba/assets/linh.mp4`
3. Tiếng lấy từ trailer cũ: `ffmpeg -ss 36.5 -t 12.7 -i landing/trailer.mp4 -vn -af "afade=t=in:d=0.02,afade=t=out:st=12.1:d=0.6" -ar 48000 trailer/hyperframes/van-ba/assets/tieng.wav`
4. Trong `van-ba`: `npm install`, chép `node_modules/gsap/dist/gsap.min.js` vào `assets/`, rồi `npx hyperframes check`.
5. Xuất 120 hình/giây rồi trộn về 30 để có vệt mờ chuyển động: `npx hyperframes render --fps 120 --crf 12 --output cao.mp4`, sau đó `ffmpeg -i cao.mp4 -vf "tmix=frames=3,select='eq(mod(n,4),2)',setpts=N/30/TB" -r 30 -crf 18 -c:a copy ra.mp4`

Đặt `HYPERFRAMES_NO_TELEMETRY=1` để không gửi thống kê, `HYPERFRAMES_BROWSER_PATH` trỏ tới Chrome có sẵn để khỏi tải thêm.

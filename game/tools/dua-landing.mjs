// Chép trang giới thiệu vào public/ để lên cùng địa chỉ với game, ở /gioi-thieu. Wrangler tự chạy file này trước mỗi lần đưa lên.
import fs from 'node:fs';
const goc = new URL('../../landing/', import.meta.url), ra = new URL('../public/', import.meta.url);
fs.copyFileSync(new URL('index.html', goc), new URL('gioi-thieu.html', ra));
fs.cpSync(new URL('anh/', goc), new URL('anh/', ra), { recursive: true });
if (!fs.existsSync(new URL('trailer.mp4', goc))) throw new Error('Thiếu landing/trailer.mp4 (file này không nằm trong git)');
fs.copyFileSync(new URL('trailer.mp4', goc), new URL('trailer.mp4', ra));
console.log('Đã chép landing vào public/');

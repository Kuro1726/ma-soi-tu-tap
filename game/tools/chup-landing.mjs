// Ảnh màn hình thật cho trang giới thiệu: node tools/chup-landing.mjs <thư mục tạm> 4 780 (chạy từ game/)
// Màn phòng chờ chụp trực tiếp từ máy chủ phòng. Các màn trong ván lấy từ cảnh quay trailer: CANH=<thư mục cảnh quay>, xem trailer/quay-*.mjs.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { W, trang, doi, dong, buoc } from '../test/dienthoai.mjs';
const RA = '../landing/anh/', { CANH } = process.env;
const LAY = { vai: ['linh', 'lat', 1.6], dem: ['linh', 'dem', 2.5], nd: ['linh', 'gui', 7], xu: ['ha', 'treo', -.3], on: ['o-linh', 'lam', 1.2], hq: ['h-linh', 'd-nam-Thị', .45] }; // tên ảnh: [máy, mốc, giây sau mốc]
try {
  const ds = []; let ma = ''; for (const [k, t] of [[1, 'Linh'], [2, 'Nam'], [3, 'Hà']]) { const c = await trang(k, ma && '#' + ma); await c.g('Emulation.setDeviceMetricsOverride', { width: 390, height: 780, deviceScaleFactor: 2, mobile: true }); await c.go('#tenToi', t); await c.bam(k > 1 ? '[data-l=vao]' : '[data-l=tao]'); await doi(() => c.co('.maLon'), 'vào phòng'); if (k === 1) ma = await c.js("document.querySelector('.maLon').textContent"); ds.push(c); }
  const [a, , c3] = ds; await c3.bam('[data-l=xa][data-x="1"]'); await buoc(a, 1); for (let i = 0; i < +process.argv[3]; i++) { await a.bam('[data-l=may]'); await W(150); } await a.js(`for (const e of document.querySelectorAll('*')) if (e.scrollTop) e.scrollTop = 0; document.activeElement.blur()`); await W(900);
  fs.writeFileSync(RA + 'phong.webp', Buffer.from((await a.g('Page.captureScreenshot', { format: 'webp', quality: 82 })).data, 'base64'));
  if (CANH) for (const [ten, [may, moc, giay]] of Object.entries(LAY)) { const q = JSON.parse(fs.readFileSync(`${CANH}/${may}/so.json`)), t = q.moc[moc] + giay * 1000, i = q.khung.findLastIndex(x => x <= t), r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', `${CANH}/${may}/${String(i).padStart(5, '0')}.jpg`, '-vf', 'scale=780:1560:flags=lanczos', '-quality', '84', `${RA}${ten}.webp`]); if (r.status) throw new Error(String(r.stderr)); }
  console.log('Đạt');
} catch (e) { console.log('HỎNG', e.message); process.exitCode = 1; }
dong(); setTimeout(() => process.exit(), 200);

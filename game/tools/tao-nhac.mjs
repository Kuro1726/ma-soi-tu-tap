// Tạo nhạc nền của game hoàn toàn bằng code: giai điệu tự viết, tiếng tự tổng hợp, không dùng file âm thanh nào của người khác.
// Chạy từ thư mục game: node tools/tao-nhac.mjs [tên...]   (cần ffmpeg)
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { SR, n, Ban, hop, day, gio, tim, vang } from './nhac-cu.mjs';
const RA = fileURLToPath(new URL('../public/tieng/', import.meta.url));

// ---------- Các bản ----------
const HOP_AM = { Dm: ['D3', 'A3', 'F4'], Bb: ['Bb2', 'F3', 'D4'], F: ['F3', 'C4', 'A3'], Gm: ['G2', 'D3', 'Bb3'], A: ['A2', 'E3', 'C#4'], Em5: ['E3', 'G3', 'Bb3'] };
const BAI = {
  // Phòng chờ: điệu van chậm trên hộp nhạc.
  'nen-cho': { to: -27, lam() {
    const o = .72, b = Ban(32 * 3 * o, true);
    const dieu = ['Dm A5 F5 E5', 'Dm D5 - A4', 'Bb D5 F5 Bb5', 'F A5 - -', 'Gm G5 Bb5 A5', 'Dm F5 - D5', 'Em5 E5 G5 C#5', 'A E5 - -', 'Dm A5 D6 C#6', 'F C6 - A5', 'Gm Bb5 A5 G5', 'Dm A5 - -', 'Bb F5 G5 D5', 'Gm Bb4 - D5', 'A C#5 E5 G5', 'Dm D5 - -',
      'Bb D6 - Bb5', 'F C6 A5 -', 'Gm Bb5 - G5', 'Dm A5 F5 -', 'Gm G5 A5 Bb5', 'Dm A5 - D5', 'Em5 G5 F5 E5', 'A C#5 - E5', 'Dm F5 - A5', 'Bb D6 - F5', 'Gm G5 - Bb4', 'Dm D5 - F5', 'Em5 E5 - G5', 'A A5 G5 E5', 'Dm D5 - -', 'Dm - A4 -'];
    dieu.forEach((x, i) => { const [h, ...ds] = x.split(' '), t = i * 3 * o, ha = HOP_AM[h].map(n); day(b, t, 3 * o, ha, .8); hop(b, t, ha[0] + 12, .5); hop(b, t + o, ha[1] + 12, .3); hop(b, t + 2 * o, ha[2] + 12, .3); ds.forEach((d, k) => d !== '-' && hop(b, t + k * o, n(d), 1)); });
    return vang(b, 2.6); } },
  // Đêm: tiếng nền kéo dài, gió, vài nốt hộp nhạc rơi xa.
  'nen-dem': { to: -25, lam() {
    const b = Ban(96, true); gio(b, 96, 2.4);
    [['D2', 'A2', 'D3', 'F3'], ['D2', 'Bb2', 'D3', 'F3'], ['D2', 'G2', 'Bb2', 'E3'], ['D2', 'A2', 'C#3', 'F3'], ['D2', 'A2', 'D3', 'A3'], ['D2', 'Bb2', 'Eb3', 'G3'], ['D2', 'G2', 'Bb2', 'D3'], ['C#2', 'A2', 'E3', 'G3']].forEach((h, i) => { day(b, i * 12, 10, h.map(n), 1.25, 4, 5); day(b, i * 12 + 3, 5, [n(h[3]) + 12, n(h[2]) + 12], .95, 3, 4); });
    [[3, 'A5'], [4.4, 'F5'], [14, 'D6'], [15.2, 'Bb5'], [26, 'E5'], [27.1, 'G5'], [28.6, 'Bb5'], [38, 'C#6'], [40, 'A5'], [51, 'D5'], [52.3, 'A5'], [54, 'F5'], [63, 'G5'], [64.6, 'Eb5'], [75, 'Bb5'], [76.2, 'D5'], [86, 'E5'], [87.3, 'C#5'], [89.4, 'G5']].forEach(([t, x]) => hop(b, t, n(x), .55));
    return vang(b, 4.5, .45); } },
  // Ban ngày: rất nhẹ để không lấn tiếng người nói.
  'nen-ngay': { to: -31, lam() {
    const b = Ban(80, true);
    [['Dm', 'A4'], ['F', 'C5'], ['Gm', 'Bb4'], ['Dm', 'F4'], ['Bb', 'D5'], ['F', 'A4'], ['Gm', 'G4'], ['A', 'E4']].forEach(([h, c], i) => { const t = i * 10; day(b, t, 9, HOP_AM[h].map(n), 1, 3, 3); hop(b, t + 1, n(c), .6); hop(b, t + 3.5, HOP_AM[h].map(n)[2] + 12, .4); hop(b, t + 6, HOP_AM[h].map(n)[1] + 12, .35); });
    return vang(b, 3.2, .5); } },
  // Bỏ phiếu: nhịp tim nhanh dần, dàn dây rung và cao dần.
  'nen-phieu': { to: -26, lam() {
    const b = Ban(24, false); let t = .3, k = 1.15; while (t < 20.5) { tim(b, t, .65 + t / 50); t += k; k = Math.max(.72, k * .975); }
    [['D3', 'Eb3', 'A3'], ['Eb3', 'E3', 'Bb3'], ['E3', 'F3', 'B3'], ['F3', 'F#3', 'C#4']].forEach((h, i) => day(b, i * 5, 4.6, [...h.map(n), n(h[1]) + 12, n(h[2]) + 12], .75 + i * .15, 1.4, 1.2, 7.5));
    return vang(b, 2.2); } },
  // Kết quả: chừa 2,6 giây đầu cho giọng đọc.
  'nen-thang': { to: -23, lam() {
    const b = Ban(10.5, false), t = 2.6; ['D5', 'F#5', 'A5', 'D6', 'F#6', 'A6'].forEach((x, i) => hop(b, t + i * .17, n(x), 1)); ['A5', 'D6', 'F#6', 'D6'].forEach((x, i) => hop(b, t + 2 + i * .34, n(x), .8));
    day(b, t, 1.4, ['Bb2', 'F3', 'D4', 'F4'].map(n), 1.1, .15, .6); day(b, t + 1.5, 4, ['D3', 'A3', 'D4', 'F#4', 'A4'].map(n), 1.2, .3, 2); return vang(b, 2.4); } },
  'nen-thua': { to: -23, lam() {
    const b = Ban(10.5, false), t = 2.6; tim(b, t, .9); ['D6', 'A5', 'F5', 'Eb5', 'D5'].forEach((x, i) => hop(b, t + .2 + i * .52, n(x), .9 - i * .08));
    day(b, t, 1.9, ['D3', 'A3', 'F4'].map(n), 1.2, .1, .5); day(b, t + 2, 1.2, ['D3', 'Bb3', 'Eb4'].map(n), 1.2, .15, .5); day(b, t + 3.2, 3, ['D2', 'D3', 'A3', 'F4'].map(n), 1.3, .2, 2); tim(b, t + 3.2, .8); return vang(b, 3); } }
};

const chon = process.argv.slice(2);
for (const [ten, x] of Object.entries(BAI)) {
  if (chon.length && !chon.includes(ten)) continue;
  const s = x.lam(), N = s.length, lap = ['nen-cho', 'nen-dem', 'nen-ngay'].includes(ten), m = lap ? .5 : .05, het = lap ? .5 : 1.5;
  let c = 0; for (let i = 0; i < N; i++) { c = Math.max(c, Math.abs(s[i])); s[i] *= Math.min(1, i / (m * SR), (N - i) / (het * SR)); } // hai đầu nhỏ dần nên lặp không bị khựng
  for (let i = 0; i < N; i++) s[i] *= .7 / c;
  const am = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], { input: Buffer.from(s.buffer), maxBuffer: 1e8 }), I = +String(am.stderr).match(/Integrated[\s\S]*?I:\s+(-?[\d.]+)/)[1];
  const p = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-af', `volume=${(x.to - I).toFixed(2)}dB,alimiter=limit=0.7:level=0`, '-b:a', '64k', RA + ten + '.mp3'], { input: Buffer.from(s.buffer), maxBuffer: 1e8 });
  if (p.status) throw new Error(String(p.stderr)); console.log(ten, (N / SR).toFixed(1) + 's', 'gốc', I, '→', x.to, 'LUFS');
}

// Tạo các tiếng ngắn (bấm nút, lá bài, tới lượt...) hoàn toàn bằng code, không dùng file âm thanh nào của người khác.
// Chạy từ thư mục game: node tools/tao-tieng-nho.mjs [tên...]   (cần ffmpeg)
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const SR = 44100, TAU = Math.PI * 2, RA = fileURLToPath(new URL('../public/tieng/nho/', import.meta.url)), hz = m => 440 * 2 ** ((m - 69) / 12);
const may = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ban = giay => ({ d: new Float32Array(giay * SR | 0), r: may(77) });
const cong = (b, t, dai, f) => { const a = t * SR | 0; for (let i = 0; i < dai * SR && a + i < b.d.length; i++) b.d[a + i] += f(i / SR); };
// Nhiễu qua lọc dải, tần số giữa đổi theo thời gian: tiếng giấy, tiếng gió.
const xoet = (b, t, dai, f0, f1, q, to, vao = .15) => { let lo = 0, ba = 0; cong(b, t, dai, s => { const p = s / dai, f = f0 * (f1 / f0) ** p, k = 2 * Math.sin(Math.PI * Math.min(f, 9000) / SR), hi = (b.r() * 2 - 1) - lo - q * ba; ba += k * hi; lo += k * ba; return ba * to * Math.min(1, p / vao) * (1 - p) ** 1.6; }); };
const lach = (b, t, f, to, tat = 90) => { let lo = 0; cong(b, t, .06, s => { const n = b.r() * 2 - 1; lo += (n - lo) * f; return (n - lo) * Math.exp(-s * tat) * to; }); };
const go = (b, t, f, to, tat = 45, roi = .6) => { let ph = 0; cong(b, t, .25, s => { ph += TAU * f * (1 + roi * Math.exp(-s * 60)) / SR; return Math.sin(ph) * Math.exp(-s * tat) * Math.min(1, s * 900) * to; }); };
const chuong = (b, t, m, to, dai = 1.4, tat = 3.2) => { const f = hz(m); cong(b, t, dai, s => (Math.sin(TAU * f * s) * Math.exp(-s * tat) + .35 * Math.sin(TAU * f * 2.01 * s) * Math.exp(-s * tat * 1.7) + .18 * Math.sin(TAU * f * 4.1 * s) * Math.exp(-s * 12)) * Math.min(1, s * 600) * Math.min(1, (dai - s) * 20) * to); };
const trong = (b, t, f, to, tat = 7) => { let ph = 0; cong(b, t, .9, s => { ph += TAU * (f + f * 1.6 * Math.exp(-s * 28)) / SR; return Math.tanh(2.2 * Math.sin(ph)) * Math.exp(-s * tat) * Math.min(1, s * 400) * to; }); };
const vang = (b, to = .25, giu = .45) => { for (const [ms, g] of [[31, 1], [47, .8], [71, .62], [97, .5], [139, .36]]) { const n = ms * SR / 1000 | 0; for (let i = n; i < b.d.length; i++) b.d[i] += b.d[i - n] * to * g * giu; } };

const T = {
  // Nút
  bam: [.12, b => { go(b, 0, 620, .5, 75); lach(b, 0, .4, .25, 160); }, -24],
  chon: [.2, b => { go(b, 0, 740, .5, 45); go(b, .045, 1110, .35, 45); }, -23],
  chinh: [.5, b => { go(b, 0, 300, .7, 30); chuong(b, .02, 74, .25, .45, 9); chuong(b, .08, 81, .22, .4, 9); }, -21],
  tin: [.3, b => { go(b, 0, 880, .4, 28, .15); go(b, .07, 1320, .35, 28, .15); }, -25],
  loi: [.3, b => { go(b, 0, 210, .6, 22, .1); go(b, .11, 170, .6, 22, .1); }, -23],
  // Lá bài
  lat: [.3, b => { xoet(b, 0, .16, 1800, 4200, .7, .5); lach(b, .11, .5, .6, 110); }, -22],
  rut: [.32, b => { xoet(b, 0, .24, 1400, 3600, .55, .6, .4); lach(b, .2, .6, .3, 140); }, -23],
  danh: [.55, b => { xoet(b, 0, .2, 900, 2600, .6, .5, .5); lach(b, .17, .35, 1.1, 70); go(b, .17, 150, .9, 24, .9); vang(b); }, -18],
  bo: [.3, b => { xoet(b, 0, .17, 3000, 1100, .6, .5); lach(b, .14, .3, .5, 100); }, -24],
  chia: [1.5, b => { for (let k = 0; k < 15; k++) { const t = k * .088 + b.r() * .012; xoet(b, t, .08, 1700 + b.r() * 700, 3600, .6, .4); lach(b, t + .05, .45, .45, 130); } }, -21],
  // Điểm nhấn theo nhóm lá: đỏ (vote), xanh (giúp), tím (hại), đêm, vàng
  do: [.8, b => { trong(b, 0, 62, .8, 8); trong(b, .13, 50, .5, 9); lach(b, 0, .3, .3, 60); vang(b); }, -18],
  xanh: [1.1, b => { chuong(b, 0, 74, .3); chuong(b, .08, 78, .28); chuong(b, .16, 81, .28); vang(b); }, -23],
  tim: [1, b => { chuong(b, 0, 57, .35, .9, 4); chuong(b, .03, 58, .3, .9, 4); chuong(b, .12, 51, .35, .8, 4); vang(b); }, -20],
  dem: [1.3, b => { chuong(b, 0, 69, .3, 1.2, 2.6); chuong(b, .14, 76, .25, 1.1, 2.6); xoet(b, 0, .9, 500, 900, .25, .18, .5); vang(b); }, -23],
  vang: [.8, b => { go(b, 0, 260, .9, 26, .8); lach(b, 0, .3, .6, 80); go(b, .17, 240, .8, 26, .8); lach(b, .17, .3, .5, 80); vang(b); }, -20],
  // Việc lớn
  hu: [2.6, b => { let ph = 0; cong(b, 0, 2.5, s => { const f = s < .5 ? 260 + 330 * Math.sin(Math.PI * s) : s < 1.5 ? 590 - 25 * (s - .5) : 565 * (1 - .42 * ((s - 1.5) / 1) ** 1.5); ph += TAU * f * (1 + .012 * Math.sin(TAU * 5.2 * s) * Math.min(1, s)) / SR; return (Math.sin(ph) + .42 * Math.sin(2 * ph) + .2 * Math.sin(3 * ph) + .06 * (b.r() * 2 - 1)) * Math.min(1, s * 6) * Math.min(1, (2.5 - s) * 1.4) * .4; }); vang(b, .4, .7); }, -22],
  chet: [2, b => { trong(b, 0, 46, .9, 3.4); for (const m of [38, 45, 50, 53]) chuong(b, 0, m, .22, 1.9, 1.7); vang(b); }, -18],
  // Tới lượt mình: ba tiếng chuông đi lên, đủ sáng để nghe khi đang nhắm mắt, lặp lại hai lần
  toiluot: [1.7, b => { for (const t of [0, .62]) { chuong(b, t, 76, .45, 1, 4); chuong(b, t + .13, 81, .45, 1, 4); chuong(b, t + .26, 88, .5, 1, 4); } vang(b); }, -14],
  tic: [.1, b => { go(b, 0, 1250, .6, 90, .2); lach(b, 0, .5, .3, 200); }, -22]
};
const can = process.argv.slice(2);
for (const [ten, [dai, lam, to]] of Object.entries(T)) {
  if (can.length && !can.includes(ten)) continue;
  const b = ban(dai); lam(b); const N = b.d.length, ra = SR * .012 | 0; for (let i = 0; i < ra; i++) b.d[N - 1 - i] *= i / ra;
  // Độ to: lấy đoạn 50 ms to nhất làm mốc, rồi chặn đỉnh ở -1.5 dB.
  const w = SR * .05 | 0; let max = 0, s = 0, dinh = 0; for (let i = 0; i < N; i++) { s += b.d[i] ** 2; if (i >= w) s -= b.d[i - w] ** 2; if (s > max) max = s; } const g0 = 10 ** ((to + 6) / 20) / Math.sqrt(max / Math.min(w, N));
  for (const x of b.d) dinh = Math.max(dinh, Math.abs(x)); const g = Math.min(g0, .84 / dinh), pcm = new Int16Array(N); b.d.forEach((x, i) => { pcm[i] = Math.max(-1, Math.min(1, x * g)) * 32767; });
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 's16le', '-ar', SR, '-ac', 1, '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', `${RA}${ten}.mp3`], { input: Buffer.from(pcm.buffer) });
  if (r.status) throw new Error(r.stderr); console.log(ten.padEnd(8), dai + 's', 'đỉnh', (20 * Math.log10(dinh * g)).toFixed(1), g < g0 ? '(chạm trần)' : '');
}

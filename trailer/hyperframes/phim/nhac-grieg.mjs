// Nhạc phim từ bản thu thật "In the Hall of the Mountain King" của Grieg, dàn nhạc Musopen (Czech National Symphony Orchestra), thuộc phạm vi công cộng.
// Nguồn: https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { SR, TAU, n, Ban, cong, hop, day, gio, tim, vang } from '../../../game/tools/nhac-cu.mjs';
import './assets/moc.js';
const { DAU, HET, mo, v1, v2, v3 } = globalThis.MOC, { v1: a1, v2: a2, v3: a3 } = DAU, Lang = a2 + v2.treo, Nin = a3 + v3.im, no = a3 + v3.no, vo = a3 + v3.vo, te = a3 + v3.ten;
// [phim từ, tới, bản thu từ, tới, dB lúc đầu, dB lúc cuối, vào dần, ra dần]
// Dàn nhạc thật chơi không đều như máy, để nguyên thì lệch với hình và tiếng động tới 0,1 giây, nghe như bị lag.
// Nên mỗi ô nhịp được kéo giãn riêng cho vừa lưới của phim. PHACH: [số thứ tự phách, giây trong bản thu].
const SOM = .035, PHACH = {
  mot: [[4, 2.531], [7, 4.331], [11, 6.676], [15, 8.987], [19, 11.204], [23, 13.433], [27, 15.674], [31, 17.915], [35, 20.074], [36, 20.631]],
  hai: [[103, 58.085], [107, 60.140], [111, 62.276], [115, 64.331], [119, 66.421], [121, 67.420]],
  ba: [[267, 125.295], [271, 126.549], [275, 127.826], [279, 129.080], [283, 130.311], [287, 131.576], [291, 132.760], [295, 133.945]],
};
// t: giây trong phim của phách đầu; buoc: mỗi phách dài bao nhiêu; g0, g1: dB đầu và cuối
const theo = (ds, t, buoc, g0, g1, vao, raa) => ds.slice(1).map(([k, y], i) => { const [k0, x] = ds[i], p = (ds.length - 1), T = x => t + (x - ds[0][0]) * buoc - SOM, dau = i === 0, cuoi = i === p - 1; return [Math.max(0, T(k0)), T(k), x, y, g0 + (g1 - g0) * i / p, g0 + (g1 - g0) * (i + 1) / p, dau ? vao : 0, cuoi ? raa : 0, true]; });
// [phim từ, tới, bản thu từ, tới, dB lúc đầu, dB lúc cuối, vào dần, ra dần, có nối liền đoạn sau không]
const DOAN = [
  ...theo(PHACH.mot, 0, .5, 20, 20, .3, .03),                              // mở đầu và ván một: câu nhạc bắt đầu lúc bài nổ, đổi giọng lúc lật ra Sói
  [a1 + v1.lo, a2, 116.73, 118.742, -1, 0, .008, .05],                    // Linh thắng: cả dàn chơi nốt nửa cuối của câu nhạc
  [a2 - .02, a2 + .82, 143.19, 144.03, -1, -1, .01, .2],                  // rồi chốt đúng lúc sang ván hai, ngân qua tên ván
  ...theo(PHACH.hai, a2, .5, 14, 15, .5, .03),                            // ván hai
  [a2 + v2.cai[0], Lang, 105.582, 107.753, -8, 0, .02, .02],              // bị dồn
  [Lang - .02, Lang + .82, 143.19, 144.03, 0, 0, .01, .2],                // Linh bị treo: dồn tới đây thì có cú chốt
  ...theo(PHACH.ba, a3, .25, -.5, 3.5, .02, .02),                         // ván ba: mỗi ô nhịp đúng một giây, vote nào cũng rơi vào phách đầu
  [no - .02, no + .85, 143.19, 144.06, 1, 1, .01, .15],                   // nổ
  [vo - .02, vo + .72, 144.117, 144.857, 2, 2, .01, .2],                  // vỡ
  [vo + .4, HET, 148.739, 153.039, 0, 1, .3, .5],                         // trống rền rồi cú chót đúng lúc hiện tên
];
const FILE = fileURLToPath(new URL('./nhac-grieg.ogg', import.meta.url)); let thu;
const lay = () => { const f = DOAN.map(([p, q, x, y, g0, g1, vao, raa, noi], i) => { const L = q - p, them = noi && !raa ? .012 : 0, T = (y - x) / L; if (them) { y += them * T; raa = them; } if (noi && !vao) vao = .012; const D = L + them; return `[0:a]atrim=${x}:${y},asetpts=PTS-STARTPTS,rubberband=tempo=${T.toFixed(5)}:pitchq=quality,atrim=0:${D},volume='pow(10,(${g0}+${g1 - g0}*min(1,t/${L}))/20)':eval=frame,afade=t=in:d=${vao},afade=t=out:st=${D - raa}:d=${raa},adelay=${Math.round(p * 1000)}:all=1[a${i}]`; }).join(';') + ';' + DOAN.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${DOAN.length}:normalize=0,apad=whole_dur=${HET}[r]`;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', FILE, '-filter_complex', f, '-map', '[r]', '-ar', SR, '-ac', 2, '-f', 'f32le', '-'], { maxBuffer: 1e9 }); if (r.status) throw new Error(String(r.stderr)); return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 2); };
const bom = (b, t, to) => { let ph = 0; cong(b, t, 1.6, s => { ph += TAU * (40 + 70 * Math.exp(-s * 22)) / SR; return (Math.tanh(1.8 * Math.sin(ph)) * Math.exp(-s * 3.2) + (b.r() * 2 - 1) * .3 * Math.exp(-s * 60)) * Math.min(1, s * 500) * to; }, .4, .2); };
const chum = (b, t, dai, to, nguoc = false) => { let l = 0, l2 = 0; cong(b, t, dai, s => { const x = b.r() * 2 - 1; l += (x - l) * .55; const h = x - l; l2 += (h - l2) * .7; return l2 * (nguoc ? (s / dai) ** 3 : Math.exp(-s * 2.4) * Math.min(1, s * 700)) * to; }, .2, .16); };
const ket = (b, t, dai, to) => { let l = 0, k = 0; cong(b, t, dai, s => { const p = s / dai, f = 95 + 60 * Math.sin(Math.PI * p); k += f / SR; const x = k % 1 < .12 ? b.r() * 2 - 1 : 0; l += (x - l) * .3; return l * Math.sin(Math.PI * p) ** 2 * to; }, .5, .2); };
export default function nhac(h, tai) {
  thu ??= lay(); const b = Ban(HET, false, h); gio(b, HET, .7);
  // Chỉ thêm cú đập ở đầu mỗi ván, và hộp nhạc lặp lại câu của Grieg ở hai chỗ lặng
  bom(b, mo.no, .7); chum(b, mo.no, 1.3, .4); chum(b, a1 - .8, .8, .5, true); [[a1, .8], [a1 + v1.lat, .9], [a1 + v1.lo, .8], [a2, .8], [a2 + v2.thay, .9], [Lang, .7], [a3, 1.1], [no, 1.1], [vo, 1.1], [te, 1.2]].forEach(([t, to]) => { bom(b, t, to); chum(b, t, 1.4, to * .4); });
  chum(b, a1 + v1.lat - .8, .8, .5, true); chum(b, a1 + v1.lo - .6, .6, .6, true); chum(b, a2 + v2.thay - .5, .5, .5, true); [1.5, 2.5, 3.5].forEach(d => tim(b, a2 + d, .5));
  ket(b, Lang + .7, .8, .5); ket(b, Lang + 1.8, .8, .35); day(b, Lang + .2, 2.2, [n('B1'), n('F#2')], .5, .6, .3); [['B5', .95], ['C#6', 1.22], ['D6', 1.52], ['E6', 1.88], ['F#6', 2.35]].forEach(([x, d]) => hop(b, Lang + d, n(x) - 12, 1.1)); chum(b, a3 - .6, .6, .5, true);
  ['B5', 'C#6', 'D6', 'E6', 'F#6', 'D6', 'F#6'].forEach((x, i) => hop(b, te + .9 + i * .25, n(x), .5));
  // Cho mấy cú chốt ngân thêm trong phòng vang, nối êm sang đoạn sau
  const k = tai ? 1 : 0; for (const [p, q, to] of [[a2 - .3, a2 + .85, .55], [Lang, Lang + .85, .6], [te - .1, te + 1.2, .4]]) for (let i = Math.round(p * SR); i < q * SR; i++) b.v[i] += thu[2 * i + k] * to;
  const x = vang(b, 2.8); for (let i = 0; i < x.length; i++) { const t = i / SR; x[i] = (t > Nin && t < no - .03 ? x[i] * Math.max(0, 1 - (t - Nin) / .05) : x[i]) + (thu[2 * i + k] || 0) * 1.9; } return x;
}

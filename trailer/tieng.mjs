// Phần tiếng của trailer: nhạc viết riêng theo mốc cảnh, cộng tiếng động và giọng dẫn có sẵn của game. Không dùng âm thanh của người khác.
// node trailer/tieng.mjs <file wav ra>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SR, TAU, hz, n, Ban, cong, hop, day, gio, tim, vang } from '../game/tools/nhac-cu.mjs';
import { DAI, M, LOI, DANH, DON, NHAT } from './moc.mjs';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const ra = process.argv[2], N = s => s.split(' ').map(n);

// ---------- Nhạc cụ riêng cho đoạn cao trào ----------
const trong = (b, t, to) => { let ph = 0; cong(b, t, 1.2, s => { ph += TAU * (42 + 125 * Math.exp(-s * 24)) / SR; return (Math.tanh(3 * Math.sin(ph)) * Math.exp(-s * 4.6) + (b.r() * 2 - 1) * .5 * Math.exp(-s * 90)) * Math.min(1, s * 900) * to; }, .42, .16); };
const gat = (b, t, ms, to) => day(b, t, .09, ms, to, .015, .11);
// Trống con: nhiễu ngắn cộng một tiếng da trống
const lach = (b, t, to) => { let ph = 0, l = 0; cong(b, t, .22, s => { const x = b.r() * 2 - 1, h = x - l; l = x; ph += TAU * (190 + 90 * Math.exp(-s * 50)) / SR; return (h * .55 * Math.exp(-s * 26) + Math.sin(ph) * .5 * Math.exp(-s * 32)) * to; }, .2, .12); };
// Chũm chọe: nhiễu cao tắt chậm. nguoc: vang ngược, dâng lên rồi cắt.
const chum = (b, t, dai, to, nguoc = false) => { let l = 0, l2 = 0; cong(b, t, dai, s => { const x = b.r() * 2 - 1; l += (x - l) * .55; const h = x - l; l2 += (h - l2) * .8; const e = nguoc ? (s / dai) ** 3 : Math.exp(-s * 2.6) * Math.min(1, s * 900); return l2 * e * to; }, .3, .16); };
// Tiếng dâng: nhiễu lọc hẹp trượt lên, cộng một âm trượt hai quãng tám
const dang = (b, t, dai, to) => { let lo = 0, ba = 0, ph = 0, ph2 = 0; cong(b, t, dai, s => { const p = s / dai, f = 220 * 2 ** (p * 4.6), q = 2 * Math.sin(Math.PI * Math.min(f, 6500) / SR), hi = (b.r() * 2 - 1) - lo - .3 * ba; ba += q * hi; lo += q * ba; ph += TAU * 73.4 * 4 ** (p * p) / SR; ph2 += TAU * 74.3 * 4 ** (p * p) / SR; return (ba * .5 + (Math.tanh(2 * Math.sin(ph)) + Math.tanh(2 * Math.sin(ph2))) * .22 * (.6 + .4 * Math.sin(TAU * (4 + 12 * p) * s))) * p ** 1.8 * to; }, .34, .12); };
// Kèn gầm: răng cưa trầm, bộ lọc mở ra rồi khép
const gam = (b, t, dai, ms, to) => { for (const m of ms) for (const c of [-.09, 0, .08]) { const f = hz(m + c); let ph = b.r(), l = 0, l2 = 0; cong(b, t, dai, s => { ph = (ph + f / SR) % 1; const mo = Math.min(1, s / .06) * Math.exp(-s * 1.1), k = .012 + .2 * mo; l += (ph * 2 - 1 - l) * k; l2 += (l - l2) * k; return Math.tanh(l2 * 3) * Math.min(1, s * 60) * Math.min(1, (dai - s) * 3) * Math.exp(-s * .55) * to; }, .11, .05); } };
// Hợp xướng "a": sóng nhiều bội âm, bội nào gần các đỉnh cộng hưởng của giọng người thì to
const BANG = new Map(); const bangA = f => { const k0 = Math.round(f); if (!BANG.has(k0)) { const w = new Float32Array(2048); for (let k = 1; k * f < 5200 && k < 60; k++) { const q = k * f, e = [[700, 130, 1], [1150, 150, .55], [2700, 260, .16], [3400, 300, .08]].reduce((a, [c, r, g]) => a + g * Math.exp(-(((q - c) / r) ** 2) / 2), .035) / k ** .35; for (let i = 0; i < 2048; i++) w[i] += Math.sin(TAU * k * i / 2048 + k * k) * e; } let c = 0; for (const x of w) c = Math.max(c, Math.abs(x)); BANG.set(k0, w.map(x => x / c)); } return BANG.get(k0); };
const ca = (b, t, dai, ms, to, vao = .25, raa = .8) => { for (const m of ms) for (let c = 0; c < 4; c++) { const f = hz(m + (b.r() - .5) * .22), w = bangA(f), v = 4.6 + b.r(), tr = b.r() * .05; let ph = b.r() * 2048; cong(b, t + tr, dai + raa, s => { ph += f * (1 + .006 * Math.min(1, s) * Math.sin(TAU * v * s)) * 2048 / SR; return w[ph & 2047] * Math.min(1, s / vao) ** 2 * (s > dai ? Math.max(0, 1 - (s - dai) / raa) : 1) * to; }, .045, .07); } };

function nhac(hat) {
  const b = Ban(DAI, false, hat), im = Ban(DAI, false, hat + 1); // im: phần sau khoảng lặng, tách riêng để đuôi vang phía trước không tràn vào
  gio(b, 50, .6); const Hd = N('D3 A3 F4'), Hb = N('Bb2 F3 D4'), Hf = N('F3 C4 A4'), Ha = N('A2 E3 C#4'), Hg = N('G2 D3 Bb3');
  // Mở đầu: hộp nhạc ấm
  day(b, 0, 4.6, Hd, .7, .8, .8); [[.25, 'A5'], [.75, 'D6'], [1.25, 'F5'], [1.75, 'A5'], [2.25, 'E5'], [2.5, 'Bb5'], [3, 'D6'], [3.5, 'F5'], [4, 'Bb5'], [4.5, 'A5']].forEach(([t, x]) => hop(b, t, n(x), .9));
  [2.5, 3.5, 4.5].forEach(t => trong(b, t, .35)); chum(b, 4.2, .8, .35, true); trong(b, M.bai, .8); day(b, M.bai, 1.8, Hb, .9, .1, .3); trong(b, M.lat, .9); hop(b, M.lat, n('D6'), 1); hop(b, M.lat + .12, n('F6'), .9); chum(b, 6.2, .8, .5, true);
  // Bảng tên mỗi ván: cú đập, lần sau nặng hơn lần trước
  [[M.v1, .9, 'D2 D3 A3'], [M.v2, 1.15, 'Bb1 Bb2 F3'], [M.v3, 1.45, 'D1 D2 G#2']].forEach(([t, to, h], i) => { trong(b, t, to); trong(b, t + .25, to * .6); gam(b, t, 1.5, N(h), .5 + i * .3); chum(b, t, 1.2, .3 + i * .15); });
  // Ván một: gảy lén lút, thưa trống
  const lap = (t0, t1, H, to, chia, tr) => { let i = 0; for (let t = t0; t < t1 - .01; t += chia, i++) { const h = H[Math.floor((t - t0) / 2 + 1e-6) % H.length]; gat(b, t, i % 2 ? [h[1], h[2]] : h, to * (i % 4 ? .8 : 1.3)); } for (let t = t0; t < t1 - .01; t += 1) trong(b, t, tr); };
  lap(M.soi1, M.tromLam, [Hd, Hb], .6, .5, .3); [8.75, 9.25, 9.75].forEach((t, i) => hop(b, t, n(['A5', 'G#5', 'A5'][i]), .7));
  trong(b, M.tromLam, 1.1); gam(b, M.tromLam, 1.4, N('D2 G#2'), .7); lap(M.noi1, M.chi1, [Hd, Ha], .7, .25, .45); [[14.9, 'D6'], [15.4, 'C#6'], [15.9, 'Bb5'], [16.4, 'A5'], [16.9, 'G#5']].forEach(([t, x]) => hop(b, t, n(x), .8));
  day(b, M.chi1, 1.8, N('A2 G3 C#4 Bb4'), 1, .8, .08, 9); chum(b, 18.4, 1.1, .6, true);
  // Ván hai: tối hơn, nhịp tim, rồi một câu buồn
  for (let t = M.can; t < M.sang; t += 1) tim(b, t, .7); day(b, M.can, 3.8, N('D2 Eb2 A2'), 1.1, .5, .3, 6); day(b, M.soi2, 2.3, N('D4 F4 A4'), .7, 1, .3); trong(b, M.sang, .8); day(b, M.sang, 1.3, N('D3 F3 G#3'), 1, .05, .3);
  lap(M.noi2, M.cai, [Hb, Hf], .7, .5, .35); [[27.1, 'D6'], [27.6, 'C6'], [28.1, 'A5'], [28.6, 'F5'], [29.1, 'A5']].forEach(([t, x]) => hop(b, t, n(x), 1));
  lap(M.cai, M.v3 - .1, [Hg, Ha], .95, .25, .6); day(b, M.cai, 4.2, N('G4 Bb4'), .8, 2, .1, 8); day(b, M.khong, 1.8, N('A4 C#5 G5'), .9, 1.2, .08, 11); chum(b, 32.8, 1.2, .8, true);
  // Ván ba: trống dồn
  for (let t = M.danh, i = 0; t < M.don; t += .25, i++) { const h = [Hd, Hd, Hb, Hb, Hg, Ha][Math.min(5, Math.floor(i / 4))]; gat(b, t, [h[0] - 12, ...h], i % 4 ? 1 : 1.5); trong(b, t, [1, .25, .5, .35][i % 4]); if (i % 4 === 2) lach(b, t, .7); }
  DANH.forEach(([t], i) => { trong(b, t, .8 + i * .1); hop(b, t, n(['D5', 'F5', 'G#5', 'A5', 'Bb5', 'D6'][i]), .9); });
  // Dồn: mọi thứ dâng lên, nửa cung một
  dang(b, M.don, M.lang - M.don, 1.05); for (let i = 0; i < 9; i++) { const g = N('D3 A3 D4 G#4').map(x => x + i); day(b, M.don + i, 1, g, .8 + i * .1, .1, .06, 8 + i); }
  { let t = M.don; while (t < M.lang - .02) { const p = (t - M.don) / 9, k = p < .4 ? .5 : p < .7 ? .25 : p < .89 ? .125 : .0625; trong(b, t, k > .2 ? .7 + p * .4 : .4 + p * .3); lach(b, t, .25 + p * .7); t += k; } } DON.forEach((t, i) => trong(b, t, .9 + i * .04));
  ca(b, 45.5, 4.9, N('D4 A4'), .5, 4, .1); chum(b, M.lang - 2.4, 2.4, 1.3, true); [M.ba, M.ba + .25, M.ba + .5].forEach(t => { trong(b, t, 1.4); gam(b, t, .4, N('D2 G#2'), .8); });
  // Lặng: một nhịp tim, rồi hộp nhạc nhắc lại câu của Linh, chậm và lẻ loi
  tim(im, M.lang + .65, .5); [[M.treo, 'D6'], [M.treo + .55, 'C6'], [M.treo + 1.1, 'A5'], [M.treo + 1.75, 'F5']].forEach(([t, x], i) => hop(im, t, n(x), .55 - i * .05)); chum(im, M.no - .55, .55, .5, true);
  // Bùng nổ: hợp xướng, kèn gầm, trống lớn
  const HD = [['D2 D3 A3', 'D4 F4 A4 D5'], ['Bb1 Bb2 F3', 'D4 F4 Bb4 D5'], ['G1 G2 D3', 'D4 G4 Bb4 D5'], ['A1 A2 E3', 'C#4 E4 A4 E5'], ['D2 D3 A3', 'D4 F4 A4 F5']];
  for (const d of [0, .05]) trong(im, M.no + d, 1.7); chum(im, M.no, 3, 1.1); for (let i = 0; i < 5; i++) { const t = M.no + i * 2, dai = i === 4 ? 1.4 : 1.9; gam(im, t, dai + .1, N(HD[i][0]), 1.25); ca(im, t, dai, N(HD[i][1]), 1.05, i ? .12 : .05, .5); day(im, t, dai, N(HD[i][1]).map(x => x + 12), .8, .05, .3); chum(im, t, 1.6, .7); }
  for (let t = M.no, i = 0; t < M.ten - .01; t += .25, i++) { const nhanh = t >= M.dan; trong(im, t, nhanh ? [1.2, .7, .9, .7][i % 4] : [1.25, .3, .6, .75, 1, .3, .75, .5][i % 8]); if (i % 4 === 2 || nhanh) lach(im, t, nhanh ? .8 : 1); if (nhanh) { trong(im, t + .125, .4); const h = N('D3 A3 D4 F4').map(x => x + (i >> 2) % 3); gat(im, t, h, 1.6); gat(im, t + .125, h, 1.1); } }
  hop(im, M.no, n('D6'), 1.6); [0, .5, 1, 1.75].forEach((d, i) => { hop(im, M.kq1 + d, n(['D6', 'C6', 'A5', 'F5'][i]), 1.5); hop(im, M.kq3 + d, n(['D6', 'C6', 'A5', 'Bb5'][i]), 1.5); }); chum(im, M.ten - 1.2, 1.2, 1, true);
  // Tên game
  trong(im, M.ten, 1.8); trong(im, M.ten + .06, 1.2); chum(im, M.ten, 3, 1); gam(im, M.ten, 3, N('D1 D2 A2'), 1.3); ca(im, M.ten, 2.6, N('D4 A4 D5'), .9, .05, 1.4); day(im, M.ten, 3, N('D2 D3 A3 D4 F4 A4'), 1.2, .05, 1.4); ['D6', 'A5', 'F5', 'A5', 'D6'].forEach((x, i) => hop(im, M.ten + .3 + i * .5, n(x), .9));
  hop(im, M.chot + .1, n('G#5'), .8); hop(im, M.chot + .34, n('D5'), .8); trong(im, M.chot + 1.4, .9);
  const a = vang(b, 2.2), c = vang(im, 2.6), cat = Math.round((M.lang - .01) * SR), het = Math.round(.05 * SR); for (let i = 0; i < a.length; i++) a[i] = a[i] * (i < cat ? 1 : Math.max(0, 1 - (i - cat) / het)) + c[i]; return a;
}
const [T, P] = [11, 29].map(nhac); const xen = new Float32Array(T.length * 2), DUONG = [[0, .85], [7, .8], [34, .72], [41, .5], [50, .42], [M.lang, .42], [M.lang + .1, .6], [M.no - .1, .6], [M.no, .56], [DAI, .56]]; for (let i = 0, j = 0; i < T.length; i++) { const s = i / SR; while (j < DUONG.length - 2 && s >= DUONG[j + 1][0]) j++; const [a, x] = DUONG[j], [z, y] = DUONG[j + 1], to = x + (y - x) * Math.min(1, (s - a) / (z - a)); xen[2 * i] = Math.tanh(T[i] * to) * .95; xen[2 * i + 1] = Math.tanh(P[i] * to) * .95; } // bão hòa mềm thay cho nén: chỗ to vẫn to hơn chỗ nhỏ
fs.writeFileSync(ra + '.nhac.f32', Buffer.from(xen.buffer));

const K = 'game/public/tieng/nho/', d = (f, t, to) => [K + f + '.mp3', t, to];
const DONG = [d('chon', .45, .8), d('tin', .75, .6), ...[2.7, 3.15, 3.6, 4.05].map(t => d('tin', t, .55)), d('chinh', 4.75, 1), d('chia', M.bai, 1), d('lat', M.lat - .02, 1.2), d('lat', M.lat + .1, 1), d('chon', 9.1, .9), d('xanh', 9.75, .9), d('chon', 11.4, .9), d('chinh', 12, .9), d('lat', M.tromLam, 1.3),
  ...[14.15, 16.05, 16.6, 17.1].map(t => d('tin', t, .8)), d('chon', 18.9, 1), d('chon', 21.6, 1), d('danh', 21.65, .9), d('chon', 23.2, .9), d('do', 23.9, 1), d('chet', M.sang + .05, 1), ...[28.8, 30.4, 30.9, 31.4, 31.75, 32.1].map(t => d('tin', t, .8)), ...DANH.map(([t]) => d('danh', t, 1.3)), ...DANH.map(([t]) => d('do', t + .22, .8)),
  ...DON.slice(3).map((t, i) => d(i % 2 ? 'chon' : 'danh', t, .7)), d('chinh', M.lang - .06, 1.2), d('hu', M.no + .05, 2.2), d('lat', M.kq1 + .1, 1.4), d('lat', M.kq1 + .5, 1.2), d('danh', M.kq3, 1.5), d('chet', M.kq3 + .1, 1.2), d('lat', M.lua, 1.5), ...NHAT.map((t, i) => d(i % 2 ? 'lat' : 'danh', t, .9)), d('tin', M.chot, 1.1)];
const vao = ['-f', 'f32le', '-ar', SR, '-ac', 2, '-i', ra + '.nhac.f32'], f = [], ten = { d: [], l: [] }; let k = 1;
const them = (loai, file, t, to, a, z) => { vao.push('-i', file); const x = `${loai}${k}`; f.push(`[${k}]${a !== undefined ? `atrim=${a}:${z},asetpts=PTS-STARTPTS,afade=t=out:st=${(z - a - .12).toFixed(2)}:d=0.12,` : ''}aresample=${SR},aformat=channel_layouts=stereo,volume=${to},adelay=${Math.round(t * 1000)}:all=1[${x}]`); ten[loai].push(`[${x}]`); k++; };
for (const [file, t, to] of DONG) them('d', file, t, to); for (const [file, t, a, z] of LOI) them('l', file, t, t > M.no && t < M.ten ? 2.2 : t > 41 && t < 48 ? 1.4 : t > 34 ? 1.05 : .8, a, z);
// Nhạc hạ xuống dưới giọng đọc rồi lên lại. Cả bản chỉ chỉnh một mức to chung và chặn đỉnh, không dùng loudnorm vì nó san phẳng cao trào.
f.push(`${ten.d.join('')}amix=inputs=${ten.d.length}:normalize=0,apad=whole_dur=${DAI}[dong]`, `${ten.l.join('')}amix=inputs=${ten.l.length}:normalize=0,apad=whole_dur=${DAI},asplit[loi][khoa]`,
  `[0][khoa]sidechaincompress=threshold=0.04:ratio=3:attack=25:release=300[nhe]`, `[nhe][dong][loi]amix=inputs=3:normalize=0,atrim=0:${DAI},afade=t=out:st=${DAI - .6}:d=0.6,volume=${process.env.TO || 1},alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000[ra]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...vao, '-filter_complex', f.join(';'), '-map', '[ra]', ra], { maxBuffer: 1e8 }); fs.rmSync(ra + '.nhac.f32'); if (r.status) throw new Error(String(r.stderr)); console.log('Xong tiếng', ra);

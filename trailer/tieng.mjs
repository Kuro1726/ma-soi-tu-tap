// Phần tiếng của trailer: nhạc viết riêng theo mốc cảnh, cộng tiếng động và giọng dẫn có sẵn của game. Không dùng âm thanh của người khác.
// node trailer/tieng.mjs <file wav ra>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SR, TAU, hz, n, Ban, cong, hop, day, gio, tim, vang } from '../game/tools/nhac-cu.mjs';
import { DAI, M, LOI, DANH } from './moc.mjs';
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
  gio(b, 36, .6); const Hd = N('D3 A3 F4'), Hb = N('Bb2 F3 D4'), Hf = N('F3 C4 A4'), Ha = N('A2 E3 C#4'), Hg = N('G2 D3 Bb3'), khuc = (c, t0, buoc, to, ds) => ds.split(' ').forEach((x, i) => x !== '-' && hop(c, t0 + i * buoc, n(x), to));
  // Mở đầu: hộp nhạc ấm. Câu bốn nốt D C A F là câu nhạc của Linh, trở lại ở mỗi ván.
  day(b, 0, 4.4, Hd, .7, .8, .5); khuc(b, .25, .5, .9, 'A5 D6 F5 A5 E5 Bb5 D6 F5'); [2.5, 3.5].forEach(t => trong(b, t, .35)); chum(b, 3.9, .6, .3, true);
  trong(b, M.linh, .35); day(b, M.linh, 2.3, Hb, .4, .6, .3); khuc(b, M.lat, .4, 1, 'D6 C6 A5 F5'); chum(b, 6.2, .8, .5, true);
  // Bảng tên ván một và hai
  [[M.v1, .9, 'D2 D3 A3'], [M.v2, 1.15, 'Bb1 Bb2 F3']].forEach(([t, to, h], i) => { trong(b, t, to); trong(b, t + .25, to * .6); gam(b, t, 1.5, N(h), .5 + i * .25); chum(b, t, 1.2, .3 + i * .12); });
  const lap = (t0, t1, H, to, chia, tr) => { let i = 0; for (let t = t0; t < t1 - .01; t += chia, i++) { const h = H[Math.floor((t - t0) / 2 + 1e-6) % H.length]; gat(b, t, i % 2 ? [h[1], h[2]] : h, to * (i % 4 ? .8 : 1.3)); } for (let t = t0; t < t1 - .01; t += 1) trong(b, t, tr); };
  // Ván một: gảy lén lút; lật ra Sói; nói dối; thắng, câu của Linh vang to
  lap(M.trom, M.lam, [Hd], .6, .5, .3); trong(b, M.lam, 1.1); gam(b, M.lam, 1.4, N('D2 G#2'), .65); lap(M.noi1, M.thang, [Hd, Ha], .7, .25, .4); khuc(b, M.noi1 + .5, .5, .7, 'D6 C#6 Bb5 A5 G#5');
  trong(b, M.thang, 1.2); chum(b, M.thang, 1.6, .5); gam(b, M.thang, 1.8, N('D2 A2 D3'), .5); day(b, M.thang, 2.7, N('D3 A3 D4 F4'), 1, .05, .3); khuc(b, M.thang + .25, .5, 1.3, 'D6 C6 A5 F5'); chum(b, M.v2 - .9, .9, .5, true);
  // Ván hai: nhịp tim, soi ra Sói, nói thật, rồi bị dồn
  for (let t = M.soi; t < M.ra; t += 1) tim(b, t, .7); day(b, M.soi, 2.5, N('D3 F3 A3'), .9, .4, .1); trong(b, M.ra, 1.1); gam(b, M.ra, 1.4, N('D2 G#2'), .65); trong(b, M.sang, 1.3); trong(b, M.sang + .3, .8); gam(b, M.sang, 1.9, N('D2 A2 G#3'), .7); chum(b, M.sang, 1.4, .4); khuc(b, M.sang + .5, .5, .8, 'A5 G#5 D5'); lap(M.noi2, M.cai, [Hb, Hf], .7, .5, .35); khuc(b, M.noi2 + .4, .5, 1, 'D6 C6 A5 F5 A5');
  lap(M.cai, M.xu, [Hg, Ha], .95, .25, .6); day(b, M.cai, 4.4, N('G4 Bb4'), .8, 1.5, .06, 8); day(b, M.cai + 2, 2.4, N('A4 C#5 G5'), .9, 1.2, .06, 11); dang(b, M.cai + .5, M.lang - M.cai - .5, .75); for (let t = M.xu; t < M.lang - .02; t += .125) { trong(b, t, .7); lach(b, t, .5); } chum(b, M.lang - 1.5, 1.5, 1, true);
  // Lặng: một nhịp tim, câu của Linh chậm và lẻ loi
  tim(im, M.lang + .45, .55); [['D6', 0], ['C6', .55], ['A5', 1.1], ['F5', 1.75]].forEach(([x, d], i) => hop(im, M.chet + .1 + d, n(x), .6 - i * .05)); chum(im, M.v3 - .5, .5, .5, true);
  // Ván ba: trống dồn, mỗi lá một cú đập, tiếng dâng lên rồi tắt phụt
  for (const d of [0, .25, .5]) trong(im, M.v3 + d, d ? .9 : 1.6); gam(im, M.v3, 1.5, N('D1 D2 G#2'), 1.1); chum(im, M.v3, 1.4, .7); chum(im, M.danh - .6, .6, .6, true);
  for (let t = M.danh, i = 0; t < M.nin - .01; t += .25, i++) { const h = [Hd, Hb, Hg, Ha, Hd, Ha][Math.floor(i / 4)].map(x => x + (i > 15 ? 1 : 0)), p = (t - M.danh) / 5.5; gat(im, t, [h[0] - 12, ...h], i % 4 ? 1 : 1.5); trong(im, t, [1, .3, .6, .45][i % 4] * (.8 + p * .5)); if (i % 4 === 2) lach(im, t, .8); if (t >= M.kho) for (let u = 0; u < .24; u += .0625) lach(im, t + u, .3 + p * .45); }
  DANH.forEach(([t], i) => { trong(im, t, 1 + i * .15); chum(im, t, .8, .3 + i * .1); hop(im, t, n(['D5', 'F5', 'A5', 'Bb5'][i]), 1); }); dang(im, M.danh + .5, M.nin - M.danh - .5, 1); for (let i = 0; i < 5; i++) day(im, M.danh + i, 1.05, N('D3 A3 D4 G#4').map(x => x + i), .8 + i * .12, .1, .06, 8 + i); ca(im, 38.5, 3, N('D4 A4'), .55, 2.4, .05); chum(im, M.nin - 1.6, 1.6, 1.2, true);
  const nhac2 = Ban(DAI, false, hat + 2); { const im = nhac2; // Bùng nổ, sau nửa giây lặng thứ hai
    for (const d of [0, .05]) trong(im, M.no + d, 1.7); chum(im, M.no, 2.4, 1.1); [[M.no, 1, 'D2 D3 A3', 'D4 F4 A4 D5'], [M.lat3, 1.5, 'Bb1 Bb2 F3', 'D4 F4 Bb4 F5']].forEach(([t, dai, x, y], i) => { gam(im, t, dai + .1, N(x), 1.25); ca(im, t, dai, N(y), 1.05, .05, .4); day(im, t, dai, N(y).map(z => z + 12), .8, .05, .3); trong(im, t, 1.5); chum(im, t, 1.5, .8); });
    for (let t = M.no, i = 0; t < M.ten - .01; t += .25, i++) { trong(im, t, [1.2, .5, .8, .7][i % 4]); if (i % 2) lach(im, t, .7); if (t >= M.ten - .5) lach(im, t + .125, .8); } khuc(im, M.no, .25, 1.5, 'D6 - C6 - A5 - F5 - A5 D6');
    trong(im, M.ten, 1.8); trong(im, M.ten + .06, 1.2); chum(im, M.ten, 3, 1); gam(im, M.ten, 3, N('D1 D2 A2'), 1.3); ca(im, M.ten, 2, N('D4 A4 D5'), .9, .05, 1.2); day(im, M.ten, 2.4, N('D2 D3 A3 D4 F4 A4'), 1.2, .05, 1.2); khuc(im, M.ten + .3, .5, .9, 'D6 A5 F5 A5 D6');
    hop(im, M.chot + .1, n('G#5'), .8); hop(im, M.chot + .34, n('D5'), .8); trong(im, M.chot + .9, .9); }
  // Ba phần cách nhau bằng hai khoảng lặng thật: đuôi vang bị cắt hẳn
  const [x, y, z] = [vang(b, 2.2), vang(im, 2.2), vang(nhac2, 2.6)], cat = (i, t) => Math.max(0, Math.min(1, 1 - (i / SR - t + .01) / .05)); for (let i = 0; i < x.length; i++) x[i] = x[i] * cat(i, M.lang) + y[i] * cat(i, M.nin) + z[i]; return x;
}
const [T, P] = [11, 29].map(nhac); const xen = new Float32Array(T.length * 2), DUONG = [[0, .85], [7, .78], [M.cai, .85], [M.lang, .8], [M.lang + .1, .45], [M.v3 - .1, .45], [M.v3, .52], [M.danh, .5], [M.nin, .56], [M.nin + .1, .56], [DAI, .56]]; for (let i = 0, j = 0; i < T.length; i++) { const s = i / SR; while (j < DUONG.length - 2 && s >= DUONG[j + 1][0]) j++; const [a, x] = DUONG[j], [z, y] = DUONG[j + 1], to = x + (y - x) * Math.min(1, (s - a) / (z - a)); xen[2 * i] = Math.tanh(T[i] * to) * .95; xen[2 * i + 1] = Math.tanh(P[i] * to) * .95; } // bão hòa mềm thay cho nén: chỗ to vẫn to hơn chỗ nhỏ
fs.writeFileSync(ra + '.nhac.f32', Buffer.from(xen.buffer));

const K = 'game/public/tieng/nho/', d = (f, t, to) => [K + f + '.mp3', t, to];
const DONG = [d('chon', .85, .8), d('tin', 1.15, .6), ...[2.6, 2.75, 2.9].map(t => d('tin', t, .55)), d('chia', M.linh, 1), d('lat', M.lat, 1.2), d('chon', 9.65, .9), d('chinh', M.lam - .1, .9), d('lat', M.lam, 1.3),
  ...[13.5, 14.3, 15].map(t => d('tin', t, .8)), ...[.3, .6, .9, 1.2].map(x => d('lat', M.thang + x, .9)), d('lat', M.soi + .1, 1.1), d('chon', M.chon + .35, .9), d('do', M.ra, 1), d('chet', M.sang, .9), ...[M.noi2 + 1.8, M.cai + .3, M.cai + .95, M.cai + 1.7, M.cai + 2.3, M.cai + 2.8, M.cai + 3.15].map(t => d('tin', t, .85)), d('chinh', M.xu + .92, 1.3), d('chet', M.chet, .6),
  ...DANH.map(([t]) => d('danh', t, 1.4)), ...DANH.map(([t]) => d('do', t + .2, .9)), d('chon', M.kho + .1, 1), d('chon', M.kho + .8, 1), d('danh', M.no - .02, 1.8), d('hu', M.no, 2.2), d('lat', M.lat3, 1.6), d('tin', M.chot, 1.1)];
const vao = ['-f', 'f32le', '-ar', SR, '-ac', 2, '-i', ra + '.nhac.f32'], f = [], ten = { d: [], l: [] }; let k = 1;
const them = (loai, file, t, to, a, z) => { vao.push('-i', file); const x = `${loai}${k}`; f.push(`[${k}]${a !== undefined ? `atrim=${a}:${z},asetpts=PTS-STARTPTS,afade=t=out:st=${(z - a - .12).toFixed(2)}:d=0.12,` : ''}aresample=${SR},aformat=channel_layouts=stereo,volume=${to},adelay=${Math.round(t * 1000)}:all=1[${x}]`); ten[loai].push(`[${x}]`); k++; };
for (const [file, t, to] of DONG) them('d', file, t, to); for (const [file, t, a, z] of LOI) them('l', file, t, t > M.linh && t < M.v1 ? 1.5 : t > M.ten ? 1.2 : t > M.v3 ? 1.5 : t > M.cai ? 1 : .85, a, z);
// Nhạc hạ xuống dưới giọng đọc rồi lên lại. Cả bản chỉ chỉnh một mức to chung và chặn đỉnh, không dùng loudnorm vì nó san phẳng cao trào.
f.push(`${ten.d.join('')}amix=inputs=${ten.d.length}:normalize=0,apad=whole_dur=${DAI}[dong]`, `${ten.l.join('')}amix=inputs=${ten.l.length}:normalize=0,apad=whole_dur=${DAI},asplit[loi][khoa]`,
  `[0][khoa]sidechaincompress=threshold=0.04:ratio=3:attack=25:release=300[nhe]`, `[nhe][dong][loi]amix=inputs=3:normalize=0,atrim=0:${DAI},afade=t=out:st=${DAI - .6}:d=0.6,volume=${process.env.TO || 1},alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000[ra]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...vao, '-filter_complex', f.join(';'), '-map', '[ra]', ra], { maxBuffer: 1e8 }); fs.rmSync(ra + '.nhac.f32'); if (r.status) throw new Error(String(r.stderr)); console.log('Xong tiếng', ra);

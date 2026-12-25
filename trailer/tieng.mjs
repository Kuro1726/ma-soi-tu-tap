// Phần tiếng của trailer: nhạc viết riêng theo mốc cảnh, cộng tiếng động và giọng dẫn có sẵn của game. Không dùng âm thanh của người khác.
// node trailer/tieng.mjs <file wav ra>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SR, TAU, n, Ban, cong, hop, day, gio, tim, vang } from '../game/tools/nhac-cu.mjs';
import { DAI, NHIP, M, VAI, NHAN, LOI } from './moc.mjs';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const ra = process.argv[2];

// Trống lớn và dây kéo ngắn cho đoạn nhanh.
const trong = (b, t, to) => { let ph = 0; cong(b, t, 1.1, s => { ph += TAU * (44 + 120 * Math.exp(-s * 24)) / SR; return Math.tanh(3 * Math.sin(ph)) * Math.exp(-s * 5) * Math.min(1, s * 500) * to; }, .42, .16); };
const gat = (b, t, ms, to) => day(b, t, .1, ms.map(n), to, .02, .12);
function nhac(hat) {
  const b = Ban(DAI, false, hat); gio(b, DAI, .9);
  // Làng lên đèn: hộp nhạc chậm rồi tắt theo mắt nhắm
  day(b, 0, 3.4, ['D3', 'A3', 'F4'].map(n), .8, .8, 1.2);
  [[.2, 'A5'], [.9, 'F5'], [1.25, 'E5'], [1.6, 'D5'], [1.95, 'Bb4'], [2.3, 'A4'], [3.1, 'D4']].forEach(([t, x]) => hop(b, t, n(x), .9));
  // Bóng tối: tiếng trầm và nhịp tim
  day(b, 3.9, 2.2, ['D2', 'Eb2'].map(n), 1.1, 1, .3, 6); tim(b, 4.2, .6); tim(b, 5.25, .9);
  // Sói hiện ra
  trong(b, M.soi, 1.3); day(b, M.soi, 2, ['D2', 'D3', 'A3', 'D4', 'F4'].map(n), 1.5, .05, .4); day(b, 7.3, 1.2, ['Eb3', 'A3', 'Eb4', 'A4'].map(n), 1, .9, .1, 11);
  // Các vai: trống theo nhịp, dây kéo ngắn
  const HA = [['D3', 'A3', 'D4'], ['D3', 'A3', 'F4'], ['Bb2', 'F3', 'D4'], ['Bb2', 'F3', 'F4'], ['G2', 'D3', 'Bb3'], ['G2', 'D3', 'D4'], ['A2', 'E3', 'C#4']];
  const TREN = ['A5', 'F5', 'D6', 'Bb5', 'G5', 'Bb5', 'C#6'];
  for (let i = 0; i < 7; i++) { const t = M.vai + i * NHIP; trong(b, t, i % 2 ? .75 : 1); trong(b, t + NHIP * .75, .4); for (let k = 0; k < 4; k++) gat(b, t + k * NHIP / 4, HA[i], k ? .8 : 1.4); hop(b, t, n(TREN[i]), 1.2); hop(b, t + NHIP / 2, n(TREN[i]) - 5, .7); }
  { const t = M.vai + 7 * NHIP; trong(b, t, 1.4); day(b, t, .75, ['D2', 'D3', 'G#3', 'D4', 'F4'].map(n), 1.6, .04, .1, 14); }
  // Buổi sáng: điệu van nhẹ, hơi tếu
  const o = .3, HB = { Dm: ['D3', 'A3', 'F4'], A: ['A2', 'G3', 'C#4'], Bb: ['Bb2', 'F3', 'D4'], F: ['F3', 'C4', 'A4'] };
  hop(b, 12.75, n('D6'), .8); hop(b, 13, n('A5'), .7); hop(b, 13.25, n('F#5'), .7); day(b, 12.7, 2.3, ['D3', 'A3', 'F#4'].map(n), .7, .5, .6);
  tim(b, M.chet, 1); day(b, M.chet, .7, ['D3', 'F3', 'G#3'].map(n), 1, .05, .5);
  ['Dm D5 F5 A5', 'Dm A5 - F5', 'A E5 G5 E5', 'A C#5 - E5', 'Bb F5 D5 F5', 'F A5 - C6', 'A Bb5 A5 G5'].forEach((x, i) => { const [h, ...d] = x.split(' '), t = 16.2 + i * 3 * o; HB[h].forEach((m, k) => day(b, t + k * o, .07, [n(m)], k ? .9 : 1.5, .015, .14)); d.forEach((y, k) => y !== '-' && hop(b, t + k * o, n(y), .75)); });
  // Bỏ phiếu: tim đập nhanh dần, dây căng lên
  { let t = 22.35, k = .8; while (t < 24.8) { tim(b, t, .9 + (t - 22) / 6); t += k; k *= .86; } }
  [['D3', 'Eb3', 'A3'], ['E3', 'F3', 'B3'], ['F3', 'F#3', 'C#4']].forEach((h, i) => day(b, 22.3 + i * .85, .8, [...h.map(n), n(h[2]) + 12], .9 + i * .25, .3, .12, 9));
  [0, .13, .26, .39].forEach((d, i) => trong(b, M.chi + .1 + d, .8 + i * .15));
  // Lật nhầm: lặng, một câu buồn
  day(b, M.lat1, .7, ['A3'].map(n), .6, .5, .05, 12); hop(b, M.dan, n('F5'), 1); hop(b, M.dan + .32, n('E5'), .9); hop(b, M.dan + .7, n('D5'), .9); day(b, M.dan, 1.5, ['D3', 'A3', 'F4'].map(n), .8, .1, .8);
  // Hà
  day(b, M.ha - .2, .95, ['D2', 'Eb2', 'A2'].map(n), 1.3, .7, .04, 10); tim(b, M.ha + .1, .8);
  trong(b, M.lo, 1.6); trong(b, M.lo + .2, .9); day(b, M.lo, 1.5, ['D2', 'D3', 'G#3', 'D4', 'F4', 'G#4'].map(n), 1.6, .03, .5);
  // Ba điện thoại, tên game: điệu van đủ dàn
  const p = .4; ['Dm A5 D6 F6', 'Bb D6 Bb5 F5', 'F C6 A5 C6'].forEach((x, i) => { const [h, ...d] = x.split(' '), t = 32 + i * 3 * p; day(b, t, 3 * p, HB[h].map(n), 1, .1, .4); trong(b, t, .5); d.forEach((y, k) => hop(b, t + k * p, n(y), 1)); hop(b, t + p, n(HB[h][1]) + 12, .5); hop(b, t + 2 * p, n(HB[h][2]) + 12, .5); });
  trong(b, M.ten, 1.5); day(b, M.ten, 3, ['D2', 'D3', 'A3', 'D4', 'F4', 'A4'].map(n), 1.5, .05, 1.6); ['D6', 'A5', 'F5', 'A5', 'D6', 'F6'].forEach((x, i) => hop(b, M.ten + .1 + i * .28, n(x), .9));
  hop(b, M.chot + .1, n('G#5'), .8); hop(b, M.chot + .34, n('D5'), .8); day(b, M.chot + .6, 1, ['D3', 'G#3', 'D4'].map(n), .5, .5, .6, 7);
  return vang(b, 2.4);
}
const [T, P] = [11, 29].map(nhac); let c = 0; for (const x of T) c = Math.max(c, Math.abs(x)); for (const x of P) c = Math.max(c, Math.abs(x));
const xen = new Float32Array(T.length * 2); for (let i = 0; i < T.length; i++) { xen[2 * i] = T[i] * .9 / c; xen[2 * i + 1] = P[i] * .9 / c; }
fs.writeFileSync(ra + '.nhac.f32', Buffer.from(xen.buffer));

const N = 'game/public/tieng/nho/', DONG = [ // [file, lúc, to]
  ...M.den.map(t => [N + 'tic.mp3', t, .9]), [N + 'hu.mp3', M.soi + .1, 1.5], [N + 'tim.mp3', M.mat, 1], ...VAI.map((v, i) => [N + (i % 2 ? 'lat' : 'danh') + '.mp3', M.vai + i * NHIP - .06, 1.1]),
  [N + 'chet.mp3', M.chet, .8], [N + 'chia.mp3', 13.1, .7], ...NHAN.map(([t]) => [N + 'tin.mp3', t, 1.1]), ...[0, .13, .26, .39].map(d => [N + 'do.mp3', M.chi + .1 + d, .7]),
  [N + 'rut.mp3', M.lat1 + .1, 1], [N + 'lat.mp3', M.lat1 + .35, 1.2], [N + 'tin.mp3', 28.05, 1], [N + 'lat.mp3', M.lat2 + .1, 1.3], [N + 'hu.mp3', M.lo + .1, 1.4], ...[0, .16, .32].map(d => [N + 'rut.mp3', M.may + d, .8]), [N + 'chet.mp3', M.ten, .5], [N + 'tin.mp3', M.chot, 1.1], [N + 'tim.mp3', M.chot + .9, .7]
];
const vao = ['-f', 'f32le', '-ar', SR, '-ac', 2, '-i', ra + '.nhac.f32'], f = [], ten = { d: [], l: [] }; let k = 1;
const them = (loai, file, t, to, a, z) => { vao.push('-i', file); const x = `${loai}${k}`; f.push(`[${k}]${a !== undefined ? `atrim=${a}:${z},asetpts=PTS-STARTPTS,afade=t=out:st=${(z - a - .12).toFixed(2)}:d=0.12,` : ''}aresample=${SR},aformat=channel_layouts=stereo,volume=${to},adelay=${Math.round(t * 1000)}:all=1[${x}]`); ten[loai].push(`[${x}]`); k++; };
for (const [file, t, to] of DONG) them('d', file, t, to); for (const [file, t, a, z] of LOI) them('l', file, t, 1.15, a, z);
f.push(`${ten.d.join('')}amix=inputs=${ten.d.length}:normalize=0,apad=whole_dur=${DAI}[dong]`, `${ten.l.join('')}amix=inputs=${ten.l.length}:normalize=0,apad=whole_dur=${DAI},asplit[loi][khoa]`,
  `[0]volume=0.85[nh]`, `[nh][khoa]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=350[nhe]`, `[nhe][dong][loi]amix=inputs=3:normalize=0,atrim=0:${DAI},afade=t=out:st=${DAI - .6}:d=0.6,loudnorm=I=-15:TP=-1.5:LRA=14,aresample=48000[ra]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...vao, '-filter_complex', f.join(';'), '-map', '[ra]', ra], { maxBuffer: 1e8 }); fs.rmSync(ra + '.nhac.f32'); if (r.status) throw new Error(String(r.stderr)); console.log('Xong tiếng', ra);

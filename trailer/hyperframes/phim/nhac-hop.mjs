// Nhạc phim kiểu cổ tích u ám: giai điệu hộp nhạc của phòng chờ trong game, đi suốt phim và lớn dần thành dàn dây, hợp xướng.
// Một giai điệu duy nhất để phim liền mạch: hộp nhạc một mình -> dây rón rén -> cả dàn -> im -> cả dàn -> hộp nhạc một mình.
import { SR, TAU, hz, n, Ban, cong, hop, day, gio, tim, vang } from '../../../game/tools/nhac-cu.mjs';
import './assets/moc.js';
const { DAU, HET, mo, v1, v2, v3 } = globalThis.MOC, N = s => s.split(' ').map(n);

// ---------- Nhạc cụ ----------
const SONG = [1.75, 1.15].map(mu => { const w = new Float32Array(4096); for (let k = 1; k <= 22; k++) for (let i = 0; i < 4096; i++) w[i] += Math.sin(TAU * k * i / 4096 + k * k * 1.7) / k ** mu * Math.exp(-((k / 17) ** 2)); let c = 0; for (const x of w) c = Math.max(c, Math.abs(x)); return w.map(x => x / c); });
// Dàn dây kéo: năm bè lệch nhau, vào nhanh hay chậm tùy câu; luc 0 êm, 1 gắt; run là số lần rung vĩ mỗi giây
const dan = (b, t, dai, ms, to, { vao = .12, ra = .35, luc = .5, run = 0, len = 0 } = {}) => { for (const m of ms) for (let c = 0; c < 5; c++) { const f = hz(m + (b.r() - .5) * .16), v = 4.8 + b.r(), tre = b.r() * .02, pr = b.r() * 6; let ph = b.r() * 4096; cong(b, t + tre, dai + ra, s => { const p = Math.min(1, s / dai); ph += f * (1 + .0035 * Math.min(1, s * 2) * Math.sin(TAU * v * s + pr)) * 4096 / SR; const i = ph & 4095, e = Math.min(1, s / vao) * (s > dai ? Math.max(0, 1 - (s - dai) / ra) ** 2 : 1) * (len ? .12 + .88 * p ** len : 1); return (SONG[0][i] * (1 - luc) + SONG[1][i] * luc) * e * to * (run ? .6 + .4 * Math.sin(TAU * run * s + pr) : 1); }, .05, .055); } };
const nay = (b, t, m, to, luc = .55) => dan(b, t, .09, [m], to * 1.5, { vao: .012, ra: .16, luc }); // vĩ nảy
// Dây bật bằng ngón
const bat = (b, t, m, to) => cong(b, t, 1.1, s => { const f = hz(m); let x = 0; for (let k = 1; k < 9; k++) x += Math.sin(TAU * k * f * s) / k ** 1.1 * Math.exp(-s * (4.2 + k * 2.6 + f / 160)); return x * Math.min(1, s * 900) * to; }, .22, .2);
const dinh = (b, t, to, m = 38) => cong(b, t, 1.8, s => { const f = hz(m) * (1 + .05 * Math.exp(-s * 30)); return ([[1, 1, 2.6], [1.5, .55, 3.6], [1.99, .35, 4.6], [2.44, .2, 6]].reduce((a, [r, g, d]) => a + g * Math.sin(TAU * f * r * s) * Math.exp(-s * d), 0) + (b.r() * 2 - 1) * .25 * Math.exp(-s * 90)) * Math.min(1, s * 700) * to; }, .3, .2);
const bom = (b, t, to) => { let ph = 0; cong(b, t, 1.6, s => { ph += TAU * (40 + 70 * Math.exp(-s * 22)) / SR; return (Math.tanh(1.8 * Math.sin(ph)) * Math.exp(-s * 3.2) + (b.r() * 2 - 1) * .3 * Math.exp(-s * 60)) * Math.min(1, s * 500) * to; }, .4, .2); };
const chuong = (b, t, m, to) => cong(b, t, 6, s => [[.5, .5, .5], [1, 1, .8], [1.19, .7, 1.1], [1.5, .4, 1.6], [2, .8, 1.4], [2.52, .3, 2.6], [3.01, .25, 3.4], [4.1, .15, 5]].reduce((a, [r, g, d]) => a + g * Math.sin(TAU * hz(m) * r * s) * Math.exp(-s * d), 0) * Math.min(1, s * 400) * to, .09, .13);
const chum = (b, t, dai, to, nguoc = false) => { let l = 0, l2 = 0; cong(b, t, dai, s => { const x = b.r() * 2 - 1; l += (x - l) * .55; const h = x - l; l2 += (h - l2) * .7; return l2 * (nguoc ? (s / dai) ** 3 : Math.exp(-s * 2.4) * Math.min(1, s * 700)) * to; }, .2, .16); };
const KHAU = new Map(), khau = f => { const k0 = Math.round(f); if (!KHAU.has(k0)) { const w = new Float32Array(2048); for (let k = 1; k * f < 4200 && k < 50; k++) { const q = k * f, e = [[640, 130, 1], [1060, 150, .5], [2600, 260, .1]].reduce((a, [c, r, g]) => a + g * Math.exp(-(((q - c) / r) ** 2) / 2), .03) / k ** .4; for (let i = 0; i < 2048; i++) w[i] += Math.sin(TAU * k * i / 2048 + k * k) * e; } let c = 0; for (const x of w) c = Math.max(c, Math.abs(x)); KHAU.set(k0, w.map(x => x / c)); } return KHAU.get(k0); };
const ca = (b, t, dai, ms, to, vao = .25, raa = .8) => { for (const m of ms) for (let c = 0; c < 5; c++) { const f = hz(m + (b.r() - .5) * .24), w = khau(f), v = 4.4 + b.r(), tre = b.r() * .05; let ph = b.r() * 2048; cong(b, t + tre, dai + raa, s => { ph += f * (1 + .006 * Math.min(1, s) * Math.sin(TAU * v * s)) * 2048 / SR; return w[ph & 2047] * Math.min(1, s / vao) ** 1.5 * (s > dai ? Math.max(0, 1 - (s - dai) / raa) : 1) * to; }, .036, .07); } };
const ket = (b, t, dai, to) => { let l = 0, k = 0; cong(b, t, dai, s => { const p = s / dai, f = 95 + 60 * Math.sin(Math.PI * p); k += f / SR; const x = k % 1 < .12 ? b.r() * 2 - 1 : 0; l += (x - l) * .3; return l * Math.sin(Math.PI * p) ** 2 * to; }, .5, .2); };

// ---------- Bản nhạc ----------
const HA = { Dm: 'D3 A3 F4', Bb: 'Bb2 F3 D4', F: 'F2 C4 A3', Gm: 'G2 D4 Bb3', A: 'A2 E4 C#4', Edim: 'E3 G3 Bb3' }, P = .5;
// Một ô nhịp van: "hợp âm nốt nốt nốt"; giai điệu và đệm giao cho nhạc cụ nào thì tùy cảnh
const van = (b, t, ds, dieu, dem) => ds.forEach((x, i) => { const [h, ...ns] = x.split(' '), u = t + i * 3 * P, [tr, ...tren] = N(HA[h]); dem?.(u, tr, tren); ns.forEach((m, k) => m !== '-' && dieu(u + k * P, n(m), ns[k + 1] === '-' ? 2 * P : P)); });
const dap = (b, t, to, ms, dai = 1.1) => { bom(b, t, to); dinh(b, t, to * .8); chum(b, t, 1.6, to * .5); dan(b, t, dai, N(ms), to * .8, { vao: .02, ra: .9, luc: .8 }); };
export default function nhac(h) {
  const Lang = DAU.v2 + v2.treo, Nin = DAU.v3 + v3.im, [A, B, C, E] = [0, 1, 2, 3].map(i => Ban(HET, false, h + i)), { v1: a1, v2: a2, v3: a3 } = DAU;
  { const b = A; gio(b, Lang, .9);
    // Mở: hộp nhạc một mình, lá bài nổ thì dây vào đỡ
    day(b, 0, 1.5, N('D2 A2'), .8, .4, .6);
    van(b, 0, ['Dm A5 F5 E5', 'Dm D5 - A4', 'Bb D5 F5 Bb5'], (t, m) => hop(b, t, m, 1.25), (t, tr, tren) => { if (t < 1) return; bat(b, t, tr, 1); tren.forEach((m, k) => bat(b, t + (k + 1) * P, m, .5)); });
    bom(b, mo.no, .8); chum(b, mo.no, 1.4, .5); day(b, mo.no, 3, N('D3 F3 A3'), .8, .2, .6); mo.may.forEach((t, i) => hop(b, t, n(['D6', 'F6', 'A6', 'D6', 'A6'][i]), .35)); dan(b, 4, 1.5, N('A2 E3 G3 C#4'), .7, { vao: .3, ra: .06, luc: .4, run: 11, len: 2 }); chum(b, 4.4, 1.1, .6, true);
    // Ván một: đi rón rén, dây bật ngón
    dap(b, a1, .9, 'D2 A2 D3'); chuong(b, a1, 50, .8);
    van(b, a1 + 1, ['Gm G5 Bb5 A5', 'Edim G5 E5 C#5'], (t, m) => { hop(b, t, m, .9); bat(b, t, m - 12, .55); }, (t, tr, tren) => { bat(b, t, tr, 1.25); bat(b, t + P, tren[0], .6); bat(b, t + 2 * P, tren[1], .6); bat(b, t + 2.5 * P, tr + 1, .5); });
    dan(b, a1 + v1.trao, 1, N('A3 C#4 G4'), .75, { vao: .1, ra: .04, luc: .5, run: 12, len: 2.2 }); chum(b, a1 + v1.trao, 1, .7, true); for (let i = 0; i < 8; i++) hop(b, a1 + v1.trao + i * .11, n('E5') + [0, 3, 6, 9][i % 4] + (i > 3 ? 12 : 0), .3 + i * .04);
    dap(b, a1 + v1.lat, 1.15, 'D2 G#2 D3 G#3', 1.2); ca(b, a1 + v1.lat, 1.1, N('D4 F4 G#4'), .7, .05, .7); [.75, 1.25].forEach(d => tim(b, a1 + v1.lat + d, .7));
    // Nói dối: cùng giai điệu mà sáng giả, chỉ hộp nhạc với dây bật
    van(b, a1 + v1.sang, ['F A5 F5 E5', 'Bb F5 D5 -'], (t, m) => { hop(b, t, m + (t < a1 + 7.4 ? 3 : 0), 1.15); }, (t, tr, tren) => { bat(b, t, tr, 1); bat(b, t + P, tren[0], .55); bat(b, t + 2 * P, tren[1], .55); }); day(b, a1 + v1.sang, 2, N('F3 A3 C4'), .8, .3, .4);
    v1.chi.forEach((t, i) => { nay(b, a1 + t, n('D3') + i, 1.1 + i * .15); nay(b, a1 + t, n('A3') + i, 1 + i * .15); dinh(b, a1 + t, .6 + i * .12); });
    bom(b, a1 + v1.khoa, .8); chuong(b, a1 + v1.khoa, 50, .7); dan(b, a1 + v1.khoa, .85, N('D3 F3 A3'), .55, { vao: .05, ra: .3 }); [['A5', 0], ['F5', .33], ['D5', .66]].forEach(([x, d]) => hop(b, a1 + v1.khoa + d, n(x), 1)); chum(b, a1 + v1.lo - .6, .6, .7, true);
    // Sói thắng: lần đầu cả dàn hát giai điệu
    dap(b, a1 + v1.lo, 1.35, 'D2 A2 D3 F3', 1.6); ca(b, a1 + v1.lo, 1.5, N('D4 F4 A4'), .7, .06, .4); [['A4', 0], ['F4', .5], ['E4', 1], ['D4', 1.5]].forEach(([x, d]) => { dan(b, a1 + v1.lo + d, .44, [n(x), n(x) + 12], 1.05, { vao: .04, ra: .15, luc: .65 }); dinh(b, a1 + v1.lo + d, .55, d === 1 ? 33 : 38); }); chum(b, a2 - .7, .7, .6, true);
    // Ván hai: đêm, tim đập, giai điệu chậm
    dap(b, a2, .85, 'Bb1 F2 Bb2'); chuong(b, a2, 46, .7); day(b, a2 + .8, 3, N('G2 D3 Bb3'), 1, .5, .5); van(b, a2 + 1, ['Gm G5 Bb5 A5', 'Dm F5 - D5'], (t, m) => hop(b, t, m, .65)); [1, 2, 3].forEach(d => tim(b, a2 + d, .75));
    dan(b, a2 + v2.soi - .5, 1, N('C#4 G4 Bb4'), .65, { vao: .2, ra: .04, luc: .3, run: 12, len: 2 }); for (let i = 0; i < 7; i++) hop(b, a2 + v2.soi - .1 + i * .08, n('G5') + [0, 3, 6, 9][i % 4] + (i > 3 ? 12 : 0), .4); dap(b, a2 + v2.thay, 1.1, 'D2 G#2 D3 G#3', .8); ca(b, a2 + v2.thay, .7, N('D4 F4 G#4'), .65, .05, .4);
    [0, 1].forEach((d, i) => chuong(b, a2 + v2.sang + d, 50, 1.5 - i * .4)); day(b, a2 + v2.sang, 1.9, N('D3 A3 F4'), 1, .2, .4); hop(b, a2 + v2.sang + .5, n('D5'), .7); hop(b, a2 + v2.sang + 1.5, n('A4'), .7);
    // Nói thật: dây ấm, tha thiết
    dan(b, a2 + v2.noi, 1.45, N('Bb2 F3 D4'), .6, { vao: .2, ra: .3, luc: .2 }); [['D5', 0], ['F5', .5], ['Bb5', 1]].forEach(([x, d]) => { dan(b, a2 + v2.noi + d, .5, [n(x) - 12], .95, { vao: .08, ra: .3, luc: .35 }); hop(b, a2 + v2.noi + d, n(x), .8); });
    const c0 = a2 + v2.cai[0]; for (let i = 0; i < 16; i++) { const t = c0 + i * .125, p = i / 16; [['D3', 'A3'], ['G#3', 'D4'], ['A3', 'E4'], ['G#3', 'D4']][i % 4].forEach(x => nay(b, t, n(x) + Math.floor(p * 4), .6 + p * .8, .4 + p * .5)); if (i % 4 === 0 || p > .7) dinh(b, t, .4 + p * .6, 38 + Math.floor(p * 4)); } dan(b, c0, 2, N('D4 G#4 C#5'), .8, { vao: .3, ra: .02, luc: .6, run: 13, len: 1.8 }); chum(b, Lang - 1.3, 1.3, .9, true);
  }
  { const b = B; // Lặng: hộp nhạc hết cót, chậm dần
    bom(b, Lang, .7); ket(b, Lang + .3, .8, .6); ket(b, Lang + 1.5, .8, .4); day(b, Lang + .2, 2.2, N('D2 A2'), .55, .6, .3); [['A5', .35], ['F5', .8], ['E5', 1.36], ['D5', 2.05]].forEach(([x, d], i) => hop(b, Lang + d, n(x), 1.2 - i * .1)); chum(b, a3 - .6, .6, .5, true); }
  { const b = C, t0 = a3 + 1.5; // Ván ba: giai điệu thành hành khúc, mỗi vòng thêm một lớp
    dap(b, a3, 1.35, 'D2 G#2 D3', 1.1); chuong(b, a3, 50, .9); dinh(b, a3 + .5, .6); dinh(b, a3 + 1, .7); chum(b, a3 + .9, .6, .5, true);
    for (let i = 0; i < 18; i++) { const t = t0 + i * .25, p = i / 18, [g, c] = [['D2', 'A2'], ['D2', 'F2'], ['Bb1', 'F2']][Math.floor(i / 6)].map(n), m = i % 2 ? c + 12 : g + 12; nay(b, t, m, .95 + p * .5, .6); if (p > .3) nay(b, t, m + 12, .6 + p * .5, .6); if (p > .6) nay(b, t + .125, m + 12, .6, .6); if (i % 6 === 0) { bom(b, t, .7 + p * .4); dinh(b, t, .8); } else if (i % 2 === 0) dinh(b, t, .35 + p * .4, 45); }
    van(b, t0, ['Dm A4 F4 E4', 'Dm D4 - A3', 'Bb D4 F4 Bb4'], (t, m, d) => { const p = (t - t0) / 4.5; dan(b, t, d - .06, p > .3 ? [m, m + 12] : [m], .85 + p * .4, { vao: .04, ra: .14, luc: .5 + p * .3 }); if (p > .6) ca(b, t, d, [m], .5, .06, .15); hop(b, t, m + 24, .4); });
    v3.lu.forEach((x, i) => { bom(b, a3 + x + .2, .55 + i * .1); chum(b, a3 + x + .2, .9, .25 + i * .06); });
    for (let i = 0; i < 16; i++) { const t = a3 + v3.tay + i * .0625, p = i / 16; if (i % 2 === 0) [0, 7, 12].forEach(q => nay(b, t, n('A2') + q + Math.floor(p * 7), .8 + p * .6, .8)); dinh(b, t, .25 + p * .7, 33 + Math.floor(p * 5)); } dan(b, a3 + v3.tay, 1, N('A3 C#4 G4 Bb4'), 1, { vao: .1, ra: .01, luc: .8, run: 14, len: 1.4 }); chum(b, Nin - 1.2, 1.2, 1, true); }
  { const b = E, no = a3 + v3.no, vo = a3 + v3.vo, te = a3 + v3.ten; // Nổ, vỡ, tên game, rồi hộp nhạc một mình như lúc mở
    dap(b, no, 1.6, 'D2 A2 D3 F3', .9); ca(b, no, .85, N('D4 F4 A4 D5'), .9, .04, .15); [.5, .75].forEach((d, i) => dinh(b, no + d, .8 + i * .2)); chum(b, no + .4, .6, .7, true);
    dap(b, vo, 1.6, 'Bb1 F2 Bb2 D3', 1.4); ca(b, vo, 1.35, N('D4 F4 Bb4'), .9, .04, .2); [['A4', 0], ['D5', .5], ['C#5', 1]].forEach(([x, d]) => { dan(b, vo + d, .45, [n(x), n(x) + 12], 1.2, { vao: .03, ra: .15, luc: .75 }); bom(b, vo + d, .7); dinh(b, vo + d, .8, d === 1 ? 33 : 38); }); for (let i = 0; i < 12; i++) nay(b, vo + i * .125, n('Bb2') + [0, 7, 12, 7][i % 4], .8, .7); chum(b, te - .5, .5, .8, true);
    dap(b, te, 1.8, 'D2 A2 D3 A3', 1); ca(b, te, .9, N('D4 F4 A4 D5'), .85, .04, .5); chuong(b, te, 50, 1); day(b, te + .3, 2, N('D2 A2'), .45, .3, .6); [['A5', .75], ['F5', 1.2], ['E5', 1.65], ['D5', 2.2]].forEach(([x, d], i) => hop(b, te + d, n(x), .8)); }
  const V = [vang(A, 2.4), vang(B, 3.2), vang(C, 2.2), vang(E, 3.2)], cat = (i, t) => Math.max(0, Math.min(1, 1 - (i / SR - t + .01) / .04)), x = V[0]; for (let i = 0; i < x.length; i++) x[i] = V[0][i] * cat(i, Lang) + V[1][i] + V[2][i] * cat(i, Nin) + V[3][i]; return x;
}

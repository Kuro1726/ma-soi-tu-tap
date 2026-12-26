// Nhạc và tiếng của cả phim, tự tổng hợp: đàn tranh, trống cái, mõ, sáo, cồng. Không dùng âm thanh của người khác.
// node tieng.mjs <file wav ra>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SR, TAU, hz, n, Ban, cong, day, gio, tim, vang } from '../../../game/tools/nhac-cu.mjs';
import './assets/moc.js';
const ra = path.resolve(process.argv[2]), { DAU, HET, mo, v1, v2, v3 } = globalThis.MOC, N = s => s.split(' ').map(n);
process.chdir(fileURLToPath(new URL('../../..', import.meta.url)));

// ---------- Nhạc cụ ----------
// Đàn tranh: dây gảy (vòng trễ có lọc), nhấn = luyến lên bao nhiêu nửa cung sau khi gảy
const tranh = (b, t, m, to = 1, nhan = 0, dai = 2.2) => { const L = Math.round((dai + .1) * SR), f0 = hz(m), D = 4096, q = new Float32Array(D), P = SR / f0, giu = 10 ** (-3 / (3.4 * f0 ** .9 * 1.6)), em = Math.min(.28, 60 / f0); let w = 0, lp = 0; for (let i = 0; i < P; i++) { const x = b.r() * 2 - 1; lp += (x - lp) * .6; q[i] = lp; } { let e = 0, tb = 0; for (let i = 0; i < P; i++) tb += q[i] / P; for (let i = 0; i < P; i++) { q[i] -= tb; e += q[i] ** 2 / P; } for (let i = 0; i < P; i++) q[i] *= .42 / Math.sqrt(e); } w = Math.ceil(P); cong(b, t, dai, s => { const rung = s > .18 ? .12 * Math.sin(TAU * 5.4 * s) * Math.min(1, (s - .18) * 3) : 0, p = P / 2 ** ((nhan * Math.min(1, Math.max(0, (s - .1) / .16)) + rung) / 12), r = w - p + D * 4, a = Math.floor(r), k = r - a, y = q[a & 4095] * (1 - k) + q[(a + 1) & 4095] * k, y2 = q[(a - 1) & 4095] * (1 - k) + q[a & 4095] * k, o = (y * (1 - em) + y2 * em) * giu; q[w & 4095] = o; w++; return o * Math.min(1, (dai - s) * 8) * to * 2.8; }, .3, .26); };
const vuot = (b, t, dai, tu, den, to, so = 14) => { const G = [0, 3, 5, 7, 10], bac = i => tu + 12 * Math.floor(i / 5) + G[((i % 5) + 5) % 5], S = Math.round((den - tu) / 12 * 5), h = Math.sign(S); for (let i = 0; i < so; i++) tranh(b, t + dai * (i / so), bac(Math.round(S * i / (so - 1))), to * (.55 + .45 * i / so), 0, 1.2); };
// Trống cái: da trống to, có hai âm phụ của mặt da và tiếng dùi
const cai = (b, t, to) => { let a = 0, c = 0, d = 0; cong(b, t, 1.5, s => { const k = 1 + 1.7 * Math.exp(-s * 30); a += TAU * 47 * k / SR; c += TAU * 75 * k / SR; d += TAU * 101 * k / SR; return (Math.tanh(2.8 * Math.sin(a)) * Math.exp(-s * 3.6) + .4 * Math.sin(c) * Math.exp(-s * 7) + .25 * Math.sin(d) * Math.exp(-s * 9) + (b.r() * 2 - 1) * .55 * Math.exp(-s * 120)) * Math.min(1, s * 1200) * to; }, .42, .18); };
const tang = (b, t, to, m = 50) => { let a = 0; cong(b, t, .4, s => { a += TAU * hz(m) * (1 + .8 * Math.exp(-s * 45)) / SR; return (Math.sin(a) * Math.exp(-s * 13) + (b.r() * 2 - 1) * .35 * Math.exp(-s * 100)) * to; }, .3, .14); };
const go = (b, t, to, f = 880) => cong(b, t, .16, s => (Math.sin(TAU * f * s) * Math.exp(-s * 42) + .5 * Math.sin(TAU * f * 2.42 * s) * Math.exp(-s * 70)) * Math.min(1, s * 2500) * to, .22, .14);
const cong2 = (b, t, to, m = 38) => cong(b, t, 5, s => [1, 1.51, 2.02, 2.74, 3.36, 4.1].reduce((a, r, i) => a + Math.sin(TAU * hz(m) * r * s * (1 - .004 * Math.exp(-s * 3)) + i) * Math.exp(-s * (.7 + i * .55)) / (1 + i * .55), 0) * Math.min(1, s * 60) * to, .13, .12);
// Sáo trúc: âm tròn có hơi thở, vào nốt trễ một chút và rung
const sao = (b, t, dai, m, to, tu = 0) => { let ph = 0, l = 0, l2 = 0; cong(b, t, dai + .25, s => { const f = hz(m + tu * Math.exp(-s * 16) + .16 * Math.sin(TAU * 5.1 * s) * Math.min(1, s * 1.6)); ph += TAU * f / SR; const x = b.r() * 2 - 1; l += (x - l) * .35; l2 += (l - l2) * .12; const e = Math.min(1, s / .07) * (s > dai ? Math.max(0, 1 - (s - dai) / .25) : 1); return (Math.sin(ph) + .22 * Math.sin(2 * ph) + .08 * Math.sin(3 * ph) + (l - l2) * .3) * e * to; }, .13, .2); };
const chum = (b, t, dai, to, nguoc = false) => { let l = 0, l2 = 0; cong(b, t, dai, s => { const x = b.r() * 2 - 1; l += (x - l) * .55; const h = x - l; l2 += (h - l2) * .8; return l2 * (nguoc ? (s / dai) ** 3 : Math.exp(-s * 2.6) * Math.min(1, s * 900)) * to; }, .3, .16); };
const dang = (b, t, dai, to) => { let lo = 0, ba = 0, ph = 0; cong(b, t, dai, s => { const p = s / dai, f = 200 * 2 ** (p * 4.7), q = 2 * Math.sin(Math.PI * Math.min(f, 6500) / SR), hi = (b.r() * 2 - 1) - lo - .3 * ba; ba += q * hi; lo += q * ba; ph += TAU * 73.4 * 4 ** (p * p) / SR; return (ba * .55 + Math.tanh(2 * Math.sin(ph)) * .3 * (.6 + .4 * Math.sin(TAU * (4 + 12 * p) * s))) * p ** 1.8 * to; }, .34, .12); };
const gam = (b, t, dai, ms, to) => { for (const m of ms) for (const c of [-.09, 0, .08]) { const f = hz(m + c); let ph = b.r(), l = 0, l2 = 0; cong(b, t, dai, s => { ph = (ph + f / SR) % 1; const k = .012 + .2 * Math.min(1, s / .06) * Math.exp(-s * 1.1); l += (ph * 2 - 1 - l) * k; l2 += (l - l2) * k; return Math.tanh(l2 * 3) * Math.min(1, s * 60) * Math.min(1, (dai - s) * 3) * Math.exp(-s * .55) * to; }, .11, .05); } };
const BANG = new Map(), bangA = f => { const k0 = Math.round(f); if (!BANG.has(k0)) { const w = new Float32Array(2048); for (let k = 1; k * f < 5200 && k < 60; k++) { const q = k * f, e = [[700, 130, 1], [1150, 150, .55], [2700, 260, .16], [3400, 300, .08]].reduce((a, [c, r, g]) => a + g * Math.exp(-(((q - c) / r) ** 2) / 2), .035) / k ** .35; for (let i = 0; i < 2048; i++) w[i] += Math.sin(TAU * k * i / 2048 + k * k) * e; } let c = 0; for (const x of w) c = Math.max(c, Math.abs(x)); BANG.set(k0, w.map(x => x / c)); } return BANG.get(k0); };
const ca = (b, t, dai, ms, to, vao = .25, raa = .8) => { for (const m of ms) for (let c = 0; c < 4; c++) { const f = hz(m + (b.r() - .5) * .22), w = bangA(f), v = 4.6 + b.r(), tre = b.r() * .05; let ph = b.r() * 2048; cong(b, t + tre, dai + raa, s => { ph += f * (1 + .006 * Math.min(1, s) * Math.sin(TAU * v * s)) * 2048 / SR; return w[ph & 2047] * Math.min(1, s / vao) ** 2 * (s > dai ? Math.max(0, 1 - (s - dai) / raa) : 1) * to; }, .045, .07); } };
// Dây thừng kẽo kẹt
const ket = (b, t, dai, to) => { let l = 0, k = 0; cong(b, t, dai, s => { const p = s / dai, f = 95 + 60 * Math.sin(Math.PI * p); k += f / SR; const x = k % 1 < .12 ? b.r() * 2 - 1 : 0; l += (x - l) * .3; return l * Math.sin(Math.PI * p) ** 2 * to; }, .5, .2); };

// ---------- Bản nhạc ----------
// Câu nhạc chính, Rê thứ năm cung, trở lại ở mỗi ván với màu khác. Số là khoảng cách tính bằng móc đơn.
const CAU = [['D5', 0], ['F5', 1], ['G5', 2], ['A5', 3, 0], ['C6', 5], ['A5', 6], ['G5', 7], ['F5', 8, 2], ['D5', 10], ['C5', 11], ['D5', 12]];
const hat = (b, t, buoc, to, doi = 0, tu = 0, den = 99) => CAU.forEach(([x, i, nh]) => i >= tu && i < den && tranh(b, t + (i - tu) * buoc, n(x) + doi, to * (i % 4 ? .85 : 1.1), nh || 0));
const dap = (b, t, to, ms) => { cai(b, t, to); cai(b, t + .06, to * .6); cong2(b, t, to * .7); gam(b, t, 1.4, N(ms), to * .7); chum(b, t, 1.3, to * .45); };
function nhac(h) {
  const A = Ban(HET, false, h), B = Ban(HET, false, h + 1), C = Ban(HET, false, h + 2), E = Ban(HET, false, h + 3); // bốn phần, giữa các phần là khoảng lặng thật
  const a1 = DAU.v1, a2 = DAU.v2, a3 = DAU.v3, Lang = a2 + v2.treo, Nin = a3 + v3.im;
  { const b = A; gio(b, HET, .5);
    // Mở: xòe bài, nổ tung, năm điện thoại vào theo nhịp mõ
    cai(b, 0, 1); cong2(b, 0, .8, 38); day(b, 0, 5, N('D2 A2 D3'), .9, .3, .5); vuot(b, .25, 1.2, 50, 86, .55, 20); chum(b, .7, .8, .6, true);
    cai(b, mo.no, 1.3); chum(b, mo.no, 1.3, .7); vuot(b, mo.no, .45, 86, 50, .4, 10);
    mo.may.forEach((t, i) => { go(b, t, 1, 760 + i * 70); tranh(b, t, n(['D5', 'F5', 'G5', 'A5', 'C6'][i]), 1); }); [2, 2.5, 3, 3.5, 4, 4.5].forEach((t, i) => cai(b, t, i % 2 ? .4 : .7)); [3.25, 3.5, 3.75].forEach((t, i) => go(b, t, .6, i % 2 ? 660 : 880)); hat(b, 3.25, .25, .8, 0, 5, 11); dang(b, 4, 1.5, .5); chum(b, 4.6, .9, .7, true);
    // Ván một: rón rén
    dap(b, a1, 1.2, 'D1 D2 A2'); cai(b, a1 + .25, .8); cai(b, a1 + v1.ha, .8);
    const ren = (t0, t1, g, to) => { let i = 0; for (let t = t0; t < t1 - .01; t += .25, i++) { const x = g[i % g.length]; if (x) tranh(b, t, n(x), to * (i % 4 ? .7 : 1), 0, .5); go(b, t, i % 4 === 2 ? .8 : .28, i % 4 === 2 ? 660 : 990); if (i % 4 === 0) cai(b, t, .55); if (i % 8 === 6) tang(b, t, .5); } };
    ren(a1 + 1, a1 + v1.trao, ['D4', 0, 'F4', 'D4', 'G#4', 0, 'A4', 'G4'], 1); day(b, a1 + 1, 2, N('D2 D3'), .8, .2, .2);
    vuot(b, a1 + v1.trao, .42, 62, 91, .6, 12); vuot(b, a1 + v1.trao + .45, .42, 91, 62, .6, 12); dang(b, a1 + v1.trao, 1, .55); chum(b, a1 + v1.trao, 1, .7, true);
    dap(b, a1 + v1.lat, 1.15, 'D2 G#2 D3'); day(b, a1 + v1.lat, 1.7, N('G#3 D4 A4'), .7, .05, .4, 9); [0, .5, 1, 1.5].forEach(d => tim(b, a1 + v1.lat + d, .7));
    // Nói dối: câu nhạc tươi giả tạo, lên quãng ba
    day(b, a1 + v1.sang, 2.4, N('F3 C4 F4 A4'), .7, .3, .3); hat(b, a1 + v1.sang, .25, 1, 3, 0, 10); for (let i = 0; i < 10; i++) go(b, a1 + v1.sang + i * .25, i % 2 ? .35 : .7, i % 2 ? 990 : 740); [0, 1, 2].forEach(d => cai(b, a1 + v1.sang + d, .5)); chum(b, a1 + v1.chi[0] - .7, .7, .6, true);
    v1.chi.forEach((t, i) => { cai(b, a1 + t, .8 + i * .15); tang(b, a1 + t + .125, .6, 52 + i * 2); gam(b, a1 + t, .3, [n('D2') + i, n('A2') + i], .8); tranh(b, a1 + t, n('D5') + i, 1); });
    cai(b, a1 + v1.khoa, 1); cong2(b, a1 + v1.khoa, .6, 41); [0, .25, .5].forEach((d, i) => tranh(b, a1 + v1.khoa + d, n(['A4', 'G#4', 'D4'][i]), 1)); chum(b, a1 + v1.lo - .5, .5, .8, true);
    dap(b, a1 + v1.lo, 1.3, 'D1 D2 A2 D3'); ca(b, a1 + v1.lo, .7, N('D4 F4 A4'), .6, .05, .3); hat(b, a1 + v1.lo + .25, .125, .6, 0, 0, 13); dang(b, a1 + v1.lo + .5, 1.5, .5); chum(b, a2 - .8, .8, .7, true);
    // Ván hai: tim đập, soi, chuông sáng, nói thật, bị dồn
    dap(b, a2, 1.2, 'Bb0 Bb1 F2'); cai(b, a2 + .25, .8); cai(b, a2 + v2.ha, .8); day(b, a2 + 1, 3.4, N('Bb2 F3 Bb3 D4'), .8, .4, .2); [1.5, 2, 2.5, 3, 3.5].forEach(d => tim(b, a2 + d, .75)); [['F5', 1.25], ['D5', 1.75], ['Bb4', 2.25], ['A4', 3], ['D5', 3.5]].forEach(([x, d], i) => tranh(b, a2 + d, n(x), .9, i === 3 ? 1 : 0)); chum(b, a2 + v2.soi - .4, .9, .5, true);
    sao(b, a2 + v2.soi, .45, n('G#5'), .6, -2); dap(b, a2 + v2.thay, 1.1, 'D2 G#2 D3'); day(b, a2 + v2.thay, .9, N('G#3 D4 G#4'), .8, .03, .1, 11);
    [0, .75].forEach((d, i) => cong2(b, a2 + v2.sang + d, 1.3 - i * .5, 50)); cai(b, a2 + v2.sang, 1); day(b, a2 + v2.sang, 1.8, N('D3 F3 A3'), .8, .1, .2); [['A5', .25], ['G5', .75], ['D5', 1.25]].forEach(([x, d]) => tranh(b, a2 + v2.sang + d, n(x), .8));
    day(b, a2 + v2.noi, 1.5, N('Bb2 F3 D4 F4'), .9, .2, .1); hat(b, a2 + v2.noi, .25, 1.1, 0, 0, 6); [0, .5, 1].forEach(d => cai(b, a2 + v2.noi + d, .6)); [.25, .75, 1.25].forEach(d => tang(b, a2 + v2.noi + d, .4));
    const c0 = a2 + v2.cai[0]; for (let t = c0, i = 0; t < Lang - .01; t += .125, i++) { const p = (t - c0) / (Lang - c0); go(b, t, .25 + p * .5, i % 2 ? 990 : 700); if (i % 2 === 0) cai(b, t, .5 + p * .6); if (p > .5) tang(b, t, .3 + p * .5, 50 + p * 7); tranh(b, t, n(['D4', 'G#4', 'A4', 'D5'][i % 4]) + Math.floor(p * 4), .7 + p * .4, 0, .4); } day(b, c0, 2, N('G3 Bb3 C#4'), 1, 1.4, .02, 9); dang(b, c0, 2, .95); chum(b, Lang - 1.2, 1.2, 1, true);
  }
  { const b = B; // Lặng: dây thừng, một câu sáo
    cai(b, Lang, .9); ket(b, Lang + .3, .8, .7); ket(b, Lang + 1.35, .8, .5); day(b, Lang + .2, 2.2, N('D2 A2'), .45, .6, .3); [['A5', .5, .5], ['G5', 1.02, .22], ['F5', 1.27, .55], ['D5', 1.85, .75]].forEach(([x, d, k], i) => sao(b, Lang + d, k, n(x), .95, i ? .6 : -2)); chum(b, a3 - .6, .6, .5, true); }
  { const b = C; // Ván ba: trống hội
    dap(b, a3, 1.6, 'D1 D2 G#2'); cai(b, a3 + .25, 1); cai(b, a3 + .5, 1.1); cai(b, a3 + 1, .9); chum(b, a3 + .9, .9, .7, true);
    for (let t = a3 + 1.5, i = 0; t < a3 + v3.tay - .01; t += .25, i++) { const p = i / 18; cai(b, t, [1, .25, .55, .4][i % 4] * (.75 + p * .5)); if (i % 4 === 2) tang(b, t, .8); tang(b, t + .125, .22 + p * .25, 55); go(b, t, i % 2 ? .4 : .75, i % 2 ? 990 : 740); const H = ['D3', 'Bb2', 'G2', 'A2', 'D3'][Math.floor(i / 4)]; tranh(b, t, n(H) + [0, 12, 7, 12][i % 4], 1.1, 0, .5); }
    hat(b, a3 + 2, .25, 1.3, 0, 0, 13); hat(b, a3 + 5.25, .25, 1.2, 0, 1, 4); v3.lu.forEach((x, i) => { const t = a3 + x + .2; cai(b, t, 1.1 + i * .12); gam(b, t, .6, [n('D2') + i, n('A2') + i], .8 + i * .1); chum(b, t, .8, .35 + i * .1); }); day(b, a3 + 1.5, 4.5, N('D3 A3'), .8, .5, .1); dang(b, a3 + 2.5, 4.5, .9); ca(b, a3 + 4, 2.9, N('D4 A4'), .55, 2.2, .05);
    for (let t = a3 + v3.tay, i = 0; t < Nin - .01; t += .0625, i++) { tang(b, t, .3 + i * .035, 50 + i * .5); if (i % 4 === 0) cai(b, t, .7 + i * .04); if (i % 2 === 0) tranh(b, t, n('D4') + i, .8, 0, .3); } chum(b, Nin - 1.4, 1.4, 1.1, true); }
  { const b = E, no = a3 + v3.no, vo = a3 + v3.vo, te = a3 + v3.ten; // Nổ, vỡ, tên
    dap(b, no, 1.8, 'D1 D2 A2'); ca(b, no, .9, N('D4 F4 A4'), .9, .04, .1); for (let t = no + .25, i = 0; t < vo - .01; t += .125, i++) { tang(b, t, .3 + i * .1, 48 + i); if (i % 2) cai(b, t, .5 + i * .06); } dang(b, no + .3, .7, .8);
    dap(b, vo, 1.9, 'Bb0 Bb1 F2'); ca(b, vo, 1.4, N('D4 F4 Bb4 F5'), 1.05, .04, .2); day(b, vo, 1.5, N('F4 Bb4 D5'), .9, .04, .2); for (let i = 0; i < 6; i++) { cai(b, vo + i * .25, [1.1, .5, .8, .6][i % 4]); tang(b, vo + i * .25 + .125, .4); } hat(b, vo, .125, 1.4, 0, 0, 12);
    dap(b, te, 2, 'D1 D2 A2 D3'); ca(b, te, 1.9, N('D4 A4 D5'), .95, .04, 1.1); day(b, te, 2.2, N('D2 D3 A3 D4 F4'), 1.1, .05, 1); [['D6', .5], ['C6', .75], ['A5', 1], ['F5', 1.5], ['G5', 1.75], ['D5', 2]].forEach(([x, d], i) => tranh(b, te + d, n(x), 1.1, i === 4 ? 0 : 0)); cai(b, te + 2.5, .8); cong2(b, te + 2.5, .5); }
  const V = [vang(A, 1.8), vang(B, 2.6), vang(C, 1.8), vang(E, 2.6)], cat = (i, t) => Math.max(0, Math.min(1, 1 - (i / SR - t + .01) / .04)), x = V[0]; for (let i = 0; i < x.length; i++) x[i] = V[0][i] * cat(i, Lang) + V[1][i] + V[2][i] * cat(i, Nin) + V[3][i]; return x;
}
const [T, P] = [17, 41].map(nhac), xen = new Float32Array(T.length * 2), tai = i => { const s = i / SR, L = DAU.v2 + v2.treo; return s < L ? .62 : s < DAU.v3 - .1 ? .75 : .56; }; for (let i = 0; i < T.length; i++) { xen[2 * i] = Math.tanh(T[i] * tai(i)) * .95; xen[2 * i + 1] = Math.tanh(P[i] * tai(i)) * .95; }
fs.writeFileSync(ra + '.f32', Buffer.from(xen.buffer));

// ---------- Tiếng động của game và lời dẫn ----------
const K = 'game/public/tieng/nho/', G = 'trailer/giong/', a = DAU, D = [];
const d = (f, t, to) => D.push([K + f + '.mp3', t, to]);
d('chia', .2, 1); d('lat', mo.no, 1.2); d('chia', mo.no + .05, 1.1); mo.may.forEach(t => d('tin', t, .55)); d('lat', mo.linh, 1);
d('lat', a.v1 + v1.ha, 1); d('chon', a.v1 + 2.1, 1); d('chon', a.v1 + v1.trom, 1); d('chia', a.v1 + v1.trao, 1.2); d('lat', a.v1 + v1.lat, 1.6); d('tin', a.v1 + v1.noi, 1.1); d('lat', a.v1 + v1.noi + .5, 1); v1.chi.forEach(t => d('danh', a.v1 + t, 1.1)); d('lat', a.v1 + v1.khoa, 1.4); d('lat', a.v1 + v1.lo, 1.5); d('hu', a.v1 + v1.lo, .8);
d('lat', a.v2 + v2.ha, 1); d('lat', a.v2 + 1.35, 1.1); d('chon', a.v2 + v2.chon, 1); d('chon', a.v2 + v2.chon + .7, 1); d('do', a.v2 + v2.thay, 1.2); d('chet', a.v2 + v2.sang + .3, .8); d('tin', a.v2 + v2.noi, 1.1); v2.cai.forEach(t => { d('tin', a.v2 + t, .9); d('danh', a.v2 + t, .6); }); d('chet', a.v2 + v2.treo, .7); d('lat', a.v2 + v2.roi, .8);
d('lat', a.v3 + 1.2, 1); v3.lu.forEach(t => { d('danh', a.v3 + t, 1.3); d('do', a.v3 + t + .2, .8); }); d('chon', a.v3 + 6.1, 1); d('chon', a.v3 + 6.8, 1); d('danh', a.v3 + v3.no - .02, 1.8); d('hu', a.v3 + v3.no, 2); d('lat', a.v3 + v3.vo, 1.6); d('danh', a.v3 + v3.vo, 1.3);
const LOI = [['may', .15, 2.7, 5.2, 1.7], ['may', 2.05, 0, 2, 1.8], ['ke2', mo.linh + .1, 0, 1.2, 1.35], ['v1', a.v1 + .1, 0, 1.4, 1.3], ['ke2', a.v1 + v1.lat + .2, 2.05, 4, 1.3], ['ke', a.v1 + v1.noi + .3, 0, 1.2, 1.3], ['ke2', a.v1 + v1.lo + .3, 4.83, 6.2, 2.4],
  ['v2', a.v2 + .1, 0, 1.4, 1.3], ['ke2', a.v2 + 1.3, 7.02, 9.35, 1.1], ['sang', a.v2 + v2.sang + .1, 2.02, 4.15, 1.4], ['ke', a.v2 + v2.noi + .25, 2.05, 3.2, 1.3], ['ke', a.v2 + v2.cai[0] + .15, 4.05, 5.6, 1.9], ['ke', a.v3 + .1, 6.42, 7.4, 1.6], ['ke', a.v3 + 1.95, 8.22, 9.6, 1.6], ['tin', a.v3 + v3.ten + .6, 0, 3.1, 1.7]].map(([f, ...x]) => [f === 'sang' ? 'game/public/tieng/nd-sang-chet.mp3' : G + f + '.mp3', ...x]);
const vao = ['-f', 'f32le', '-ar', SR, '-ac', 2, '-i', ra + '.f32'], f = [], ten = { d: [], l: [] }; let k = 1;
const them = (loai, file, t, to, x, z) => { vao.push('-i', file); const o = `${loai}${k}`; f.push(`[${k}]${x !== undefined ? `atrim=${x}:${z},asetpts=PTS-STARTPTS,afade=t=out:st=${(z - x - .12).toFixed(2)}:d=0.12,` : ''}aresample=${SR},aformat=channel_layouts=stereo,volume=${to},adelay=${Math.round(t * 1000)}:all=1[${o}]`); ten[loai].push(`[${o}]`); k++; };
for (const [file, t, to] of D) them('d', file, t, to); for (const [file, t, x, z, to] of LOI) them('l', file, t, to, x, z);
f.push(`${ten.d.join('')}amix=inputs=${ten.d.length}:normalize=0,apad=whole_dur=${HET}[dong]`, `${ten.l.join('')}amix=inputs=${ten.l.length}:normalize=0,apad=whole_dur=${HET},asplit[loi][khoa]`, `[0][khoa]sidechaincompress=threshold=0.035:ratio=3.5:attack=20:release=260[nhe]`, `[nhe][dong][loi]amix=inputs=3:normalize=0,atrim=0:${HET},afade=t=out:st=${HET - .6}:d=0.6,alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000[ra]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...vao, '-filter_complex', f.join(';'), '-map', '[ra]', ra], { maxBuffer: 1e8 }); fs.rmSync(ra + '.f32'); if (r.status) throw new Error(String(r.stderr)); console.log('Xong tiếng', ra);

// Nhạc cụ tự tổng hợp, dùng chung cho nhạc nền của game (tao-nhac.mjs) và trailer.
const SR = 44100, TAU = Math.PI * 2;
const hz = m => 440 * 2 ** ((m - 69) / 12);
const NOT = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = s => { const [, t, o] = s.match(/^([A-G][#b]?)(\d)$/); return NOT[t] + 12 * (+o + 1); };
const may = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---------- Nhạc cụ ----------
// Mọi nhạc cụ cộng thẳng vào bản nháp `b`; phần đuôi vượt quá cuối bản thì vòng lại đầu nếu bản cần lặp.
const Ban = (giay, lap, hat = 20261225) => ({ d: new Float32Array(Math.round(giay * SR)), v: new Float32Array(Math.round(giay * SR)), lap, r: may(hat) });
function cong(b, t0, dai, f, kho, vang) {
  const N = b.d.length, a = Math.round(t0 * SR), L = Math.round(dai * SR);
  for (let i = 0; i < L; i++) { let k = a + i; if (k >= N) { if (!b.lap) break; k %= N; } const x = f(i / SR, i); b.d[k] += x * kho; b.v[k] += x * vang; }
}
// Hộp nhạc: âm chính cộng hai âm bội lệch của thanh kim loại, tắt nhanh dần.
function hop(b, t, m, to = 1) {
  const f = hz(m), p = b.r() * .012, dai = 2.6;
  cong(b, t + p, dai, s => (Math.sin(TAU * f * s) * Math.exp(-s * 2.1) + .22 * Math.sin(TAU * f * 2.003 * s) * Math.exp(-s * 4) + .16 * Math.sin(TAU * f * 5.41 * s) * Math.exp(-s * 14)) * Math.min(1, s * 700) * to, .16, .2);
}
// Dàn dây: mỗi nốt ba bè lệch nhau vài xu, vào và ra từ từ.
const BANG = (() => { const w = new Float32Array(4096); for (let k = 1; k <= 9; k++) for (let i = 0; i < 4096; i++) w[i] += Math.sin(TAU * k * i / 4096) / k ** 1.55; return w; })();
function day(b, t, dai, ms, to = 1, vao = 1.6, ra = 2.2, rung = 0) {
  for (const m of ms) for (const lech of [-.055, 0, .06]) {
    const f = hz(m + lech), v = 4.2 + b.r() * 1.2; let ph = b.r() * 4096;
    cong(b, t, dai + ra, s => { ph += f * (1 + .0022 * Math.sin(TAU * v * s)) * 4096 / SR; const e = Math.min(1, s / vao) * (s > dai ? Math.max(0, 1 - (s - dai) / ra) : 1); return BANG[ph & 4095] * e * e * to * (rung ? .55 + .45 * Math.sin(TAU * rung * s) : 1); }, .028, .03);
  }
}
// Gió: nhiễu lọc hẹp, cao độ và độ to trôi chậm.
function gio(b, dai, to) {
  let lo = 0, ba = 0;
  cong(b, 0, dai, s => { const f = 420 + 230 * Math.sin(TAU * 3 * s / dai) + 120 * Math.sin(TAU * 7 * s / dai + 1), q = 2 * Math.sin(Math.PI * f / SR), hi = (b.r() * 2 - 1) - lo - .22 * ba; ba += q * hi; lo += q * ba; return ba * (.55 + .45 * Math.sin(TAU * 4 * s / dai + 2)) * to; }, .05, .03);
}
// Nhịp tim: trống trầm có thêm âm bội để loa điện thoại vẫn nghe được.
function tim(b, t, to) {
  for (const [d, g] of [[0, 1], [.24, .7]]) { let ph = 0; cong(b, t + d, .5, s => { ph += TAU * (52 + 95 * Math.exp(-s * 26)) / SR; return Math.tanh(2.4 * Math.sin(ph)) * Math.exp(-s * 9) * Math.min(1, s * 300) * g * to; }, .3, .12); }
}

// Vang: tám đường trễ trộn vào nhau. Bản lặp chạy hai vòng để đuôi vang của cuối bản nằm sẵn ở đầu.
function vang(b, giu, toi = .35) {
  const D = [1557, 1617, 1491, 1422, 1277, 1356, 1188, 1116].map(x => Math.round(x * 2.15)), q = D.map(x => new Float32Array(x)), p = D.map(() => 0), lp = D.map(() => 0), N = b.d.length, ra = new Float32Array(N);
  const g = D.map(x => 10 ** (-3 * x / SR / giu));
  for (let vong = b.lap ? 0 : 1; vong < 2; vong++) for (let i = 0; i < N; i++) {
    let tong = 0; const o = []; for (let k = 0; k < 8; k++) { const x = q[k][p[k]]; lp[k] += (x - lp[k]) * (1 - toi); o[k] = lp[k] * g[k]; tong += o[k]; }
    for (let k = 0; k < 8; k++) { q[k][p[k]] = b.v[i] + o[k] - tong / 4; p[k] = (p[k] + 1) % D[k]; }
    if (vong) ra[i] = b.d[i] + tong * .42;
  }
  return ra;
}
export { SR, TAU, hz, n, may, Ban, cong, hop, day, gio, tim, vang };

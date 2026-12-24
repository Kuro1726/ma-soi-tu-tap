// Người máy của Hành Quyết. Chỉ dùng những gì một người ngồi ở chỗ đó biết, cộng bảng nghi ngờ riêng `nghi[i][j]`.
import * as H from './hanhquyet.mjs';
const { LA } = H;
const XAU = new Set(['vote', 'daobac', 'thitruong', 'nhansoi', 'phuthuy', 'cam', 'bachia', 'thosan', 'lamquyen', 'trucxuat', 'phapsucam']), TOT = new Set(['anxa', 'baove', 'tusi']);
export const taoNghi = (n, rng) => Array.from({ length: n }, () => Array.from({ length: n }, () => rng() * 1.5));
const lay = (a, rng) => a[Math.floor(rng() * a.length)];
const ghet = (g, i, nghi, j) => j === i ? -3 : H.laSoi(g, i) ? (H.laSoi(g, j) ? -2 : 1 + H.soVote(g, j) / 3) : nghi[i][j] + H.soVote(g, j) / 6;
function diem(g, i, la, m, nghi) {
  const k = j => ghet(g, i, nghi, j);
  if (la === 'diembao') return k(m.b) - k(m.a); if (la === 'phuthuy') return m.d * k(m.a); if (la === 'tientri') return m.a === i ? .8 : -.2;
  if (TOT.has(la)) return -k(m.a); if (XAU.has(la)) return k(m.a); return 0;
}
export function danh(g, i, nghi, rng) {
  let top = null;
  for (const l of g.tay[i]) for (const m of H.nuoc(g, i, LA[l])) { const s = diem(g, i, LA[l], m, nghi) + rng() * .5; if (!top || s > top.s) top = { s, l, m }; }
  return top || { l: g.tay[i][0], m: undefined };
}
export function chon(g, nghi, rng) {
  const c = g.cho, i = c.ai, nhat = f => c.chon.map(x => [f(x) + rng() * .3, x]).sort((a, b) => b[0] - a[0])[0][1];
  if (c.loai === 'soi') return nhat(j => H.laSoi(g, i) ? -H.laSoi(g, j) : Math.abs(nghi[i][j]) > 1.9 ? -1 : nghi[i][j]);
  if (c.loai === 'lamquyen' || c.loai === 'quantoa') return nhat(j => ghet(g, i, nghi, j));
  return lay(c.chon, rng);
}
// Đọc một dòng nhật ký rồi đổi ý. Dòng riêng chỉ người trong cuộc được học.
export function hoc(g, nghi, x) {
  for (let k = 0; k < g.n; k++) {
    if (x.rieng && !x.rieng.includes(k)) continue; const N = nghi[k];
    if (x.t === 'soira') N[x.a] = x.ra === 'soi' ? 9 : -2;
    else if (x.t === 'noi' && k !== x.i) { if (x.a === k) N[x.i] = x.ra === 'soi' ? 9 : N[x.i] - .4; else if (Math.abs(N[x.a]) < 2 && N[x.i] < 3) N[x.a] += x.ra === 'soi' ? 1.7 : -.9; }
    else if (x.t === 'danh' && x.i !== k && ['vote', 'daobac', 'thitruong', 'nhansoi'].includes(x.la) && Math.abs(N[x.i]) < 5) N[x.i] += x.a === k ? .35 : N[x.a] <= -2 ? .5 : N[x.a] > 5 ? -.6 : 0;
  }
}
// Người máy vừa soi xong thì nói gì. Dân nói thật, Sói vu cho người khác hoặc bênh ai đó.
export function noi(g, x, rng) {
  if (!H.laSoi(g, x.i)) return { t: 'noi', i: x.i, a: x.a, ra: x.ra };
  return { t: 'noi', i: x.i, a: x.a, ra: !H.laSoi(g, x.a) && rng() < .6 ? 'soi' : 'dan' };
}

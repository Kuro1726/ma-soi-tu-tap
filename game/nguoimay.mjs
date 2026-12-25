// Người máy của Hành Quyết. Chỉ dùng những gì một người ngồi ở chỗ đó biết.
// Mỗi người máy giữ điểm cho từng khả năng "ai là Sói" (nghi[k].d, theo thứ tự to(n)), cộng một chút cảm tính riêng (nghi[k].r).
import * as H from './hanhquyet.mjs';
const { LA } = H;
const XAU = new Set(['vote', 'daobac', 'thitruong', 'nhansoi', 'phuthuy', 'cam', 'bachia', 'lamquyen', 'trucxuat', 'phapsucam']), TOT = new Set(['anxa', 'baove', 'tusi']);
const KHO = {}; // mọi cách chọn Sói trong n người, dạng dãy bit
const cach = (n, s) => KHO[n + '-' + s] ||= Array.from({ length: 1 << n }, (_, m) => m).filter(m => m.toString(2).replaceAll('0', '').length === s), dem = g => g.vai.filter(v => v === 'soi').length, to = g => cach(g.n, dem(g)); // có mấy Sói là chuyện cả bàn biết
export const taoNghi = (n, rng, s = H.soSoi(n)) => Array.from({ length: n }, (_, k) => ({ d: cach(n, s).map(m => m >> k & 1 ? null : 0), r: Array.from({ length: n }, () => rng() * .22) }));
const va = (g, nghi) => { if (!nghi[0]?.d) nghi.splice(0, nghi.length, ...taoNghi(g.n, () => .5, dem(g))); }; // ván mở từ bản cũ, đang chơi dở
const lay = (a, rng) => a[Math.floor(rng() * a.length)];
// Khả năng j là Sói, theo người k. Ván chưa hết nghĩa là vẫn còn Sói sống và Sói sống vẫn ít hơn Dân.
function kha(g, nghi, k) {
  va(g, nghi);
  const ds = to(g), song = g.song.reduce((s, x, j) => s | (x ? 1 << j : 0), 0), con = H.conSong(g).length, dem1 = m => { let c = 0; for (m &= song; m; m &= m - 1) c++; return c; };
  let max = -Infinity; const hop = ds.map((m, h) => { const d = nghi[k].d[h]; if (d === null) return null; const s = dem1(m); if (!s || s * 2 >= con) return null; if (d > max) max = d; return d; });
  const p = Array(g.n).fill(0); let tong = 0; hop.forEach((d, h) => { if (d === null) return; const w = Math.exp(d - max); tong += w; for (let j = 0; j < g.n; j++) if (ds[h] >> j & 1) p[j] += w; });
  return tong ? p.map(x => x / tong) : p.map(() => .3);
}
const ghet = (g, i, p, nghi, j) => j === i ? (g.vai[i] === 'thiensu' && g.luat?.tsThua ? -4 : -3) : H.laSoi(g, i) ? (H.biet(g, i, j) ? -2 : 1 + H.soVote(g, j) / 3) : (p[j] - .3) * 6 + nghi[i].r[j] + H.soVote(g, j) / 8;
function diem(g, i, la, m, k) {
  if (la === 'tieuphu' && m.a === i) return XAU.has(LA[m.l]) ? 1 : -.5; // chỉ có khi bàn cho Tiều Phu dùng lên mình
  if (la === 'diembao') return k(m.b) - k(m.a); if (la === 'phuthuy') return m.d * k(m.a); if (la === 'tientri') return m.a === i ? .8 : -.2; if (la === 'cuoptrang') return m.a === i ? .7 : -k(m.a) * .4; if (la === 'thosan') return m.a === i ? .4 + H.soVote(g, i) / 3 : -k(m.a) * .4;
  if (TOT.has(la)) return -k(m.a); if (XAU.has(la)) return k(m.a); return 0;
}
export function danh(g, i, nghi, rng) {
  let top = null; const p = kha(g, nghi, i), k = j => ghet(g, i, p, nghi, j);
  for (const l of g.tay[i]) for (const m of H.nuoc(g, i, LA[l])) { const s = diem(g, i, LA[l], m, k) + rng() * .5; if (!top || s > top.s) top = { s, l, m }; }
  return top || { l: g.tay[i][0], m: undefined };
}
export function chon(g, nghi, rng) {
  const c = g.cho, i = c.ai, p = kha(g, nghi, i), nhat = f => c.chon.map(x => [f(x) + rng() * .3, x]).sort((a, b) => b[0] - a[0])[0][1];
  if (c.loai === 'soi') return nhat(j => H.laSoi(g, i) ? -H.biet(g, i, j) : p[j] * (1 - p[j]) * 6);
  if (['lamquyen', 'quantoa', 'thosan'].includes(c.loai)) return nhat(j => ghet(g, i, p, nghi, j));
  return lay(c.chon, rng);
}
// Đọc một dòng nhật ký rồi đổi ý. Dòng riêng chỉ người trong cuộc được học.
// f(s) trả về mức hợp lý của chuyện vừa thấy nếu s(j) là "j là Sói"; null là không thể xảy ra.
export function hoc(g, nghi, x) {
  const hai = ['vote', 'daobac', 'thitruong', 'nhansoi', 'cam', 'bachia', 'trucxuat', 'phapsucam', 'lamquyen'].includes(x.la) || x.t === 'ngam' || x.la === 'phuthuy' && x.d > 0, giup = TOT.has(x.la) || x.la === 'phuthuy' && x.d < 0; let f;
  const ts = g.vai.includes('thiensu'), pb = g.vai.includes('phanboi'); // ván có vai nào là chuyện cả bàn biết
  if (x.t === 'soira') f = s => s(x.a) === (x.ra === 'soi') ? 0 : ts && x.ra === 'soi' ? -1.6 : null; // Thiên Sứ cũng bị soi ra Sói
  else if (x.t === 'tsxem') f = s => s(x.a) === (x.vai === 'soi') ? 0 : null;
  else if (x.t === 'noi') f = s => s(x.i) ? (x.ra === 'soi' ? (s(x.a) ? -2.5 : -.5) : -.7) : s(x.a) === (x.ra === 'soi') ? 0 : ts && x.ra === 'soi' ? -1.6 : -3; // người thật có thể nói dối nên không tin tuyệt đối
  else if ((x.t === 'danh' || x.t === 'ngam') && x.a !== undefined && x.a !== x.i && (hai || giup)) f = s => !s(x.i) ? 0 : hai ? (s(x.a) ? -1.3 : .25) : s(x.a) ? .5 : -.4;
  else if (x.t === 'chet' && x.vi === 'vuotsoi') f = s => s(x.i) ? null : 0; // Vuốt Sói chỉ giết Dân
  else if (x.t === 'tihira' && x.vuot !== null) f = s => s(x.vuot) ? 0 : pb ? -1.5 : -3; // cầm Vuốt Sói mà sống: là Sói, hoặc có Bảo Vệ
  else return;
  va(g, nghi); for (let k = 0; k < g.n; k++) {
    if (x.rieng && !x.rieng.includes(k) || x.t === 'noi' && k === x.i) continue;
    nghi[k].d = nghi[k].d.map((d, h) => { if (d === null) return null; const m = to(g)[h], v = f(j => !!(m >> j & 1)); return v === null ? null : d + v; });
  }
}
// Người máy vừa soi xong thì nói gì. Dân nói thật, Sói vu cho người khác hoặc bênh ai đó.
export function noi(g, x, rng) {
  if (!H.laSoi(g, x.i)) return { t: 'noi', i: x.i, a: x.a, ra: x.ra };
  return { t: 'noi', i: x.i, a: x.a, ra: !H.biet(g, x.i, x.a) && rng() < .6 ? 'soi' : 'dan' };
}

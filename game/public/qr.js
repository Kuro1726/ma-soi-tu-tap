// Vẽ mã QR ngay trên máy, không gửi link đi đâu. Chế độ byte, mức sửa lỗi M, cỡ 1 đến 6 (tối đa 106 ký tự).
const QR = (() => {
  const KHOI = [, [1, 16, 10], [1, 28, 16], [1, 44, 26], [2, 32, 18], [2, 43, 24], [4, 27, 16]]; // số khối, byte dữ liệu mỗi khối, byte sửa lỗi mỗi khối
  const E = [], Lg = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; Lg[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const nhan = (a, b) => a && b ? E[(Lg[a] + Lg[b]) % 255] : 0;
  const suaLoi = (d, n) => { // phần dư khi chia cho đa thức sinh
    let g = [1]; for (let i = 0; i < n; i++) { const h = [...g, 0]; g.forEach((v, k) => { h[k + 1] ^= nhan(v, E[i]); }); g = h; }
    const r = [...d, ...Array(n).fill(0)]; for (let i = 0; i < d.length; i++) { const k = r[i]; if (k) g.forEach((v, j) => { r[i + j] ^= nhan(v, k); }); } return r.slice(d.length);
  };
  const maHoa = chu => {
    const b = [...new TextEncoder().encode(chu)], v = KHOI.findIndex((k, i) => i && k[0] * k[1] - 2 >= b.length); if (v < 0) return null;
    const [k, d, e] = KHOI[v], bit = []; const them = (x, n) => { while (n--) bit.push(x >> n & 1); };
    them(4, 4); them(b.length, 8); b.forEach(x => them(x, 8)); them(0, Math.min(4, k * d * 8 - bit.length)); while (bit.length % 8) bit.push(0);
    const w = []; for (let i = 0; i < bit.length; i += 8) w.push(parseInt(bit.slice(i, i + 8).join(''), 2)); for (let i = 0; w.length < k * d; i++) w.push(i % 2 ? 17 : 236);
    const D = Array.from({ length: k }, (_, i) => w.slice(i * d, i * d + d)), S = D.map(x => suaLoi(x, e)), ra = [];
    for (let i = 0; i < d; i++) D.forEach(x => ra.push(x[i])); for (let i = 0; i < e; i++) S.forEach(x => ra.push(x[i])); return { v, ra };
  };
  const MAT = [(r, c) => (r + c) % 2, r => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + (c / 3 | 0)) % 2, (r, c) => r * c % 2 + r * c % 3, (r, c) => (r * c % 2 + r * c % 3) % 2, (r, c) => ((r + c) % 2 + r * c % 3) % 2];
  const dinhDang = m => { let x = m << 10; for (let i = 14; i > 9; i--) if (x >> i & 1) x ^= 1335 << (i - 10); return (m << 10 | x) ^ 21522; }; // mức M = 00
  const phat = a => { // chấm điểm phạt để chọn mặt nạ dễ quét nhất
    const n = a.length; let p = 0, den = 0; const hang = [...a, ...a.map((_, c) => a.map(h => h[c]))];
    for (const h of hang) { let dai = 1; for (let i = 1; i <= n; i++) if (i < n && h[i] === h[i - 1]) dai++; else { if (dai > 4) p += dai - 2; dai = 1; } const s = h.join(''); for (const mau of ['10111010000', '00001011101']) for (let i = s.indexOf(mau); i >= 0; i = s.indexOf(mau, i + 1)) p += 40; }
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { den += a[r][c]; if (r && c && a[r][c] === a[r - 1][c] && a[r][c] === a[r][c - 1] && a[r][c] === a[r - 1][c - 1]) p += 3; }
    return p + Math.floor(Math.abs(den * 20 / (n * n) - 10)) * 10;
  };
  const bang = chu => {
    const m = maHoa(chu); if (!m) return null; const n = 17 + 4 * m.v, a = Array.from({ length: n }, () => Array(n).fill(0)), giu = a.map(h => h.slice());
    const dat = (r, c, x) => { if (r >= 0 && c >= 0 && r < n && c < n) { a[r][c] = +x; giu[r][c] = 1; } };
    for (const [R, C] of [[3, 3], [3, n - 4], [n - 4, 3]]) for (let r = -4; r < 5; r++) for (let c = -4; c < 5; c++) { const k = Math.max(Math.abs(r), Math.abs(c)); dat(R + r, C + c, k !== 2 && k !== 4); }
    if (m.v > 1) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) dat(n - 7 + r, n - 7 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
    for (let i = 8; i < n - 8; i++) { dat(6, i, i % 2 === 0); dat(i, 6, i % 2 === 0); }
    const dd = x => { const t = i => x >> i & 1; for (let i = 0; i < 6; i++) { dat(i, 8, t(i)); dat(8, 14 - i - 9, t(i + 9)); } dat(7, 8, t(6)); dat(8, 8, t(7)); dat(8, 7, t(8)); for (let i = 0; i < 8; i++) dat(8, n - 1 - i, t(i)); for (let i = 8; i < 15; i++) dat(n - 15 + i, 8, t(i)); dat(n - 8, 8, 1); };
    dd(0); const bit = m.ra.flatMap(x => [7, 6, 5, 4, 3, 2, 1, 0].map(i => x >> i & 1)); let k = 0, len = true;
    for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; for (let i = 0; i < n; i++) { const r = len ? n - 1 - i : i; for (const x of [c, c - 1]) if (!giu[r][x]) a[r][x] = bit[k++] || 0; } len = !len; }
    let tot = null; MAT.forEach((f, s) => { dd(dinhDang(s)); const b = a.map((h, r) => h.map((x, c) => giu[r][c] ? x : x ^ (f(r, c) === 0 ? 1 : 0))), p = phat(b); if (!tot || p < tot.p) tot = { p, b }; }); return tot.b;
  };
  const svg = chu => { const b = bang(chu); if (!b) return ''; const n = b.length + 8; return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="Mã QR vào phòng" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path fill="#0b1a19" d="${b.map((h, r) => h.map((x, c) => x ? `M${c + 4} ${r + 4}h1v1h-1z` : '').join('')).join('')}"/></svg>`; };
  return { svg, bang, suaLoi, dinhDang };
})();
if (typeof module === 'object') module.exports = QR;

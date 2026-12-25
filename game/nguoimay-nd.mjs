// Người máy Nhiều Đêm nghi ai. Tính lại từ nhật ký mỗi khi có chuyện mới, chỉ dùng những dòng mà người ngồi ở chỗ đó được thấy.
// Xét mọi cách chọn bầy Sói; điểm của một bầy = tổng điểm từng người U + điểm từng đôi W. Nhờ vậy bàn 15 người vẫn nhẹ.
const KHO = {}, NHO = new WeakMap(), LA_SOI = v => v === 'soi' || v === 'soicon' || v === 'soidon';
const bay = (n, s) => KHO[n + '-' + s] ||= (() => { const ra = [], a = []; (function di(tu) { if (a.length === s) { ra.push([...a]); return; } for (let i = tu; i < n; i++) { a.push(i); di(i + 1); a.pop(); } })(0); return ra; })();
// Ai làm gì với ai: cùng là Sói thì cộng x, chỉ người làm là Sói thì cộng y.
const lam = (U, W, i, a, x, y) => { if (i === a || a < 0 || a === null) return; U[i] += y; W[i][a] += x - y; W[a][i] += x - y; };
function chung(g) { // phần ai cũng thấy
  const n = g.vai.length, U = Array(n).fill(0), W = Array.from({ length: n }, () => Array(n).fill(0)), chac = {};
  for (const x of g.nk) if (!x.rieng) {
    if (x.t === 'phieu') x.phieu.forEach((a, i) => lam(U, W, i, a, -1.3, .15));
    else if (x.t === 'xu') x.xu.forEach((t, i) => { if (t !== null) lam(U, W, i, x.a, t ? -1 : .6, t ? .1 : -.15); });
    else if (x.t === 'noi') { // người thật có thể nói dối nên không tin tuyệt đối
      if (x.ra === 'soi') { U[x.i] += 2.5; U[x.a] += 3; W[x.i][x.a] -= 5; W[x.a][x.i] -= 5; } else { U[x.i] -= .7; U[x.a] -= 3; W[x.i][x.a] += 3; W[x.a][x.i] += 3; }
    } else if (x.t === 'chet') { if (x.vai) { if (x.vai !== 'bansoi') chac[x.i] = LA_SOI(x.vai); } else if (x.vi === 'dem') U[x.i] -= 2.5; } // chết trong đêm thì gần như chắc là Dân
    else if (x.t === 'hoangtu') chac[x.i] = false;
  }
  return { U, W, chac };
}
// Khả năng từng người là Sói theo người k, từ 0 đến 1.
export function kha(g, k) {
  let c = NHO.get(g); if (!c || c.dai !== g.nk.length) NHO.set(g, c = { dai: g.nk.length, chung: chung(g), rieng: {} });
  if (c.rieng[k]) return c.rieng[k];
  const { U, W } = c.chung, chac = { ...c.chung.chac }, n = g.vai.length, soSoi = g.vai.filter(LA_SOI).length, song = g.song.filter(Boolean).length, cupid = g.vai.includes('cupid'); // số Sói và có Cupid hay không là luật bàn, ai cũng biết
  const Ur = [...U], co = v => g.vai.includes(v); // vai nào có trong ván là chuyện ai cũng biết
  if (!LA_SOI(g.vai[k]) && g.thanh?.[k] === undefined) { // Sói thì nhìn bằng mắt của làng, để biết hùa theo ai
    chac[k] = false; for (const x of g.nk) if (x.i === k) {
      if (x.t === 'hoi') for (const j of x.ds) chac[j] = false; if (x.t === 'tham') { for (const j of x.ds) if (x.ra === 'dan') { if (!co('bansoi')) chac[j] = false; else Ur[j] -= 3.5; } else if (j !== k) Ur[j] += 1.5; } if (x.t === 'dong') Ur[x.a] += x.ra === 'co' ? -1.5 : .5; if (x.t !== 'soi') continue;
      const chua = !x.vai && x.ra === 'soi' ? co('lycan') : co('bansoi') && x.ra === 'dan'; // soi ra Sói có thể là Người Mang Máu Sói; soi ra Dân có thể là Bán Sói chưa bị cắn
      if (chua && chac[x.a] === undefined) Ur[x.a] += x.ra === 'soi' ? 3.5 : -3.5; else if (!chua) chac[x.a] = x.ra === 'soi';
    }
  }
  const p = Array(n).fill(0), khoa = Object.entries(chac).map(([j, s]) => [+j, s]); let tong = 0;
  for (const b of bay(n, soSoi)) {
    if (khoa.some(([j, s]) => b.includes(j) !== s)) continue; let con = 0, d = 0;
    for (let i = 0; i < b.length; i++) { if (g.song[b[i]]) con++; d += Ur[b[i]]; for (let j = 0; j < i; j++) d += W[b[i]][b[j]]; }
    if (!con || (!cupid && con * 2 >= song)) continue; // ván chưa hết thì còn Sói, và Sói vẫn ít hơn Dân
    const w = Math.exp(Math.min(d, 40)); tong += w; for (const i of b) p[i] += w;
  }
  return c.rieng[k] = tong ? p.map(x => x / tong) : p.map(() => soSoi / n);
}

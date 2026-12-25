// Người máy One Night: nói gì ban ngày và bỏ phiếu cho ai. Chỉ dùng điều người ngồi đó thấy trong đêm (dem.thay) và điều cả bàn nghe được (p.the, p.khai).
import ON from '../duyet-luat/one-night.js';
const { VAI, ten, laSoi } = ON, lay = (a, rng) => a[Math.floor(rng() * a.length)], dem = (a, v) => a.filter(x => x === v).length;
const T = (p, i) => p.nguoi[i].ten, thay = (p, i) => p.dem.thay?.[i] || {}, khac = (p, i) => p.nguoi.map((_, j) => j).filter(j => j !== i);
const thayNguoi = (p, i) => Object.entries(thay(p, i)).filter(([k]) => k[0] === 'n' && +k.slice(1) !== i).map(([k, v]) => [+k.slice(1), v]), thayGiua = (p, i) => Object.entries(thay(p, i)).filter(([k]) => k[0] === 'g').map(e => e[1]);
const vaiBiet = (p, i) => { const g = p.ban.goc[i]; return p.dem.doiPhe[i] || (g === 'nhanban' ? p.dem.nbVai : g) || g; }, phe = (p, i) => VAI[vaiBiet(p, i)].phe; // vai theo điều người đó biết
const CHE = ['tientri', 'trom', 'gayroi', 'say', 'matngu', 'dan', 'thosan', 'trituc', 'vesi']; // vai dễ nhận bừa, không để lại dấu trên bàn

// Trả về { i, the, chu, bao }: vai nhận, câu nói, và những lá người đó kể là đã thấy.
export function khai(p, i, rng) {
  const g = p.ban.goc[i], bo = p.cau.bo;
  if (phe(p, i) === 'dan') return { i, the: g, bao: Object.fromEntries(thayNguoi(p, i)), chu: `Tôi là ${ten(g)}. ${p.dem.biet[i].filter(t => !t.startsWith('Lát nữa')).join(' ').replace(/Bạn/g, 'Tôi').replace(/bạn/g, 'tôi')}`.trim() };
  // Không phải Dân thì bịa. Biết lá nào nằm giữa bàn thì nhận lá đó, vì không ai cãi được.
  const deNhan = bo.filter(v => CHE.includes(v)), vai = deNhan.length ? deNhan : bo.filter(v => VAI[v].phe === 'dan'), giua = thayGiua(p, i).filter(v => vai.includes(v)), dong = thayNguoi(p, i).filter(e => laSoi(e[1])).map(e => e[0]);
  const the = giua.length && rng() < .8 ? lay(giua, rng) : vai.length ? lay(vai, rng) : 'dan', nguoi = khac(p, i).filter(j => !dong.includes(j)), a = lay(nguoi, rng), b = lay(nguoi.filter(j => j !== a), rng), bao = {}; let ke = '';
  if (the === 'tientri' && a !== undefined) { bao[a] = rng() < .5 || !bo.includes('dan') ? 'soi' : 'dan'; ke = `${T(p, a)} là ${ten(bao[a])}.`; }
  else if (the === 'trom' && a !== undefined && bo.includes('dan')) { bao[a] = 'dan'; ke = `Tôi đổi lá với ${T(p, a)}. Lá mới của tôi là ${ten('dan')}.`; }
  else if (the === 'gayroi' && b !== undefined) ke = `Tôi đã tráo lá của ${T(p, a)} và ${T(p, b)}.`;
  else if (the === 'say') ke = 'Tôi đã đổi lá với một lá giữa bàn. Tôi không biết lá mới là gì.';
  else if (the === 'trituc') ke = `Lá giữa bàn tôi xem là ${ten(lay(giua.length ? giua : vai, rng))}.`;
  else if (the === 'matngu') ke = `Lá của tôi bây giờ là ${ten('matngu')}.`;
  return { i, the, bao, chu: `Tôi là ${ten(the)}. ${ke}`.trim() };
}
// Người thật gõ "Tấm là Sói" hay "tôi là Tiên Tri" thì người máy cũng hiểu.
const TU = [['ma sói', 'soi'], ['sói', 'soi'], ['dân', 'dan'], ...Object.keys(VAI).map(v => [ten(v).toLowerCase(), v])].sort((a, b) => b[0].length - a[0].length);
export function nghe(p, i, chu) {
  const s = ' ' + chu.toLowerCase().normalize('NFC') + ' ', sau = c => { const k = s.indexOf(c); return k < 0 ? null : TU.find(([t]) => s.slice(k + c.length).startsWith(t))?.[1] || null; }, x = (p.khai ||= {})[i] ||= { bao: {} };
  for (const j of khac(p, i)) { const v = sau(` ${T(p, j).toLowerCase().normalize('NFC')} là `); if (v) x.bao[j] = v; }
  for (const c of [' tôi là ', ' mình là ', ' tao là ', ' tớ là ']) { const v = sau(c); if (v && p.cau.bo.includes(v)) x.the = v; }
}
// Mức nghi từng người, càng cao càng giống Sói.
export function nghi(p, i) {
  const n = p.nguoi.length, d = Array(n).fill(0), bo = p.cau.bo, toi = p.ban.goc[i], dan = phe(p, i) === 'dan', nhan = p.nguoi.map((_, j) => p.the[j] || p.khai?.[j]?.the || null), giua = thayGiua(p, i), dung = Array(n).fill(false);
  if (dan) nhan[i] = toi;
  for (const v of new Set(nhan.filter(Boolean))) { // số người nhận một vai nhiều hơn số lá thì có người nói dối
    const con = dem(bo, v) - dem(giua, v) - (dan && toi === v ? 1 : 0), ai = khac(p, i).filter(j => nhan[j] === v);
    if (ai.length > con) for (const j of ai) { d[j] += con <= 0 ? 4.5 : 2 * (ai.length - con) / ai.length + .8; dung[j] = true; }
  }
  for (const j of khac(p, i)) { const v = nhan[j]; d[j] += laSoi(v) ? 4 : v === 'theosoi' ? 1 : v === 'dan' ? .5 : v ? 0 : .3; }
  for (const k of khac(p, i)) for (const [jj, v] of Object.entries(p.khai?.[k]?.bao || {})) {
    const j = +jj, tin = dung[k] ? .4 : 1;
    if (j === i) d[k] += !dan ? 0 : v === toi ? -3 : 4;
    else if (laSoi(v)) { d[j] += 3 * tin; d[k] += .6; }
    else if (nhan[j] === v) { d[j] -= 2 * tin; d[k] -= 1.5 * tin; }
    else if (nhan[j]) { d[j] += 1.2 * tin; d[k] += 1.2; }
  }
  for (const [j, v] of thayNguoi(p, i)) d[j] = dan ? (laSoi(v) ? 9 : v === 'chandoi' ? -9 : v === 'theosoi' ? 1 : -6) : laSoi(v) ? -20 : d[j];
  const trao = p.dem.trao?.[i]; if (trao) { const [a, b] = trao;[d[a], d[b]] = [d[b], d[a]]; } // chính mình tráo hai lá thì phe cũng đổi chỗ
  const dich = p.dem.dich?.[i]; if (dich) { const cu = [...d], { ds, h } = dich, m = ds.length; ds.forEach((j, k) => { d[ds[(k + h + m) % m]] = cu[j]; }); }
  for (const [j, v] of Object.entries(p.dem.lat || {})) if (+j !== i) d[j] = dan ? (v === 'dieutra' || v === 'nhanban' ? d[j] : -6) : d[j] + 1; // lá ngửa trên bàn; bùa có thể đã đè lên nhưng không ai biết
  d[i] = -99; return d;
}
// Phù Thủy đã xem lá giữa và phải đưa cho một người: lá Dân thì giữ cho người bất kỳ, lá Sói thì Dân đưa người khác, phe Sói thì tự lấy lá Dân.
export function phepDoi(p, i, ds, rng) { const kh = ds.filter(j => j !== i); return kh.length ? lay(kh, rng) : ds[0]; }
export function bau(p, i, rng) {
  if (vaiBiet(p, i) === 'vesi') { const d = nghi(p, i).map((x, j) => j === i ? 99 : x + rng() * .7); return d.indexOf(Math.min(...d)); } // Vệ Sĩ chỉ người mình tin nhất
  if (phe(p, i) === 'rieng') return lay(khac(p, i), rng);
  const d = nghi(p, i).map((x, j) => j === i ? -99 : x + rng() * .7); return d.indexOf(Math.max(...d));
}

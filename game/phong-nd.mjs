// Mode Nhiều Đêm: Ma Sói cổ điển, 6 đến 15 người. Cả luật lẫn nhịp ván nằm ở đây; không biết gì về mạng hay giờ thật.
// Các pha: xem (nhìn lá vai) → ndem (đêm, gọi từng vai) → nban (cãi nhau) → nphieu (chỉ tay) → nbien (biện hộ) → nxu (treo hay tha) → ndem ... → ket.
// nthosan chen vào giữa khi Thợ Săn chết.
import { GIO } from './gio.mjs';
import { kha } from './nguoimay-nd.mjs';
export const IT = 6, NHIEU = 15, SOI_NHIEU = 5;
export const DAC_BIET = ['tientri', 'baove', 'phuthuy', 'thosan', 'cupid'];
const THU_TU = ['cupid', 'capdoi', 'baove', 'soi', 'tientri', 'phuthuy'];

// ---------- Bộ vai ----------
export const caiDat = () => ({ tuDong: true, soi: 2, vai: [...DAC_BIET], loVai: false, tuBaoVe: true, demDau: true, bienHo: true, bietVai: false, hoa: 'khong', phut: 0 });
export const HOA = ['khong', 'lai', 'chet']; // hòa phiếu: không treo ai (luật gốc), bỏ phiếu lại một lần, cùng chết
export const goiY = n => ({ soi: n <= 6 ? 1 : n <= 10 ? 2 : n <= 14 ? 3 : 4, vai: n <= 6 ? ['tientri', 'baove', 'thosan'] : n === 7 ? ['tientri', 'baove', 'phuthuy'] : n <= 9 ? ['tientri', 'baove', 'phuthuy', 'thosan'] : [...DAC_BIET] });
export function canBo(p) { const c = p.cau.nd; if (c.tuDong) Object.assign(c, goiY(p.nguoi.length)); }
export const soDan = p => p.nguoi.length - p.cau.nd.soi - p.cau.nd.vai.length;
export function loi(p) {
  const n = p.nguoi.length, c = p.cau.nd;
  if (n < IT) return `Nhiều Đêm cần ít nhất ${IT} người`; if (n > NHIEU) return `Nhiều Đêm tối đa ${NHIEU} người`;
  if (soDan(p) < 0) return `Bỏ bớt ${-soDan(p)} vai`; if (c.soi * 2 >= n) return 'Sói phải ít hơn một nửa số người'; return null;
}
// Tin 'nd' của chủ phòng ở phòng chờ.
export function dat(p, m) {
  const c = p.cau.nd;
  if (m.goiY) c.tuDong = true;
  if ((m.soi === 1 || m.soi === -1) && c.soi + m.soi >= 1 && c.soi + m.soi <= SOI_NHIEU) { c.soi += m.soi; c.tuDong = false; }
  if (DAC_BIET.includes(m.vai)) { c.vai = c.vai.includes(m.vai) ? c.vai.filter(v => v !== m.vai) : DAC_BIET.filter(v => v === m.vai || c.vai.includes(v)); c.tuDong = false; }
  if (HOA.includes(m.hoa)) c.hoa = m.hoa;
  for (const k of ['loVai', 'tuBaoVe', 'demDau', 'bienHo', 'bietVai']) if (typeof m[k] === 'boolean') c[k] = m[k];
  if ([0, 1, 2, 3, 5, 7].includes(m.phut)) c.phut = m.phut;
  canBo(p);
}

const lay = (a, rng) => a[Math.floor(rng() * a.length)];
const xao = (a, rng) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const song = g => g.song.map((s, i) => s ? i : -1).filter(i => i >= 0);
const giu = (g, v) => g.vai.map((x, i) => x === v && g.song[i] ? i : -1).filter(i => i >= 0);
const ghi = (g, x) => g.nk.push(x);
const lech = g => !!g.cap && (g.vai[g.cap[0]] === 'soi') !== (g.vai[g.cap[1]] === 'soi'); // cặp đôi khác phe

export function batDau(p, now, rng) {
  if (loi(p)) return false; const n = p.nguoi.length, c = p.cau.nd;
  const vai = xao([...Array(c.soi).fill('soi'), ...c.vai, ...Array(soDan(p)).fill('dan')], rng);
  p.g = { vai, song: Array(n).fill(true), dem: 0, buoc: [], k: 0, doan: 'goi', viec: {}, som: null, cuu: true, doc: true, bao: null, baoTruoc: null, nan: null, cuuDem: false, docDem: null, soiChon: {}, cap: null, bi: null, phieu: null, xu: null, sau: null, luat: { loVai: c.loVai, tuBaoVe: c.tuBaoVe, demDau: c.demDau, bienHo: c.bienHo, bietVai: !!c.bietVai, hoa: c.hoa || 'khong' }, nk: [], thang: null };
  Object.assign(p, { nghi: Array.from({ length: n }, () => Array.from({ length: n }, () => rng())), doc: 0, tieng: null, pha: 'xem', tu: now, han: now + GIO.xem, san: p.nguoi.map(x => x.may), the: Array(n).fill(null), chat: [], lich: [], kq: null, ban: null, dem: null, phieu: null, dung: false });
  return true;
}
const noi = (p, f, now) => { p.tieng = { k: (p.tieng?.k || 0) + 1, f, luc: now }; };
const pha = (p, ten, now, dai) => Object.assign(p, { pha: ten, tu: now, han: now + dai });

// ---------- Ban đêm ----------
export function vaoNgay(p, now, rng) { p.tieng = null; vaoDem(p, now, rng, 'mo'); } // tên chung với các mode khác: hết phần xem bài
function vaoDem(p, now, rng, tieng) {
  const g = p.g, c = g.luat; g.dem++;
  Object.assign(g, { baoTruoc: g.bao, bao: null, nan: null, cuuDem: false, docDem: null, soiChon: {}, bi: null, phieu: null, xu: null, lai: null, k: 0 });
  // Vai đã chết vẫn được gọi như thường để không lộ, trừ khi luật bàn này lộ vai lúc chết.
  g.buoc = ['mo', ...THU_TU.filter(v => v === 'cupid' ? g.dem === 1 && g.vai.includes('cupid') : v === 'capdoi' ? g.dem === 1 && g.vai.includes('cupid') : g.vai.includes(v) && (!c.loVai || giu(g, v).length))];
  ghi(g, { t: 'dem', dem: g.dem }); vaoBuoc(p, now, rng, tieng);
}
const thuc = (g, v) => v === 'capdoi' ? (g.cap || []).filter(i => g.song[i]) : v === 'mo' ? [] : giu(g, v);
function vaoBuoc(p, now, rng, tieng) {
  const g = p.g, v = g.buoc[g.k]; g.doan = 'goi'; g.viec = {}; g.som = null; pha(p, 'ndem', now, GIO['nd_' + v]); noi(p, tieng || 'nd-' + v, now);
  if (v === 'mo') return;
  for (const i of thuc(g, v)) {
    const x = g.viec[i] = { vai: v, can: v, tin: [] };
    if (v === 'capdoi') { x.can = null; const y = g.cap.find(j => j !== i); x.tin.push({ t: 'cap', a: y, ...(g.luat.bietVai ? { vai: g.vai[y] } : {}) }); }
    if (v === 'soi' && g.dem === 1 && !g.luat.demDau) x.can = null;
    if (v === 'phuthuy' && ((!g.cuu && !g.doc) || (g.dem === 1 && !g.luat.demDau))) x.can = null;
  }
  for (const i of thuc(g, v)) if (p.nguoi[i].may) mayDem(p, i, rng);
  xetSom(p, now, rng);
}
// Xong việc sớm thì đi tiếp sớm, nhưng cộng một khoảng ngẫu nhiên để không ai đoán được vai đó còn sống hay không.
function xetSom(p, now, rng) {
  const g = p.g, it = GIO.ndIt, a = Object.keys(g.viec).map(Number);
  const xong = a.length === 0 || a.every(i => !g.viec[i].can || (p.nguoi[i].mat && g.viec[i].can)) || (g.buoc[g.k] === 'soi' && dongY(p));
  if (!xong) { g.som = null; return; }
  g.som ??= Math.max(now + GIO.nd321 / 3, p.tu + it) + rng() * it * (a.length ? .5 : 1.2);
}
const dongY = p => { const g = p.g, s = giu(g, 'soi').filter(i => !p.nguoi[i].mat || p.nguoi[i].may), c = s.map(i => g.soiChon[i]); return c.length > 0 && c.every(j => j !== undefined && j === c[0]); };
// Những người mà i được chọn lúc này.
export function duoc(p, i) {
  const g = p.g, c = g.viec[i]?.can, s = song(g);
  if (p.pha === 'nthosan') return g.ban === i ? s : [];
  switch (c) {
    case 'cupid': return s; case 'soi': return s.filter(j => g.vai[j] !== 'soi'); case 'tientri': return s.filter(j => j !== i);
    case 'baove': return s.filter(j => j !== g.baoTruoc && (j !== i || g.luat.tuBaoVe)); case 'phuthuy': return g.doc ? s.filter(j => j !== i) : [];
  }
  return [];
}
// Phù Thủy thấy nạn nhân chỉ khi còn bình cứu.
const nanCua = (p, i) => { const g = p.g; return g.viec[i]?.vai === 'phuthuy' && g.cuu && !g.cuuDem ? g.nan : null; };
function lam(p, i, m, now, rng) {
  const g = p.g, x = g.viec[i]; if (p.pha !== 'ndem' || g.doan !== 'goi' || !x?.can) return false;
  const ds = duoc(p, i), v = x.can, ok = j => Number.isInteger(j) && ds.includes(j);
  if (v === 'cupid') { if (!ok(m.a) || !ok(m.b) || m.a === m.b) return false; g.cap = [m.a, m.b]; x.can = null; ghi(g, { t: 'cap', i, a: m.a, b: m.b, rieng: [i] }); for (const k of g.cap) ghi(g, { t: 'yeu', i: k, a: g.cap.find(j => j !== k), rieng: [k] }); }
  else if (v === 'baove') { if (m.boQua) { ghi(g, { t: 'nghi', i, rieng: [i] }); } else { if (!ok(m.a)) return false; g.bao = m.a; ghi(g, { t: 'bao', i, a: m.a, rieng: [i] }); } x.can = null; }
  else if (v === 'tientri') { if (!ok(m.a)) return false; x.can = null; const ra = g.vai[m.a] === 'soi' ? 'soi' : 'dan'; x.tin.push({ t: 'soi', a: m.a, ra }); ghi(g, { t: 'soi', i, a: m.a, ra, rieng: [i] }); }
  else if (v === 'soi') { if (!ok(m.a)) return false; g.soiChon[i] = m.a; for (const k of giu(g, 'soi')) if (p.nguoi[k].may) g.soiChon[k] = m.a; }
  else if (v === 'phuthuy') {
    if (m.cuu) { if (!g.cuu || g.cuuDem || g.nan === null) return false; g.cuuDem = true; ghi(g, { t: 'cuu', i, a: g.nan, rieng: [i] }); if (!g.doc) x.can = null; }
    else if (m.boQua) x.can = null;
    else { if (!ok(m.a)) return false; g.docDem = m.a; ghi(g, { t: 'doc', i, a: m.a, rieng: [i] }); x.can = null; }
  } else return false;
  xetSom(p, now, rng); return true;
}
function chotBuoc(p, now, rng) {
  const g = p.g, v = g.buoc[g.k];
  if (v === 'cupid') for (const i of giu(g, 'cupid')) if (g.viec[i]?.can) { const [a, b] = xao(song(g), rng); lam(p, i, { a, b }, now, rng); }
  if (v === 'soi' && (g.dem > 1 || g.luat.demDau)) {
    const s = giu(g, 'soi'), dem = {}; for (const i of s) if (g.soiChon[i] !== undefined) dem[g.soiChon[i]] = (dem[g.soiChon[i]] || 0) + 1;
    const m = Math.max(0, ...Object.values(dem)), top = Object.keys(dem).filter(j => dem[j] === m).map(Number);
    if (s.length) { g.nan = lay(top.length ? top : song(g).filter(j => g.vai[j] !== 'soi'), rng); ghi(g, { t: 'can', a: g.nan, rieng: [...g.vai.keys()].filter(i => g.vai[i] === 'soi') }); }
  }
  if (v === 'phuthuy') { if (g.cuuDem) g.cuu = false; if (g.docDem !== null) g.doc = false; }
}

// ---------- Chết ----------
// Giết một loạt người. Người yêu chết theo. Trả về danh sách vừa chết.
function giet(g, ds) {
  const ra = [];
  const mot = (i, vi) => { if (i === null || !g.song[i]) return; g.song[i] = false; ra.push(i); ghi(g, { t: 'chet', i, vi, ...(g.luat.loVai ? { vai: g.vai[i] } : {}) }); if (g.cap?.includes(i)) mot(g.cap.find(j => j !== i), 'yeu'); };
  for (const [i, vi] of ds) mot(i, vi); return ra;
}
function xetThang(g) {
  const s = song(g), soi = s.filter(i => g.vai[i] === 'soi').length;
  if (!s.length) return 'khong'; if (s.length === 2 && lech(g) && g.cap.every(i => g.song[i])) return 'doi';
  if (!soi) return 'dan'; if (soi >= s.length - soi && !(lech(g) && g.cap.every(i => g.song[i]))) return 'soi'; return null; // cặp đôi khác phe còn sống thì chưa ai thắng được
}
// Sau khi có người chết: Thợ Săn bắn, xét thắng thua, rồi sang pha kế.
function sauChet(p, chet, sau, now, rng) {
  const g = p.g, ts = chet.find(i => g.vai[i] === 'thosan'); g.sau = sau;
  if (ts !== undefined && song(g).length) { g.ban = ts; pha(p, 'nthosan', now, GIO.ndBan); noi(p, 'nd-thosan', now); g.som = p.nguoi[ts].may ? now + GIO.may * 2.4 : p.nguoi[ts].mat ? now + GIO.may * 2.4 : null; return; }
  g.ban = null; g.som = null; const t = g.thang = xetThang(g);
  if (t) {
    const thang = g.vai.map((_, i) => i).filter(i => t === 'doi' ? g.cap.includes(i) : !(lech(g) && g.cap.includes(i)) && (t === 'soi' ? g.vai[i] === 'soi' : t === 'dan' && g.vai[i] !== 'soi'));
    p.kq = { ketQua: { dan: 'Dân thắng', soi: 'Sói thắng', doi: 'Cặp đôi thắng', khong: 'Không ai thắng' }[t], thang }; thang.forEach(i => p.nguoi[i].diem++); ghi(g, { t: 'ket', phe: t });
    Object.assign(p, { pha: 'ket', tu: now, han: null }); return;
  }
  if (sau === 'ngay') vaoBan(p, now, rng); else vaoDem(p, now, rng, chet.length || g.treo ? 'nd-dem-treo' : 'nd-dem-khong');
}
function sangRa(p, now, rng) {
  const g = p.g, ds = []; g.treo = false;
  if (g.nan !== null && g.nan !== g.bao && !g.cuuDem) ds.push([g.nan, 'dem']); if (g.docDem !== null) ds.push([g.docDem, 'dem']);
  ghi(g, { t: 'sang', dem: g.dem }); const chet = giet(g, ds); if (!chet.length) ghi(g, { t: 'yen' });
  g.tiengSang = chet.length ? 'nd-sang-chet' : 'nd-sang-yen'; sauChet(p, chet, 'ngay', now, rng);
}
function banChet(p, j, now, rng) { const g = p.g, i = g.ban; ghi(g, { t: 'ban', i, a: j }); g.ban = null; const chet = j === null ? [] : giet(g, [[j, 'ban']]); sauChet(p, chet.filter(k => k !== i), g.sau, now, rng); }

// ---------- Ban ngày ----------
export const phut = p => p.cau.nd.phut || (song(p.g).length <= 6 ? 3 : song(p.g).length <= 10 ? 4 : 5);
function vaoBan(p, now, rng) {
  const g = p.g; pha(p, 'nban', now, phut(p) * 60000); noi(p, g.tiengSang, now); p.san = p.nguoi.map((x, i) => x.may || !g.song[i]);
  p.lich = []; // người máy lên tiếng
  for (const i of song(g)) if (p.nguoi[i].may) {
    const biet = g.nk.filter(x => x.t === 'soi' && x.i === i && !x.noi && g.song[x.a]), x = biet.find(y => y.ra === 'soi') || (g.dem > 1 && biet[0]);
    if (g.vai[i] === 'tientri' && x) { x.noi = true; p.lich.push({ luc: now + 9000 + rng() * 20000, i, a: x.a, ra: x.ra }); }
    else if (g.vai[i] === 'soi' && rng() < .22) p.lich.push({ luc: now + 12000 + rng() * 25000, i, a: lay(song(g).filter(j => g.vai[j] !== 'soi'), rng), ra: 'soi' });
  }
  p.lich.sort((a, b) => a.luc - b.luc);
  if (song(g).every(i => p.nguoi[i].may)) p.han = Math.min(p.han, Math.max(now + GIO.ndMay, ...p.lich.map(l => l.luc + GIO.ndMay / 4))); // chỉ còn người máy: đừng bắt người chết ngồi chờ
}
const mayNoi = (p, l) => { ghi(p.g, { t: 'noi', i: l.i, a: l.a, ra: l.ra }); };
// Mức muốn treo j của người máy i. p.nghi là cảm tính riêng, từ 0 đến 1.
const nghiNgo = (p, i, j) => (kha(p.g, i)[j] - p.g.vai.filter(v => v === 'soi').length / p.g.vai.length) * 6 + p.nghi[i][j] * .5;
const ghet = (p, i, j) => p.g.cap?.includes(i) && p.g.cap.includes(j) ? -9 : p.g.vai[i] === 'soi' && p.g.vai[j] === 'soi' ? -5 : nghiNgo(p, i, j);
// Ai được chỉ khi bỏ phiếu: người còn sống khác mình, không phải người yêu (luật gốc); lần bỏ phiếu lại thì chỉ những người vừa hòa.
export const chiDuoc = (g, i) => song(g).filter(j => j !== i && !(g.cap?.includes(i) && g.cap.includes(j)) && (!g.lai || g.lai.includes(j)));
function vaoPhieu(p, now, rng) {
  const g = p.g; p.lich = []; pha(p, 'nphieu', now, GIO.nd321 + GIO.ndPhieu); noi(p, 'phieu', now); g.phieu = g.vai.map(() => null);
  for (const i of song(g)) if (p.nguoi[i].may) { const kh = chiDuoc(g, i).map(j => [ghet(p, i, j) + rng() * .8, j]).sort((a, b) => b[0] - a[0])[0]; g.phieu[i] = kh?.[0] > .6 ? kh[1] : -1; }
  duPhieu(p, now);
}
// Ai cần chọn đã chọn hết thì chốt, nhưng không sớm hơn lúc đọc xong câu gọi.
function duPhieu(p, now) {
  const g = p.g, xu = p.pha === 'nxu', a = xu ? g.xu : g.phieu;
  g.som = song(g).every(k => (xu && k === g.bi) || a[k] !== null || p.nguoi[k].mat) ? Math.max(now, p.tu + (xu ? GIO.ndXuIt : GIO.nd321)) : null;
}
function hetPhieu(p, now, rng) {
  const g = p.g, dem = {}; g.som = null; g.phieu.forEach(j => { if (j !== null && j >= 0) dem[j] = (dem[j] || 0) + 1; }); ghi(g, { t: 'phieu', phieu: g.phieu });
  const m = Math.max(0, ...Object.values(dem)), top = Object.keys(dem).filter(j => dem[j] === m).map(Number);
  if (top.length > 1 && g.luat.hoa === 'lai' && !g.lai) { g.lai = top; ghi(g, { t: 'lai', ds: top }); return vaoPhieu(p, now, rng); }
  if (top.length > 1 && g.luat.hoa === 'chet') { g.treo = true; ghi(g, { t: 'cungchet' }); return sauChet(p, giet(g, top.map(i => [i, 'treo'])), 'dem', now, rng); }
  if (top.length !== 1) { ghi(g, { t: 'khongtreo', vi: top.length ? 'hoa' : 'khong' }); g.treo = false; return sauChet(p, [], 'dem', now, rng); }
  g.bi = top[0]; if (!g.luat.bienHo) return treo(p, now, rng);
  pha(p, 'nbien', now, GIO.ndBien); noi(p, 'nd-bienho', now); g.som = p.nguoi[g.bi].may || p.nguoi[g.bi].mat ? now + GIO.may * 2.6 : null;
}
function vaoXu(p, now, rng) {
  const g = p.g; g.som = null; pha(p, 'nxu', now, GIO.ndXu); noi(p, 'nd-xu', now); g.xu = g.vai.map(() => null);
  for (const i of song(g)) if (i !== g.bi && p.nguoi[i].may) g.xu[i] = ghet(p, i, g.bi) + rng() * .7 > .75;
  duPhieu(p, now);
}
function hetXu(p, now, rng) {
  const g = p.g; g.som = null; const t = g.xu.filter(x => x === true).length, h = g.xu.filter(x => x === false).length; ghi(g, { t: 'xu', a: g.bi, xu: g.xu, treo: t, tha: h });
  if (t > h) return treo(p, now, rng); g.treo = false; ghi(g, { t: 'khongtreo', vi: 'tha' }); sauChet(p, [], 'dem', now, rng);
}
function treo(p, now, rng) { const g = p.g; g.treo = true; sauChet(p, giet(g, [[g.bi, 'treo']]), 'dem', now, rng); }

// ---------- Người máy ban đêm ----------
function mayDem(p, i, rng) {
  const g = p.g, x = g.viec[i], ds = duoc(p, i); if (!x?.can) return; const n = j => ghet(p, i, j) + rng();
  const nhat = a => a.map(j => [n(j), j]).sort((a, b) => b[0] - a[0])[0]?.[1];
  switch (x.can) {
    case 'cupid': { const [a, b] = xao(ds, rng); lam(p, i, { a, b }, p.tu, rng); break; }
    case 'baove': lam(p, i, { a: lay(ds, rng) }, p.tu, rng); break;
    case 'tientri': lam(p, i, { a: nhat(ds.filter(j => !g.nk.some(x => x.t === 'soi' && x.i === i && x.a === j))) ?? lay(ds, rng) }, p.tu, rng); break;
    case 'soi': { const nguoi = giu(g, 'soi').find(k => !p.nguoi[k].may && g.soiChon[k] !== undefined), kia = giu(g, 'soi').find(k => g.soiChon[k] !== undefined); g.soiChon[i] = g.soiChon[nguoi ?? kia] ?? lay(ds.filter(j => !g.cap?.includes(i) || !g.cap.includes(j)), rng) ?? ds[0]; break; }
    case 'phuthuy': if (g.cuu && g.nan !== null && (g.nan === i || rng() < .5)) lam(p, i, { cuu: true }, p.tu, rng); if (x.can) { const j = nhat(ds); lam(p, i, g.doc && j !== undefined && nghiNgo(p, i, j) > 2.8 ? { a: j } : { boQua: true }, p.tu, rng); }
  }
}

// ---------- Giờ ----------
const duSan = p => p.nguoi.every((x, i) => p.san[i] || !p.g.song[i] || x.may || x.mat);
export function moc(p) {
  if (!p.han) return Infinity; const a = [p.han];
  if (p.pha !== 'xem' && p.g.som != null && ['ndem', 'nthosan', 'nbien', 'nphieu', 'nxu'].includes(p.pha)) a.push(p.g.som);
  if (p.pha === 'nban' && p.lich.length) a.push(p.lich[0].luc);
  return Math.min(...a);
}
export function toiGio(p, now, rng) {
  const g = p.g;
  switch (p.pha) {
    case 'xem': return vaoNgay(p, now, rng);
    case 'ndem': {
      const v = g.buoc[g.k];
      if (g.doan === 'goi' && v !== 'mo') { chotBuoc(p, now, rng); g.doan = 'dong'; g.viec = {}; g.som = null; pha(p, 'ndem', now, GIO.dong); noi(p, ['soi', 'tientri'].includes(v) ? v + '-dong' : `nd-${v}-dong`, now); return; }
      if (++g.k < g.buoc.length) return vaoBuoc(p, now, rng); return sangRa(p, now, rng);
    }
    case 'nthosan': { const i = g.ban; return banChet(p, p.nguoi[i].may ? song(g).map(j => [ghet(p, i, j) + rng(), j]).sort((a, b) => b[0] - a[0])[0][1] : null, now, rng); }
    case 'nban': if (p.lich.length && p.lich[0].luc <= now) return mayNoi(p, p.lich.shift()); return vaoPhieu(p, now, rng);
    case 'nphieu': return hetPhieu(p, now, rng); case 'nbien': return vaoXu(p, now, rng); case 'nxu': return hetXu(p, now, rng);
  }
}

// ---------- Tin từ người chơi ----------
export function nhan(p, i, m, now, rng) {
  const g = p.g, chu = p.nguoi[i].id === p.chu, s = g.song[i];
  switch (m.t) {
    case 'lam': // Sói thấy lựa chọn của nhau, các vai khác chỉ báo lại cho chính họ
      if (p.pha === 'nthosan') { if (g.ban !== i) return null; if (m.boQua) { banChet(p, null, now, rng); return 'all'; } if (!duoc(p, i).includes(m.a)) return null; banChet(p, m.a, now, rng); return 'all'; }
      { const soi = g.viec[i]?.can === 'soi'; return s && lam(p, i, m, now, rng) ? soi ? 'all' : 'toi' : null; }
    case 'san': if (p.pha === 'nbien' && g.bi === i) { vaoXu(p, now, rng); return 'all'; } if (p.pha !== 'nban' || !s) return null; p.san[i] = !p.san[i]; if (duSan(p)) vaoPhieu(p, now, rng); return 'all';
    case 'the': if (p.pha !== 'nban' || !s || (m.vai !== null && !g.vai.includes(m.vai))) return null; p.the[i] = m.vai; return 'all';
    case 'them': if (!chu || p.pha !== 'nban') return null; p.han += 60000; return 'all';
    case 'bophieu': if (!chu || p.pha !== 'nban') return null; vaoPhieu(p, now, rng); return 'all';
    case 'phieu': if (p.pha !== 'nphieu' || !s || !Number.isInteger(m.j) || (m.j !== -1 && !chiDuoc(g, i).includes(m.j))) return null; g.phieu[i] = m.j; duPhieu(p, now); if (g.som === now) hetPhieu(p, now, rng); return 'all';
    case 'xu': if (p.pha !== 'nxu' || !s || i === g.bi || typeof m.treo !== 'boolean') return null; g.xu[i] = m.treo; duPhieu(p, now); if (g.som === now) hetXu(p, now, rng); return 'all';
  }
  return null;
}
export const TIN = ['lam', 'san', 'the', 'them', 'bophieu', 'phieu', 'xu'];

// ---------- Chat: người chết và Sói ban đêm có kênh riêng ----------
export const daChet = (p, i) => !!p.g && !p.g.song[i] && !(p.pha === 'nthosan' && p.g.ban === i); // Thợ Săn chưa bắn xong thì chưa được xem gì thêm
export function kenh(p, i) { // null: không được nói lúc này
  if (p.pha === 'ket') return {}; if (daChet(p, i)) return { ma: true };
  if (['nban', 'nbien'].includes(p.pha)) return {}; return p.pha === 'ndem' && p.g.doan === 'goi' && p.g.viec[i]?.vai === 'soi' ? { soi: true } : null;
}
export const doc = (p, i, x) => p.pha === 'ket' || daChet(p, i) || (!x.ma && (!x.soi || (p.g.vai[i] === 'soi' && p.pha === 'ndem'))); // lời bầy Sói chỉ hiện ban đêm, ban ngày người ngồi cạnh liếc thấy là lộ

// ---------- Những gì người i được thấy ----------
// Người chết được xem hết, như ngoài đời ngồi mở mắt coi cả làng chơi.
export function xem(p, i) {
  const g = p.g, het = p.pha === 'ket' || daChet(p, i), nk = g.nk.filter(x => het || !x.rieng || x.rieng.includes(i)).map(({ noi: _, ...x }) => x), v = g.viec[i], soi = g.vai[i] === 'soi';
  const r = {
    dem: g.dem, vai: g.vai[i], song: g.song, luat: g.luat, bo: { ...demVai(g) }, dong: soi ? giuHet(g, 'soi').filter(j => j !== i) : [], yeu: g.cap?.includes(i) ? g.cap.find(j => j !== i) : null, yeuVai: g.luat.bietVai && g.cap?.includes(i) ? g.vai[g.cap.find(j => j !== i)] : null,
    lo: g.vai.map((x, j) => het || (g.luat.loVai && !g.song[j]) ? x : null), nkN: nk.length, nk: het ? nk.slice(-90) : nk.slice(-50), bi: g.bi, ban: p.pha === 'nthosan' ? g.ban : null
  };
  if (g.vai[i] === 'phuthuy') r.thuoc = { cuu: g.cuu && !g.cuuDem, doc: g.doc && g.docDem === null };
  if (p.pha === 'ndem') { r.buoc = { vai: g.buoc[g.k], doan: g.doan }; if (v) { r.viec = { ...v, duoc: duoc(p, i) }; if (v.vai === 'soi') r.viec.chon = Object.fromEntries(Object.entries(g.soiChon)); if (v.vai === 'phuthuy') r.viec.nan = nanCua(p, i); } }
  if (p.pha === 'nthosan' && g.ban === i) r.viec = { vai: 'thosan', can: 'thosan', tin: [], duoc: duoc(p, i) };
  if (p.pha === 'nphieu') { r.phieuToi = g.phieu[i]; r.duocChi = g.song[i] ? chiDuoc(g, i) : []; r.lai = g.lai; r.daBo = g.phieu.map(x => x !== null); }
  if (p.pha === 'nxu') { r.xuToi = g.xu[i]; r.daBo = g.xu.map(x => x !== null); }
  if (p.pha === 'nbien' || p.pha === 'nxu') r.phieu = g.phieu;
  if (p.pha === 'ket') r.cap = g.cap;
  return r;
}
const giuHet = (g, v) => g.vai.map((x, i) => x === v ? i : -1).filter(i => i >= 0);
// Luôn theo một thứ tự cố định: đếm theo thứ tự chỗ ngồi sẽ lộ ai mang vai gì.
const demVai = g => Object.fromEntries(['soi', ...DAC_BIET, 'dan'].map(v => [v, giuHet(g, v).length]).filter(x => x[1]));

// Mode Nhiều Đêm: Ma Sói cổ điển, 6 đến 15 người. Cả luật lẫn nhịp ván nằm ở đây; không biết gì về mạng hay giờ thật.
// Các pha: xem (nhìn lá vai) → ndem (đêm, gọi từng vai) → nban (cãi nhau) → nphieu (chỉ tay) → nbien (biện hộ) → nxu (treo hay tha) → ndem ... → ket.
// nthosan chen vào giữa khi Thợ Săn chết.
import { GIO } from './gio.mjs';
import { kha } from './nguoimay-nd.mjs';
export const IT = 6, NHIEU = 15, SOI_NHIEU = 5;
// Vai theo bộ Ultimate Werewolf (bản Mỹ). 'soi' đếm riêng vì có nhiều lá; Hội Kín luôn đi đôi.
export const DAC_BIET = ['tientri', 'tapsu', 'baove', 'phuthuy', 'thosan', 'cupid', 'hoikin', 'truonglang', 'hoangtu', 'gali', 'kebenh', 'lycan', 'bansoi', 'soicon', 'theosoi', 'chandoi',
  'thayte', 'thamtu', 'badong', 'phapsucam', 'gayroi', 'gakho', 'chuhoa', 'soidon', 'phapsusoi', 'giaochu', 'giangho'];
const THU_TU = ['cupid', 'capdoi', 'hoikin', 'theosoi', 'giangho', 'thayte', 'baove', 'soi', 'tientri', 'thamtu', 'badong', 'phapsusoi', 'phuthuy', 'phapsucam', 'giaochu', 'gayroi'], DEM_DAU = ['cupid', 'capdoi', 'hoikin', 'theosoi', 'giangho'];
const YEN_NGHI = ['baove', 'phuthuy']; // đêm đầu yên bình thì chưa cần gọi
// Điểm từng lá theo bộ gốc: cộng cả bàn gần 0 là cân. Gã Lì không có trong bản luật tìm được, tạm lấy bằng Kẻ Bệnh.
export const DIEM = { soi: -6, dan: 1, tientri: 7, tapsu: 4, baove: 3, phuthuy: 4, thosan: 3, cupid: -3, hoikin: 2, truonglang: 2, hoangtu: 3, gali: 3, kebenh: 3, lycan: -1, bansoi: -3, soicon: -8, theosoi: -6, chandoi: 1, thayte: 3, thamtu: 3, badong: 3, phapsucam: 1, gayroi: 2, gakho: 2, chuhoa: -2, soidon: -5, phapsusoi: -3, giaochu: 1, giangho: 0 };
const soLa = v => v === 'hoikin' ? 2 : 1;
// Ai là Sói thật (kể cả Bán Sói đã bị cắn), ai theo phe Sói, Tiên Tri soi ra gì.
const LA_SOI = ['soi', 'soicon', 'soidon'], RIENG = ['chandoi', 'giaochu', 'giangho'];
export const laSoi = (g, i) => LA_SOI.includes(g.vai[i]) || g.thanh?.[i] !== undefined;
export const pheCua = (g, i) => laSoi(g, i) || ['theosoi', 'phapsusoi'].includes(g.vai[i]) ? 'soi' : RIENG.includes(g.vai[i]) ? 'rieng' : 'dan';
const soiRa = (g, i) => laSoi(g, i) || g.vai[i] === 'lycan' ? 'soi' : 'dan', vaiThat = (g, i) => g.thanh?.[i] !== undefined ? 'soi' : g.vai[i];

// ---------- Bộ vai ----------
export const caiDat = () => ({ tuDong: true, soi: 2, vai: ['tientri', 'baove', 'phuthuy', 'cupid'], loVai: true, tuBaoVe: true, demDau: false, bienHo: true, bietVai: false, soiVai: false, soiNhieu: true, tuCuu: true, maThay: true, hoa: 'khong', chan: 'treo', phut: 0 });
// Luật nhà, chỗ luật gốc không nói. soiNhieu: bầy chọn khác nhau thì theo số đông (tắt: không cắn được ai). tuCuu: Phù Thủy tự cứu được. maThay: người chết thấy hết vai.
export const HOA = ['khong', 'lai', 'chet']; // hòa phiếu: không treo ai (luật gốc), bỏ phiếu lại một lần, cùng chết
export const CHAN = ['treo', 'chet']; // Kẻ Chán Đời thắng khi bị treo cổ, hay chết kiểu nào cũng thắng
const GOI_Y = {
  6: [1, 'tientri bansoi'], 7: [2, 'tientri baove'], 8: [2, 'tientri baove bansoi'], 9: [2, 'tientri phuthuy thosan bansoi lycan'], 10: [2, 'tientri baove thosan bansoi cupid chandoi'],
  11: [2, 'soicon tientri phuthuy baove thosan truonglang'], 12: [2, 'soicon tientri phuthuy baove cupid hoikin hoangtu'], 13: [2, 'soicon theosoi tientri tapsu phuthuy baove hoikin kebenh'],
  14: [2, 'soicon theosoi bansoi tientri tapsu phuthuy baove thosan hoikin'], 15: [3, 'soicon tientri tapsu phuthuy baove thosan hoikin hoangtu gali cupid']
};
export const goiY = n => { const [soi, v] = GOI_Y[Math.max(IT, Math.min(NHIEU, n))], ds = v.split(' '); return { soi, vai: DAC_BIET.filter(x => ds.includes(x)) }; };
export function canBo(p) { const c = p.cau.nd; if (c.tuDong) Object.assign(c, goiY(p.nguoi.length)); }
export const soDan = p => p.nguoi.length - p.cau.nd.soi - p.cau.nd.vai.reduce((t, v) => t + soLa(v), 0);
export const soSoi = c => c.soi + c.vai.filter(v => LA_SOI.includes(v)).length;
export const canCan = p => { const c = p.cau.nd; return c.soi * DIEM.soi + c.vai.reduce((t, v) => t + soLa(v) * DIEM[v], 0) + Math.max(0, soDan(p)) * DIEM.dan; };
export function loi(p) {
  const n = p.nguoi.length, c = p.cau.nd;
  if (n < IT) return `Nhiều Đêm cần ít nhất ${IT} người`; if (n > NHIEU) return `Nhiều Đêm tối đa ${NHIEU} người`;
  if (soDan(p) < 0) return `Bỏ bớt ${-soDan(p)} lá`; if (soSoi(c) * 2 >= n) return 'Sói phải ít hơn một nửa số người';
  if (c.vai.includes('tapsu') && !c.vai.includes('tientri')) return 'Tiên Tri Tập Sự cần có Tiên Tri'; if (c.vai.includes('phapsusoi') && !c.vai.includes('tientri')) return 'Pháp Sư Sói cần có Tiên Tri'; return null;
}
// Tin 'nd' của chủ phòng ở phòng chờ.
export function dat(p, m) {
  const c = p.cau.nd;
  if (m.goiY) c.tuDong = true;
  if ((m.soi === 1 || m.soi === -1) && c.soi + m.soi >= 1 && c.soi + m.soi <= SOI_NHIEU) { c.soi += m.soi; c.tuDong = false; }
  if (DAC_BIET.includes(m.vai)) { c.vai = c.vai.includes(m.vai) ? c.vai.filter(v => v !== m.vai) : DAC_BIET.filter(v => v === m.vai || c.vai.includes(v)); c.tuDong = false; }
  if (HOA.includes(m.hoa)) c.hoa = m.hoa; if (CHAN.includes(m.chan)) c.chan = m.chan;
  for (const k of ['loVai', 'tuBaoVe', 'demDau', 'bienHo', 'bietVai', 'soiVai', 'soiNhieu', 'tuCuu', 'maThay']) if (typeof m[k] === 'boolean') c[k] = m[k];
  if ([0, 1, 2, 3, 5, 7].includes(m.phut)) c.phut = m.phut;
  canBo(p);
}

const lay = (a, rng) => a[Math.floor(rng() * a.length)];
const xao = (a, rng) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const song = g => g.song.map((s, i) => s ? i : -1).filter(i => i >= 0);
const giu = (g, v) => g.vai.map((x, i) => x === v && g.song[i] ? i : -1).filter(i => i >= 0);
const bay = g => song(g).filter(i => laSoi(g, i)), bayHet = g => g.vai.map((_, i) => i).filter(i => laSoi(g, i));
const nhinSoi = g => giu(g, 'tientri').length ? giu(g, 'tientri') : giu(g, 'tapsu'); // Tiên Tri chết thì Tập Sự thay, vẫn thức ở tiếng gọi "Tiên Tri"
const nang = (g, i) => g.vai[i] === 'truonglang' ? 2 : 1; // phiếu Trưởng Làng tính hai
const ghi = (g, x) => g.nk.push(x);
const lech = g => { if (!g.cap) return false; const [a, b] = g.cap.map(i => pheCua(g, i)); return a !== b && a !== 'rieng' && b !== 'rieng'; }; // cặp đôi khác phe

export function batDau(p, now, rng) {
  if (loi(p)) return false; const n = p.nguoi.length, c = p.cau.nd;
  const vai = xao([...Array(c.soi).fill('soi'), ...c.vai.flatMap(v => Array(soLa(v)).fill(v)), ...Array(soDan(p)).fill('dan')], rng);
  p.g = { vai, song: Array(n).fill(true), dem: 0, buoc: [], k: 0, doan: 'goi', viec: {}, som: null, cuu: true, doc: true, bao: null, baoTruoc: null, nan: [], cuuDem: null, docDem: null, soiChon: {}, lan: 0, cap: null, thanh: {}, li: {}, hai: 0, benh: 0, hien: [], chan: null, ...MOI(), giao: c.vai.includes('giaochu') ? [vai.indexOf('giaochu')] : null, bi: null, phieu: null, xu: null, sau: null, luat: { loVai: c.loVai, tuBaoVe: c.tuBaoVe, demDau: c.demDau, bienHo: c.bienHo, bietVai: !!c.bietVai, soiVai: !!c.soiVai, soiNhieu: c.soiNhieu !== false, tuCuu: c.tuCuu !== false, maThay: c.maThay !== false, chan: c.chan || 'treo', hoa: c.hoa || 'khong' }, nk: [], thang: null };
  Object.assign(p, { nghi: Array.from({ length: n }, () => Array.from({ length: n }, () => rng())), doc: 0, tieng: null, pha: 'xem', tu: now, han: now + GIO.xem, san: p.nguoi.map(x => x.may), the: Array(n).fill(null), chat: [], lich: [], kq: null, ban: null, dem: null, phieu: null, dung: false });
  return true;
}
// dung: việc cả ván làm một lần đã làm chưa. phuoc: ai đang được ban phước. cam, camCu: ai bị câm ngày này, ai từng bị. roi: đêm Kẻ Gây Rối ra tay. giao: những người theo Giáo Chủ. thu: hai người Giang Hồ muốn chết.
const MOI = () => ({ dung: {}, phuoc: null, cam: null, camCu: [], roi: 0, giao: null, thu: null });
const noi = (p, f, now) => { p.tieng = { k: (p.tieng?.k || 0) + 1, f, luc: now }; };
const pha = (p, ten, now, dai) => Object.assign(p, { pha: ten, tu: now, han: now + dai });

// ---------- Ban đêm ----------
export function vaoNgay(p, now, rng) { p.tieng = null; vaoDem(p, now, rng, 'mo'); } // tên chung với các mode khác: hết phần xem bài
function vaoDem(p, now, rng, tieng) {
  const g = p.g, c = g.luat; g.dem++;
  Object.assign(g, { baoTruoc: g.bao, bao: null, nan: [], cuuDem: null, docDem: null, soiChon: {}, lan: 0, bi: null, phieu: null, xu: null, lai: null, cam: null, truoc: false, k: 0 });
  // Vai đã chết vẫn được gọi như thường để không lộ, trừ khi luật bàn này lộ vai lúc chết.
  // Đêm đầu yên bình thì chưa cần gọi Bảo Vệ và Phù Thủy.
  g.buoc = ['mo', ...THU_TU.filter(v => DEM_DAU.includes(v) ? g.dem === 1 && g.vai.includes(v === 'capdoi' ? 'cupid' : v) : v === 'soi' || (g.vai.includes(v) && !(yenDau(g) && YEN_NGHI.includes(v)) && (!c.loVai || thuc(g, v).length)))];
  ghi(g, { t: 'dem', dem: g.dem }); vaoBuoc(p, now, rng, tieng);
}
const yenDau = g => g.dem === 1 && !g.luat.demDau;
const om = g => g.benh === g.dem; // đêm trước Sói ăn Kẻ Bệnh
const thuc = (g, v) => v === 'capdoi' ? (g.cap || []).filter(i => g.song[i]) : v === 'mo' ? [] : v === 'soi' ? bay(g) : v === 'tientri' ? nhinSoi(g) : giu(g, v);
function vaoBuoc(p, now, rng, tieng) {
  const g = p.g, v = g.buoc[g.k]; g.doan = 'goi'; g.viec = {}; g.som = null; pha(p, 'ndem', now, GIO['nd_' + v]); noi(p, tieng || (v === 'soi' && yenDau(g) ? 'nd-soi-dau' : ['hoikin', 'theosoi'].includes(v) ? v : 'nd-' + v), now);
  if (v === 'mo') return;
  for (const i of thuc(g, v)) {
    const x = g.viec[i] = { vai: v, can: v, tin: [] };
    if (v === 'capdoi') { x.can = null; const y = g.cap.find(j => j !== i); x.tin.push({ t: 'cap', a: y, ...(g.luat.bietVai ? { vai: g.vai[y] } : {}) }); }
    if (v === 'hoikin' || v === 'theosoi') { x.can = null; const ds = v === 'theosoi' ? bay(g) : giu(g, v).filter(j => j !== i), t = v === 'theosoi' ? 'bay' : 'hoi'; x.tin.push({ t, ds }); ghi(g, { t, i, ds, rieng: [i] }); }
    if (v === 'soi' && !canDuoc(g)) { x.can = null; if (om(g)) x.tin.push({ t: 'om' }); }
    if (g.dung[v] || (v === 'phuthuy' && !g.cuu && !g.doc)) x.can = null;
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
const canDuoc = g => !yenDau(g) && !(om(g) && g.luat.loVai);
const dongY = p => { const g = p.g, s = bay(g).filter(i => !p.nguoi[i].mat || p.nguoi[i].may), c = s.map(i => g.soiChon[i]); return c.length > 0 && c.every(j => j !== undefined && j === c[0]); };
// Những người mà i được chọn lúc này.
export function duoc(p, i) {
  const g = p.g, c = g.viec[i]?.can, s = song(g);
  if (p.pha === 'nthosan') return g.ban === i ? s : [];
  switch (c) {
    case 'cupid': return s; case 'giangho': case 'thayte': case 'badong': case 'phapsusoi': return s.filter(j => j !== i); case 'thamtu': return s; case 'phapsucam': return s.filter(j => !g.camCu.includes(j)); case 'giaochu': return s.filter(j => !g.giao.includes(j)); case 'soi': return s.filter(j => !laSoi(g, j) && !g.nan.includes(j)); case 'tientri': return s.filter(j => j !== i);
    case 'baove': return s.filter(j => j !== g.baoTruoc && (j !== i || g.luat.tuBaoVe)); case 'phuthuy': return g.doc ? s : [];
  }
  return [];
}
// Phù Thủy thấy nạn nhân chỉ khi còn bình cứu.
const cuuDuoc = (g, i) => g.nan.filter(j => j !== i || g.luat.tuCuu !== false);
const nanCua = (p, i) => { const g = p.g; return g.viec[i]?.vai === 'phuthuy' && g.cuu && g.cuuDem === null ? g.nan : []; };
function lam(p, i, m, now, rng) {
  const g = p.g, x = g.viec[i]; if (p.pha !== 'ndem' || g.doan !== 'goi' || !x?.can) return false;
  const ds = duoc(p, i), v = x.can, ok = j => Number.isInteger(j) && ds.includes(j);
  if (v === 'cupid') { if (!ok(m.a) || !ok(m.b) || m.a === m.b) return false; g.cap = [m.a, m.b]; x.can = null; ghi(g, { t: 'cap', i, a: m.a, b: m.b, rieng: [i] }); for (const k of g.cap) ghi(g, { t: 'yeu', i: k, a: g.cap.find(j => j !== k), rieng: [k] }); }
  else if (v === 'baove') { if (m.boQua) { ghi(g, { t: 'nghi', i, rieng: [i] }); } else { if (!ok(m.a)) return false; g.bao = m.a; ghi(g, { t: 'bao', i, a: m.a, rieng: [i] }); } x.can = null; }
  else if (v === 'tientri') { if (!ok(m.a)) return false; x.can = null; const ra = g.luat.soiVai ? { ra: laSoi(g, m.a) ? 'soi' : 'dan', vai: vaiThat(g, m.a) } : { ra: soiRa(g, m.a) }; x.tin.push({ t: 'soi', a: m.a, ...ra }); ghi(g, { t: 'soi', i, a: m.a, ...ra, rieng: [i] }); }
  else if (v === 'soi') { if (!ok(m.a)) return false; g.soiChon[i] = m.a; for (const k of bay(g)) if (p.nguoi[k].may) g.soiChon[k] = m.a; }
  else if (v === 'phuthuy') {
    if (m.cuu !== undefined) { const j = m.cuu === true ? g.nan[0] : m.cuu; if (!g.cuu || g.cuuDem !== null || !cuuDuoc(g, i).includes(j)) return false; g.cuuDem = j; ghi(g, { t: 'cuu', i, a: j, rieng: [i] }); if (!g.doc) x.can = null; }
    else if (m.boQua) x.can = null;
    else { if (!ok(m.a)) return false; g.docDem = m.a; ghi(g, { t: 'doc', i, a: m.a, rieng: [i] }); x.can = null; }
  } else {
    const xong = t => { x.can = null; if (t) { x.tin.push(t); ghi(g, { ...t, i, rieng: [i] }); } };
    if (m.boQua) { if (!['thayte', 'thamtu', 'phapsucam', 'gayroi'].includes(v)) return false; xong(); }
    else if (v === 'gayroi') { if (m.roi !== true) return false; g.dung[v] = true; g.roi = g.dem; xong({ t: 'gayroi' }); }
    else if (!ok(m.a)) return false;
    else if (v === 'giangho') { if (!ok(m.b) || m.a === m.b) return false; g.thu = [m.a, m.b]; xong({ t: 'thu', a: m.a, b: m.b }); }
    else if (v === 'thayte') { g.dung[v] = true; g.phuoc = m.a; xong({ t: 'phuoc', a: m.a }); }
    else if (v === 'thamtu') { g.dung[v] = true; const ds = canh(g, m.a); xong({ t: 'tham', ds, ra: ds.some(j => laSoi(g, j)) ? 'soi' : 'dan' }); }
    else if (v === 'badong') xong({ t: 'dong', a: m.a, ra: ['soi', 'dan'].includes(vaiThat(g, m.a)) ? 'khong' : 'co' });
    else if (v === 'phapsusoi') xong({ t: 'tim', a: m.a, ra: nhinSoi(g).includes(m.a) ? 'co' : 'khong' });
    else if (v === 'phapsucam') { g.cam = m.a; g.camCu.push(m.a); xong({ t: 'lamcam', a: m.a }); }
    else if (v === 'giaochu') { g.giao.push(m.a); xong({ t: 'theo', a: m.a }); }
    else return false;
  }
  xetSom(p, now, rng); return true;
}
// Người j và hai người còn sống ngồi hai bên.
const canh = (g, j) => { const n = g.vai.length, ke = d => { let k = j; do k = (k + d + n) % n; while (!g.song[k]); return k; }; return [...new Set([ke(-1), j, ke(1)])]; };
// Bầy Sói chốt một người. Đêm Sói Con vừa chết thì chọn thêm người thứ hai, trả về true để còn chọn tiếp.
function chotCan(p, now, rng) {
  const g = p.g, s = bay(g), dem = {}; if (!s.length || !canDuoc(g)) return false; for (const i of s) if (g.soiChon[i] !== undefined) dem[g.soiChon[i]] = (dem[g.soiChon[i]] || 0) + 1;
  const m = Math.max(0, ...Object.values(dem)), top = Object.keys(dem).filter(j => dem[j] === m).map(Number), kh = song(g).filter(j => !laSoi(g, j) && !g.nan.includes(j)), a = lay(top.length ? top : kh, rng);
  if (a === undefined) return false; const khacY = g.luat.soiNhieu === false && Object.keys(dem).length > 1; ghi(g, khacY ? { t: 'khongcan', rieng: bayHet(g) } : { t: 'can', a, rieng: bayHet(g) }); if (om(g)) { ghi(g, { t: 'om', rieng: [] }); return false; } // bàn không lộ vai: Sói vẫn chọn nhưng không ai chết
  if (!khacY) g.nan.push(a); if (g.hai !== g.dem || g.lan || kh.length < 2) return false;
  g.lan = 1; g.soiChon = {}; g.som = null; pha(p, 'ndem', now, GIO.nd_soi); for (const i of s) if (p.nguoi[i].may) mayDem(p, i, rng); xetSom(p, now, rng); return true;
}
function chotBuoc(p, now, rng) {
  const g = p.g, v = g.buoc[g.k];
  if (v === 'cupid' || v === 'giangho') for (const i of giu(g, v)) if (g.viec[i]?.can) { const [a, b] = xao(duoc(p, i), rng); lam(p, i, { a, b }, now, rng); }
  if (v === 'phuthuy') { if (g.cuuDem !== null) g.cuu = false; if (g.docDem !== null) g.doc = false; }
}

// ---------- Chết ----------
// Giết một loạt người. Người yêu chết theo. Trả về danh sách vừa chết.
function giet(g, ds) {
  const ra = [];
  const mot = (i, vi) => { if (i === null || !g.song[i]) return; g.song[i] = false; ra.push(i); ghi(g, { t: 'chet', i, vi, ...(g.luat.loVai ? { vai: g.vai[i] } : {}) });
    if (g.vai[i] === 'soicon') g.hai = g.dem + 1; const t = giu(g, 'tapsu')[0]; if (g.vai[i] === 'tientri' && t !== undefined) ghi(g, { t: 'lentri', i: t, rieng: [t] });
    if (g.vai[i] === 'chandoi' && (vi === 'treo' || g.luat.chan === 'chet')) { g.chan = i; ghi(g, { t: 'chandoi', i, ...(g.luat.loVai ? {} : { rieng: [i] }) }); }
    if (g.cap?.includes(i)) mot(g.cap.find(j => j !== i), 'yeu'); };
  for (const [i, vi] of ds) mot(i, vi); return ra;
}
function xetThang(g) {
  const s = song(g), soi = bay(g).length; if (g.giao && s.length && s.every(i => g.giao.includes(i))) return 'giao'; // cả làng còn lại đều theo Giáo Chủ
  if (!s.length) return 'khong'; if (s.length === 2 && lech(g) && g.cap.every(i => g.song[i])) return 'doi';
  if (!soi) return 'dan'; if (soi >= s.length - soi && !(lech(g) && g.cap.every(i => g.song[i]))) return 'soi'; return null; // cặp đôi khác phe còn sống thì chưa ai thắng được
}
// Sau khi có người chết: Thợ Săn bắn, xét thắng thua, rồi sang pha kế.
function sauChet(p, chet, sau, now, rng) {
  const g = p.g, ts = chet.find(i => g.vai[i] === 'thosan'); g.sau = sau;
  if (ts !== undefined && song(g).length) { g.ban = ts; pha(p, 'nthosan', now, GIO.ndBan); noi(p, 'nd-thosan', now); g.som = p.nguoi[ts].may ? now + GIO.may * 2.4 : p.nguoi[ts].mat ? now + GIO.may * 2.4 : null; return; }
  g.ban = null; g.som = null; const t = g.thang = xetThang(g);
  if (t) {
    const thang = g.vai.map((_, i) => i).filter(i => t === 'doi' ? g.cap.includes(i) : t === 'giao' ? g.vai[i] === 'giaochu' : !(lech(g) && g.cap.includes(i)) && pheCua(g, i) === t && (g.vai[i] !== 'soidon' || donDoc(g, i))), them = i => { if (!thang.includes(i)) thang.push(i); return i; };
    if (g.chan !== null) them(g.chan); const gh = giu(g, 'giangho')[0], thu = gh !== undefined && g.thu?.every(j => !g.song[j]) ? them(gh) : null;
    p.kq = { ketQua: t === 'khong' && g.chan !== null ? 'Kẻ Chán Đời thắng' : { dan: 'Dân thắng', soi: 'Sói thắng', doi: 'Cặp đôi thắng', giao: 'Giáo Chủ thắng', khong: 'Không ai thắng' }[t], thang, chan: g.chan, thu }; thang.forEach(i => p.nguoi[i].diem++); ghi(g, { t: 'ket', phe: t });
    Object.assign(p, { pha: 'ket', tu: now, han: null }); return;
  }
  if (sau === 'dem' && g.roi === g.dem) { g.roi = 0; Object.assign(g, { bi: null, xu: null, lai: null, truoc: g.treo || chet.length > 0 }); return vaoPhieu(p, now, rng, 'nd-phieu2'); } // Kẻ Gây Rối: treo thêm một lượt
  if (sau === 'ngay') vaoBan(p, now, rng); else vaoDem(p, now, rng, g.hoangTu ? 'nd-dem-hoangtu' : chet.length || g.treo || g.truoc ? 'nd-dem-treo' : 'nd-dem-khong');
}
// Sói Đơn Độc chỉ thắng khi là Sói cuối cùng còn sống.
const donDoc = (g, i) => { const s = bay(g); return s.length === 1 && s[0] === i; };
function sangRa(p, now, rng) {
  const g = p.g, ds = [], phuoc = j => g.phuoc === j && (g.phuoc = null, true); // phước lành đỡ một lần rồi hết g.treo = g.hoangTu = false;
  for (const j of g.nan) if (j !== g.bao && j !== g.cuuDem && !phuoc(j)) {
    if (g.vai[j] === 'bansoi') { g.thanh[j] = g.dem + 1; ghi(g, { t: 'thanhsoi', i: j, rieng: bayHet(g) }); } // bị cắn mà không chết, từ đêm sau thức cùng bầy
    else if (g.vai[j] === 'gali' && !g.li[j]) { g.li[j] = g.dem + 1; ghi(g, { t: 'li', i: j, rieng: [] }); } // gượng thêm một ngày, không ai được báo
    else { if (g.vai[j] === 'kebenh') g.benh = g.dem + 1; ds.push([j, 'dem']); }
  }
  for (const [j, d] of Object.entries(g.li)) if (d === g.dem) ds.push([+j, 'dem']);
  if (g.docDem !== null && g.docDem !== g.bao && !phuoc(g.docDem)) ds.push([g.docDem, 'dem']); // Bảo Vệ chặn được cả bình độc
  ghi(g, { t: 'sang', dem: g.dem }); const chet = giet(g, ds); if (!chet.length) ghi(g, { t: 'yen' }); if (g.cam !== null && g.song[g.cam]) ghi(g, { t: 'cam', i: g.cam }); if (g.roi === g.dem) ghi(g, { t: 'roi' });
  g.tiengSang = chet.length ? 'nd-sang-chet' : 'nd-sang-yen'; sauChet(p, chet, 'ngay', now, rng);
}
function banChet(p, j, now, rng) { const g = p.g, i = g.ban; ghi(g, { t: 'ban', i, a: j }); g.ban = null; const chet = j === null ? [] : giet(g, [[j, 'ban']]); sauChet(p, chet.filter(k => k !== i), g.sau, now, rng); }

// ---------- Ban ngày ----------
export const phut = p => p.cau.nd.phut || (song(p.g).length <= 6 ? 3 : song(p.g).length <= 10 ? 4 : 5);
function vaoBan(p, now, rng) {
  const g = p.g; pha(p, 'nban', now, phut(p) * 60000); noi(p, g.tiengSang, now); p.san = p.nguoi.map((x, i) => x.may || !g.song[i]);
  p.lich = []; // người máy lên tiếng
  for (const i of song(g)) if (p.nguoi[i].may && i !== g.cam) {
    const v = g.vai[i], biet = g.nk.filter(x => x.t === 'soi' && x.i === i && !x.noi && g.song[x.a]), x = biet.find(y => y.ra === 'soi') || (g.dem > 1 && biet[0]);
    if (['tientri', 'tapsu'].includes(v) && x) { x.noi = true; p.lich.push({ luc: now + 9000 + rng() * 20000, i, a: x.a, ra: x.ra }); }
    else if (rng() < (pheCua(g, i) === 'soi' ? .22 : v === 'chandoi' ? .35 : 0)) { const kh = song(g).filter(j => j !== i && !quen(g, i, j)); if (kh.length) p.lich.push({ luc: now + 12000 + rng() * 25000, i, a: lay(kh, rng), ra: 'soi' }); } // Kẻ Chán Đời nói bừa để bị treo
  }
  p.lich.sort((a, b) => a.luc - b.luc);
  if (song(g).every(i => p.nguoi[i].may)) p.han = Math.min(p.han, Math.max(now + GIO.ndMay, ...p.lich.map(l => l.luc + GIO.ndMay / 4))); // chỉ còn người máy: đừng bắt người chết ngồi chờ
}
const mayNoi = (p, l) => { ghi(p.g, { t: 'noi', i: l.i, a: l.a, ra: l.ra }); };
// Mức muốn treo j của người máy i. p.nghi là cảm tính riêng, từ 0 đến 1.
// Đồng bọn mà i biết chắc: bầy Sói với nhau, Kẻ Theo Sói với Sói, hai người Hội Kín.
const quen = (g, i, j) => (laSoi(g, i) && laSoi(g, j)) || g.nk.some(x => (x.t === 'bay' || x.t === 'hoi') && x.i === i && x.ds.includes(j));
const nghiNgo = (p, i, j) => (kha(p.g, i)[j] - p.g.vai.filter(v => LA_SOI.includes(v)).length / p.g.vai.length) * 6 + p.nghi[i][j] * .5;
const ghet = (p, i, j) => p.g.cap?.includes(i) && p.g.cap.includes(j) ? -9 : quen(p.g, i, j) ? (p.g.vai[i] === 'hoikin' ? -5 : nghiNgo(p, i, j) - (p.g.vai[i] === 'soidon' ? 0 : .5)) /* Sói bênh nhau lộ liễu là bị đọc ra ngay, nên chỉ hơi nương tay */ : nghiNgo(p, i, j);
// Ai được chỉ khi bỏ phiếu: người còn sống khác mình, không phải người yêu (luật gốc); lần bỏ phiếu lại thì chỉ những người vừa hòa.
export const chiDuoc = (g, i) => !g.luat.bienHo && ep(g, i) === false ? [] : song(g).filter(j => j !== i && !g.hien.includes(j) && !(g.cap?.includes(i) && g.cap.includes(j)) && (!g.lai || g.lai.includes(j)));
// Kẻ Khờ luôn đòi treo, Người Nhân Từ luôn tha. null: tự chọn.
export const ep = (g, i) => ({ gakho: true, chuhoa: false })[g.vai[i]] ?? null;
export const tre321 = p => p.tieng?.f === 'nd-phieu2' ? GIO.ndTre : 0, dem321 = p => GIO.nd321 + tre321(p); // câu của Kẻ Gây Rối dài hơn, đếm chậm lại cho khớp
function vaoPhieu(p, now, rng, tieng = 'phieu') {
  const g = p.g; p.lich = []; pha(p, 'nphieu', now, GIO.nd321 + GIO.ndPhieu + (tieng === 'nd-phieu2' ? GIO.ndTre : 0)); noi(p, tieng, now); g.phieu = g.vai.map(() => null);
  for (const i of song(g)) if (p.nguoi[i].may) { const kh = chiDuoc(g, i).map(j => [ghet(p, i, j) + rng() * .8, j]).sort((a, b) => b[0] - a[0])[0]; g.phieu[i] = kh && !g.luat.bienHo && ep(g, i) !== null ? (ep(g, i) ? kh[1] : -1) : kh?.[0] > .6 ? kh[1] : -1; }
  duPhieu(p, now);
}
// Ai cần chọn đã chọn hết thì chốt, nhưng không sớm hơn lúc đọc xong câu gọi.
function duPhieu(p, now) {
  const g = p.g, xu = p.pha === 'nxu', a = xu ? g.xu : g.phieu;
  g.som = song(g).every(k => (xu && k === g.bi) || a[k] !== null || p.nguoi[k].mat) ? Math.max(now, p.tu + (xu ? GIO.ndXuIt : dem321(p))) : null;
}
function hetPhieu(p, now, rng) {
  const g = p.g, nhat = w => { const dem = {}; g.phieu.forEach((j, i) => { if (j !== null && j >= 0) dem[j] = (dem[j] || 0) + w(i); }); const m = Math.max(0, ...Object.values(dem)); return Object.keys(dem).filter(j => dem[j] === m).map(Number); };
  g.som = null; const top = nhat(i => nang(g, i)); ghi(g, { t: 'phieu', phieu: g.phieu, ...(top.join() !== nhat(() => 1).join() ? { tl: true } : {}) }); // tl: phiếu Trưởng Làng làm đổi kết quả
  if (top.length > 1 && g.luat.hoa === 'lai' && !g.lai) { g.lai = top; ghi(g, { t: 'lai', ds: top }); return vaoPhieu(p, now, rng); }
  if (top.length > 1 && g.luat.hoa === 'chet') { ghi(g, { t: 'cungchet' }); return treo(p, now, rng, top); }
  if (top.length !== 1) { ghi(g, { t: 'khongtreo', vi: top.length ? 'hoa' : 'khong' }); g.treo = g.hoangTu = false; return sauChet(p, [], 'dem', now, rng); }
  g.bi = top[0]; if (!g.luat.bienHo) return treo(p, now, rng);
  pha(p, 'nbien', now, GIO.ndBien); noi(p, 'nd-bienho', now); g.som = p.nguoi[g.bi].may || p.nguoi[g.bi].mat ? now + GIO.may * 2.6 : null;
}
function vaoXu(p, now, rng) {
  const g = p.g; g.som = null; pha(p, 'nxu', now, GIO.ndXu); noi(p, 'nd-xu', now); g.xu = g.vai.map(() => null);
  for (const i of song(g)) if (i !== g.bi && p.nguoi[i].may) g.xu[i] = ep(g, i) ?? ghet(p, i, g.bi) + rng() * .7 > .75;
  duPhieu(p, now);
}
function hetXu(p, now, rng) {
  const g = p.g; g.som = null; for (const i of song(g)) if (i !== g.bi && g.xu[i] === null) g.xu[i] = ep(g, i); const dem = (y, w) => g.xu.reduce((s, x, i) => s + (x === y ? w(i) : 0), 0), mot = () => 1, t = dem(true, mot), h = dem(false, mot), ok = dem(true, i => nang(g, i)) > dem(false, i => nang(g, i)); ghi(g, { t: 'xu', a: g.bi, xu: g.xu, treo: t, tha: h, ...(ok !== t > h ? { tl: true } : {}) });
  if (ok) return treo(p, now, rng); g.treo = g.hoangTu = false; ghi(g, { t: 'khongtreo', vi: 'tha' }); sauChet(p, [], 'dem', now, rng);
}
function treo(p, now, rng, ai = [p.g.bi]) { // Hoàng Tử lộ mặt thì được tha, và từ đó không ai chỉ được nữa
  const g = p.g, ht = ai.filter(i => g.vai[i] === 'hoangtu'); g.hoangTu = ht.length > 0; for (const i of ht) { g.hien.push(i); ghi(g, { t: 'hoangtu', i }); }
  g.treo = ai.length > ht.length; if (g.treo) g.hoangTu = false; sauChet(p, giet(g, ai.filter(i => !ht.includes(i)).map(i => [i, 'treo'])), 'dem', now, rng);
}

// ---------- Người máy ban đêm ----------
// Người đã nói mình soi ra ai. Bầy Sói biết lời nào đúng (that), người khác thì không.
const ngoiSao = (g, j, that) => g.nk.some(x => x.t === 'noi' && x.i === j && (!that || (x.ra === 'soi') === laSoi(g, x.a)));
function mayDem(p, i, rng) {
  const g = p.g, x = g.viec[i], ds = duoc(p, i); if (!x?.can) return; const n = j => ghet(p, i, j) + rng();
  const nhat = a => a.map(j => [n(j), j]).sort((a, b) => b[0] - a[0])[0]?.[1];
  switch (x.can) {
    case 'cupid': { const [a, b] = xao(ds, rng); lam(p, i, { a, b }, p.tu, rng); break; }
    case 'baove': { const kh = ds.filter(j => j !== i && ngoiSao(g, j)); lam(p, i, { a: lay(kh.length && rng() < .5 ? kh : ds, rng) }, p.tu, rng); break; }
    case 'tientri': lam(p, i, { a: nhat(ds.filter(j => !g.nk.some(x => x.t === 'soi' && x.i === i && x.a === j))) ?? lay(ds, rng) }, p.tu, rng); break;
    case 'soi': { const nguoi = bay(g).find(k => !p.nguoi[k].may && g.soiChon[k] !== undefined), kia = bay(g).find(k => g.soiChon[k] !== undefined); const kh = ds.filter(j => !g.cap?.includes(i) || !g.cap.includes(j)), dung = kh.filter(j => ngoiSao(g, j, true)); g.soiChon[i] = g.soiChon[nguoi ?? kia] ?? lay(dung.length && rng() < .75 ? dung : kh, rng) ?? ds[0]; break; } // ai soi trúng thì dễ bị cắn trước
    case 'giangho': { const [a, b] = xao(ds, rng); lam(p, i, { a, b }, p.tu, rng); break; }
    case 'badong': case 'phapsusoi': case 'giaochu': { const moi = ds.filter(j => !g.nk.some(y => y.i === i && y.a === j)); lam(p, i, { a: lay(moi.length ? moi : ds, rng) }, p.tu, rng); break; }
    case 'thayte': { const kh = ds.filter(j => ngoiSao(g, j)); lam(p, i, kh.length ? { a: lay(kh, rng) } : g.dem > 1 && rng() < .5 ? { a: lay(ds, rng) } : { boQua: true }, p.tu, rng); break; }
    case 'thamtu': lam(p, i, g.dem > 1 || rng() < .3 ? { a: nhat(ds.filter(j => j !== i)) } : { boQua: true }, p.tu, rng); break;
    case 'phapsucam': { const kh = ds.filter(j => j !== i); lam(p, i, kh.length && rng() < .6 ? { a: nhat(kh) } : { boQua: true }, p.tu, rng); break; }
    case 'gayroi': lam(p, i, g.dem > 1 && rng() < .4 ? { roi: true } : { boQua: true }, p.tu, rng); break;
    case 'phuthuy': { const nan = cuuDuoc(g, i); if (g.cuu && nan.length && (nan.includes(i) || rng() < .5)) lam(p, i, { cuu: nan.includes(i) ? i : nan[0] }, p.tu, rng); } if (x.can) { const j = nhat(ds.filter(j => j !== i)); lam(p, i, g.doc && j !== undefined && nghiNgo(p, i, j) > 2.8 ? { a: j } : { boQua: true }, p.tu, rng); }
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
// Ván đang chơi dở từ bản trước thì thêm những ô còn thiếu.
const bu = g => { if (!g.dung) Object.assign(g, MOI()); if (!g.hien) Object.assign(g, { thanh: {}, li: {}, hai: 0, benh: 0, hien: [], chan: null, lan: 0, cuuDem: g.cuuDem ? g.nan : null, nan: g.nan == null ? [] : [g.nan] }); return g; };
export function toiGio(p, now, rng) {
  const g = bu(p.g);
  switch (p.pha) {
    case 'xem': return vaoNgay(p, now, rng);
    case 'ndem': {
      const v = g.buoc[g.k]; if (g.doan === 'goi' && v === 'soi' && chotCan(p, now, rng)) return;
      if (g.doan === 'goi' && v !== 'mo') { chotBuoc(p, now, rng); g.doan = 'dong'; g.viec = {}; g.som = null; pha(p, 'ndem', now, GIO.dong); noi(p, ['soi', 'tientri', 'hoikin', 'theosoi'].includes(v) ? v + '-dong' : `nd-${v}-dong`, now); return; }
      if (++g.k < g.buoc.length) return vaoBuoc(p, now, rng); return sangRa(p, now, rng);
    }
    case 'nthosan': { const i = g.ban; return banChet(p, p.nguoi[i].may ? song(g).map(j => [ghet(p, i, j) + rng(), j]).sort((a, b) => b[0] - a[0])[0][1] : null, now, rng); }
    case 'nban': if (p.lich.length && p.lich[0].luc <= now) return mayNoi(p, p.lich.shift()); return vaoPhieu(p, now, rng);
    case 'nphieu': return hetPhieu(p, now, rng); case 'nbien': return vaoXu(p, now, rng); case 'nxu': return hetXu(p, now, rng);
  }
}

// ---------- Tin từ người chơi ----------
export function nhan(p, i, m, now, rng) {
  const g = bu(p.g), chu = p.nguoi[i].id === p.chu, s = g.song[i];
  switch (m.t) {
    case 'lam': // Sói thấy lựa chọn của nhau, các vai khác chỉ báo lại cho chính họ
      if (p.pha === 'nthosan') { if (g.ban !== i) return null; if (m.boQua) { banChet(p, null, now, rng); return 'all'; } if (!duoc(p, i).includes(m.a)) return null; banChet(p, m.a, now, rng); return 'all'; }
      { const soi = g.viec[i]?.can === 'soi'; return s && lam(p, i, m, now, rng) ? soi ? 'all' : 'toi' : null; }
    case 'san': if (p.pha === 'nbien' && g.bi === i) { vaoXu(p, now, rng); return 'all'; } if (p.pha !== 'nban' || !s) return null; p.san[i] = !p.san[i]; if (duSan(p)) vaoPhieu(p, now, rng); return 'all';
    case 'the': if (p.pha !== 'nban' || !s || (m.vai !== null && !g.vai.includes(m.vai))) return null; p.the[i] = m.vai; return 'all';
    case 'them': if (!chu || p.pha !== 'nban') return null; p.han += 60000; return 'all';
    case 'bophieu': if (!chu || p.pha !== 'nban') return null; vaoPhieu(p, now, rng); return 'all';
    case 'phieu': if (p.pha !== 'nphieu' || !s || !Number.isInteger(m.j) || (m.j === -1 ? !g.luat.bienHo && ep(g, i) === true : !chiDuoc(g, i).includes(m.j))) return null; g.phieu[i] = m.j; duPhieu(p, now); if (g.som === now) hetPhieu(p, now, rng); return 'all';
    case 'xu': if (p.pha !== 'nxu' || !s || i === g.bi || typeof m.treo !== 'boolean' || (ep(g, i) !== null && ep(g, i) !== m.treo)) return null; g.xu[i] = m.treo; duPhieu(p, now); if (g.som === now) hetXu(p, now, rng); return 'all';
  }
  return null;
}
export const TIN = ['lam', 'san', 'the', 'them', 'bophieu', 'phieu', 'xu'];

// ---------- Chat: người chết và Sói ban đêm có kênh riêng ----------
export const daChet = (p, i) => !!p.g && !p.g.song[i] && !(p.pha === 'nthosan' && p.g.ban === i); // Thợ Săn chưa bắn xong thì chưa được xem gì thêm
export function kenh(p, i) { // null: không được nói lúc này
  if (p.pha === 'ket') return {}; if (daChet(p, i)) return { ma: true };
  if (['nban', 'nbien'].includes(p.pha)) return i === p.g.cam ? null : {}; return p.pha === 'ndem' && p.g.doan === 'goi' && p.g.viec[i]?.vai === 'soi' ? { soi: p.g.dem } : null;
}
const thayHet = (p, i) => p.pha === 'ket' || (daChet(p, i) && p.g.luat.maThay !== false);
export const doc = (p, i, x) => thayHet(p, i) || (x.ma && daChet(p, i)) || (!x.ma && (!x.soi || (laSoi(p.g, i) && p.pha === 'ndem' && +x.soi >= (p.g.thanh?.[i] ?? 0)))); // lời bầy Sói chỉ hiện ban đêm, ban ngày người ngồi cạnh liếc thấy là lộ

// ---------- Những gì người i được thấy ----------
// Người chết được xem hết, như ngoài đời ngồi mở mắt coi cả làng chơi. Bàn tắt được.
export function xem(p, i) {
  const g = p.g, het = thayHet(p, i), nk = g.nk.filter(x => het || !x.rieng || x.rieng.includes(i)).map(({ noi: _, ...x }) => x), v = g.viec[i], dong = laSoi(g, i) ? bayHet(g).filter(j => j !== i) : [];
  const r = {
    dem: g.dem, vai: g.vai[i], song: g.song, luat: g.luat, bo: { ...demVai(g) }, dong, dongVai: Object.fromEntries(dong.map(j => [j, vaiThat(g, j) === 'soidon' ? 'soi' : vaiThat(g, j)])) /* bầy không biết ai là Sói Đơn Độc */, thanhSoi: g.thanh?.[i] !== undefined, yeu: g.cap?.includes(i) ? g.cap.find(j => j !== i) : null, yeuVai: g.luat.bietVai && g.cap?.includes(i) ? g.vai[g.cap.find(j => j !== i)] : null,
    lo: g.vai.map((x, j) => het || (g.luat.loVai && !g.song[j]) || g.hien?.includes(j) ? x : null), ...(het ? { bay: bayHet(g) } : {}), nkN: nk.length, nk: het ? nk.slice(-90) : nk.slice(-50), bi: g.bi, ban: p.pha === 'nthosan' ? g.ban : null
  };
  if (['nban', 'nphieu', 'nbien', 'nxu', 'nthosan'].includes(p.pha)) r.cam = g.cam; if (['nphieu', 'nxu'].includes(p.pha) && g.song[i]) r.ep = ep(g, i);
  if (g.vai[i] === 'phuthuy') r.thuoc = { cuu: g.cuu && g.cuuDem === null, doc: g.doc && g.docDem === null };
  if (p.pha === 'ndem') { r.buoc = { vai: g.buoc[g.k], doan: g.doan }; if (v) { r.viec = { ...v, duoc: duoc(p, i) }; if (v.vai === 'soi') { r.viec.chon = { ...g.soiChon }; if (g.hai === g.dem && canDuoc(g)) r.viec.lan = g.lan + 1; r.viec.daCan = g.nan; } if (v.vai === 'phuthuy') r.viec.nan = nanCua(p, i); } }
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

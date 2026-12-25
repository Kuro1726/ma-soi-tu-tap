// Mode Hành Quyết của một phòng: nối luật (hanhquyet.mjs) với lượt, giờ, người máy và những gì mỗi người được thấy.
// Các pha: xem (nhìn lá vai) → hnhan (cả bàn nhắm mắt, Sói nhận mặt nhau, chỉ một lần đầu ván) → ngay (đánh bài) → toi (lá Night) → ngay ... → ket.
import * as H from './hanhquyet.mjs';
import * as May from './nguoimay.mjs';
import { GIO } from './gio.mjs';
const { LA } = H;
export const TAP = 5; // số người của ván tập
export const LUOT = [10, 15, 20, 30, 60]; // giây cho một lượt

// Vai nâng cao và cách tính thắng, chủ phòng bật tắt.
export const caiDat = () => ({ thiensu: false, phanboi: false, ...H.LUAT });
// k là tên một công tắc, hoặc 'hoaVote:' kèm lựa chọn.
export const dat = (p, k) => {
  const c = p.cau.hq ||= caiDat(), h = H.HOAVOTE.find(x => k === 'hoaVote:' + x); if (h) { c.hoaVote = h; return true; }
  if (!Object.hasOwn(caiDat(), k) || typeof caiDat()[k] !== 'boolean') return false; c[k] = !c[k]; return true;
};
export const loi = p => p.nguoi.length < H.IT ? `Hành Quyết cần ít nhất ${H.IT} người` : p.nguoi.length > H.NHIEU ? `Hành Quyết tối đa ${H.NHIEU} người` : null;
export function batDau(p, now, rng) {
  if (loi(p)) return false; const n = p.nguoi.length, c = { ...caiDat(), ...p.cau.hq }, { thiensu, phanboi, ...luat } = c, vai = H.boVai(n, c); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [vai[i], vai[j]] = [vai[j], vai[i]]; }
  const hoc = p.tap ? p.nguoi.findIndex(x => !x.may) : -1; if (hoc >= 0) { const k = vai.indexOf('dan'); [vai[k], vai[hoc]] = [vai[hoc], vai[k]]; } // người học luôn là Dân
  Object.assign(p, { g: H.taoVan(n, rng, vai, luat), nghi: May.taoNghi(n, rng, H.soSoi(n, c)), buoc: null, doc: 0, mayLuc: null, tieng: null, pha: 'xem', tu: now, han: now + GIO.xem, san: p.nguoi.map(x => x.may), the: p.nguoi.map(() => null), chat: [], lich: [], kq: null, ban: null, dem: null, phieu: null, dung: false });
  if (hoc >= 0) { const g = p.g, k = g.bai.findIndex(l => LA[l] === 'vote'); g.luot = hoc; if (k >= 0 && !g.tay[hoc].some(l => LA[l] === 'vote')) [g.bai[k], g.tay[hoc][0]] = [g.tay[hoc][0], g.bai[k]]; } // đi trước và có sẵn một lá Vote
  return true;
}
const luot = p => p.tap && dangLam(p) !== null && !p.nguoi[dangLam(p)].may ? GIO.tapLuot : (p.cau.luot || 20) * 1000;
export const dangLam = p => p.g?.cho ? p.g.cho.ai : p.pha === 'ngay' ? p.g.luot : null;
const duSan = p => p.nguoi.every((x, i) => p.san[i] || !p.g.song[i] || x.may || x.mat);

// Gọi sau mỗi lần luật đổi trạng thái: đọc nhật ký mới, đặt pha, đặt giờ.
function dongBo(p, now, rng) {
  const g = p.g, cu = p.pha, moi = [];
  for (; p.doc < g.nk.length; p.doc++) { const x = g.nk[p.doc]; moi.push(x); May.hoc(g, p.nghi, x); if (x.t === 'soira' && p.nguoi[x.i].may) g.nk.push(May.noi(g, x, rng)); }
  const co = t => moi.some(x => x.t === t); let f = null; p.tu = now;
  if (g.thang) {
    const soi = g.thang === 'soi', thang = g.vai.map((_, i) => i).filter(i => H.laSoi(g, i) === soi);
    p.kq = { ketQua: soi ? 'Sói thắng' : 'Dân thắng', thang }; thang.forEach(i => p.nguoi[i].diem++);
    Object.assign(p, { pha: 'ket', han: null, mayLuc: null }); return;
  }
  p.pha = g.pha === 'dem' ? 'toi' : 'ngay'; const doi = cu !== p.pha || co('ngay');
  if (p.pha === 'toi' && !g.cho) { p.san = p.nguoi.map((x, i) => x.may || !g.song[i]); p.han = now + (p.tap ? GIO.tapToi : GIO.toi); f = `hq-${co('hu') ? 'hu' : 'toi'}-${co('chet') ? 'chet' : 'khong'}`; }
  else p.han = now + luot(p) + (doi ? cu === 'hnhan' ? GIO.hqDau : GIO.sang : 0);
  if (g.cho?.loai === 'quantoa') f = 'hq-quantoa'; if (g.cho?.loai === 'cobe') f = 'hq-cobe';
  const them = g.them && co('cuoptrang') ? GIO.hqThem : 0; if (them) { f = 'hq-cuoptrang'; p.han += them; } // chờ lời dẫn đọc xong
  if (p.pha === 'ngay' && doi) f = g.ngay === 1 ? p.buoc && p.buoc !== 'soi' ? 'hq-bd2' : 'hq-bd' : co('chet') ? 'hq-sang-chet' : 'hq-sang-yen';
  if (f) p.tieng = { k: (p.tieng?.k || 0) + 1, f, luc: now };
  const a = dangLam(p); p.mayLuc = a !== null && p.nguoi[a].may ? now + (p.tap && g.song[p.nguoi.findIndex(x => !x.may)] ? GIO.tapMay : GIO.may) * (.8 + rng() * .7) + (doi ? cu === 'hnhan' ? GIO.hqDau : GIO.sang : them) : null;
}
// Cả bàn nhắm mắt, Sói nhìn nhau. Giờ cố định, nên không ai đoán được gì từ độ dài.
// Có vai nâng cao thì gọi tiếp Kẻ Phản Bội rồi Thiên Sứ.
const cacBuoc = g => ['soi', ...(g.vai.includes('phanboi') && !g.luat.haiPhia ? ['phanboi'] : []), ...(g.vai.includes('thiensu') ? ['thiensu'] : [])];
export function vaoNgay(p, now) { p.tieng = null; vaoBuoc(p, 'soi', now); }
function vaoBuoc(p, b, now) {
  const ca = b === 'soi' && p.g.vai.includes('phanboi') && p.g.luat?.haiPhia;
  Object.assign(p, { pha: 'hnhan', buoc: b, tu: now, han: now + (b === 'thiensu' ? GIO.hqTS : GIO.hqNhan), mayLuc: null, tieng: { k: (p.tieng?.k || 0) + 1, f: ca ? 'hq-nhan2' : b === 'soi' ? 'hq-nhan' : 'hq-' + b, luc: now } });
}
// Thiên Sứ xem vai thật của một người, một lần đầu ván. Không chọn thì app chọn hộ.
const daXem = g => g.nk.some(x => x.t === 'tsxem');
function tsXem(p, a) { const g = p.g, i = g.vai.indexOf('thiensu'); if (daXem(g) || !Number.isInteger(a) || a < 0 || a >= g.n || a === i) return false; const x = { t: 'tsxem', i, a, vai: g.vai[a], rieng: [i] }; g.nk.push(x); return true; }
function hetBuoc(p, now, rng) {
  const g = p.g, ds = cacBuoc(g), b = p.buoc || 'soi'; if (b === 'thiensu' && !daXem(g)) { const i = g.vai.indexOf('thiensu'); tsXem(p, (i + 1 + Math.floor(rng() * (g.n - 1))) % g.n); }
  const k = ds[ds.indexOf(b) + 1]; if (k) return vaoBuoc(p, k, now); dongBo(p, now, rng);
}
const thuc = (p, i) => p.pha === 'hnhan' && (p.g.vai[i] === (p.buoc || 'soi') || (p.g.vai[i] === 'phanboi' && p.buoc === 'soi' && !!p.g.luat?.haiPhia));

// Mốc giờ kế tiếp của ván.
export function moc(p) {
  if (p.pha === 'xem' || p.pha === 'hnhan') return p.han;
  if (p.pha !== 'ngay' && p.pha !== 'toi') return Infinity;
  const a = dangLam(p); if (a === null) return duSan(p) ? Math.min(p.han, p.tu + GIO.toiIt) : p.han;
  return Math.min(p.han, p.mayLuc ?? Infinity, p.nguoi[a].mat ? Math.max(p.tu, p.nguoi[a].mat) + GIO.hqRot : Infinity);
}
export function toiGio(p, now, rng) {
  const g = p.g; if (p.pha === 'xem') return vaoNgay(p, now); if (p.pha === 'hnhan') return hetBuoc(p, now, rng);
  const a = dangLam(p);
  if (a === null) H.hetDem(g, rng);
  else if (p.nguoi[a].may) { if (g.cho) H.chon(g, a, May.chon(g, p.nghi, rng), rng); else { const x = May.danh(g, a, p.nghi, rng); H.danh(g, a, x.l, x.m, rng); } }
  else if (!p.tap && !p.nguoi[a].mat && H.matLuot(g)) { g.nk.push({ t: 'hetgio', i: a, mat: true }); H.boLuot(g, rng); } // rớt mạng thì vẫn đánh hộ
  else { g.nk.push({ t: 'hetgio', i: a }); H.tuDong(g, rng); }
  dongBo(p, now, rng);
}

// Chỉ nhận bốn số a, b, l, d, để tin lạ không lọt vào luật.
const sach = m => Object.fromEntries(['a', 'b', 'l', 'd'].filter(k => Number.isInteger(m?.[k])).map(k => [k, m[k]]));
export function nhan(p, i, m, now, rng) {
  const g = p.g; let ok = false;
  if (m.t === 'danh' && p.pha === 'ngay') ok = H.danh(g, i, m.l, sach(m.m), rng);
  else if (m.t === 'chon' && (p.pha === 'ngay' || p.pha === 'toi') && g.cho?.ai === i) { const x = sach(m.m); ok = H.chon(g, i, typeof g.cho.chon[0] === 'number' ? x.a : x, rng); }
  else if (m.t === 'chon' && p.pha === 'hnhan' && thuc(p, i) && p.buoc === 'thiensu') return tsXem(p, m.m?.a) ? 'toi' : null;
  else if (m.t === 'san' && p.pha === 'toi' && !g.cho && g.song[i]) { p.san[i] = true; return 'all'; }
  if (!ok) return null; g.im = 0; dongBo(p, now, rng); return 'all';
}

const bichat = (p, i) => p.pha === 'ngay' && p.g.song[i] && p.g.truoc[i].some(l => LA[l] === 'phapsucam');
export const daChet = (p, i) => p.pha !== 'ket' && !!p.g && !p.g.song[i];

export const TIN = ['danh', 'chon', 'san'];
export const kenh = (p, i) => p.pha === 'ket' ? {} : p.pha !== 'ngay' || bichat(p, i) ? null : daChet(p, i) ? { ma: true } : {};
export const doc = (p, i, x) => !x.ma || p.pha === 'ket' || daChet(p, i);

// ---------- Những gì người i được thấy ----------
const la = l => ({ l, la: LA[l] });
export function xem(p, i) {
  const g = p.g, ket = p.pha === 'ket', nhanRoi = p.pha !== 'xem' && !(g.vai[i] === 'phanboi' && p.pha === 'hnhan' && !thuc(p, i)), nk = g.nk.filter(x => !x.rieng || x.rieng.includes(i));
  const r = {
    ngay: g.ngay, vai: g.vai[i], soSoi: g.vai.filter(v => v === 'soi').length, co: ['thiensu', 'phanboi'].filter(v => g.vai.includes(v)), luat: g.luat || H.LUAT, dong: nhanRoi ? g.vai.map((_, j) => j).filter(j => H.biet(g, i, j)) : [], dongPB: nhanRoi && g.luat?.haiPhia && H.laSoi(g, i) ? g.vai.findIndex((v, j) => v === 'phanboi' && j !== i) : -1, tay: g.tay[i].map(la), luot: g.luot, them: !!g.them, conLa: g.bai.length, bo: g.bo.length, giay: luot(p) / 1000,
    ai: g.song.map((s, j) => ({ song: s, vote: H.soVote(g, j), tay: g.tay[j].length, truoc: g.truoc[j].map(la), cursed: g.cursed[j], trang: g.trang[j] })),
    dich: g.dich, cap: H.aiCap(g).length ? g.cap : null, yeu: g.yeu, cam: bichat(p, i), cho: g.cho ? { loai: g.cho.loai, ai: g.cho.ai, a: g.cho.a } : null, nkN: nk.length, nk: ket ? nk : nk.slice(-40)
  };
  if (p.pha === 'ngay' && !g.cho && g.luot === i) r.nuoc = Object.fromEntries(g.tay[i].map(l => [l, H.nuoc(g, i, LA[l])]));
  if (g.cho?.ai === i) r.hoi = g.cho.chon.map(x => typeof x === 'number' ? { a: x } : x);
  if (p.pha === 'toi' && !g.cho && g.song[i]) r.la = g.dem.vuot === i ? 'vuot' : 'an';
  if (p.pha === 'hnhan') Object.assign(r, { buoc: p.buoc || 'soi', thuc: thuc(p, i) });
  if (ket) r.vaiHet = g.vai;
  return r;
}

// Luật Hành Quyết: chỉ dữ liệu và hàm, không biết mạng hay giờ. Ván `g` luôn ghi được thành JSON.
// Người chơi là số thứ tự 0..n-1, ngồi vòng tròn; "bên trái" là số kế tiếp. Lá bài là số 0..56, LA[id] cho biết loại.

// Số lá: user đếm từ bộ thật ngày 25/12/2026. Đủ 57 lá. Xem THIET-KE.md.
export const SO_LA = {
  vote: 13, thitruong: 1, daobac: 1, nhansoi: 1, trucxuat: 1, cam: 5, baove: 1, hiepuoc: 3, tientri: 3, cupid: 1, soihu: 1, tieuphu: 1,
  cobe: 1, phuthuy: 3, anxa: 3, diembao: 3, phapsucam: 1, lamquyen: 3, thosan: 1, bachia: 3, soitrang: 1, tusi: 3, quantoa: 1, kepharoi: 1, cuoptrang: 1
};
export const LA = Object.entries(SO_LA).flatMap(([la, k]) => Array(k).fill(la));
export const HU = LA.indexOf('soihu');
export const TEN = {
  vote: 'Vote', thitruong: 'Thị Trưởng', daobac: 'Dao Bạc', nhansoi: 'Nhẫn Sói', trucxuat: 'Trục Xuất', cam: 'Cấm', baove: 'Bảo Vệ', hiepuoc: 'Hiệp Ước', tientri: 'Tiên Tri', cupid: 'Cupid', soihu: 'Sói Hú', tieuphu: 'Tiều Phu',
  cobe: 'Cô Bé Ti Hí', phuthuy: 'Phù Thủy', anxa: 'Ân Xá', diembao: 'Điềm Báo', phapsucam: 'Pháp Sư Câm', lamquyen: 'Lạm Quyền', thosan: 'Thợ Săn', bachia: 'Ba Chĩa', soitrang: 'Sói Trắng', tusi: 'Tu Sĩ', quantoa: 'Quan Tòa', kepharoi: 'Kẻ Phá Rối', cuoptrang: 'Cướp Trăng'
};
const DIEM = { vote: 1, daobac: 1, thitruong: 2, nhansoi: 2 };
export const IT = 5, NHIEU = 9, DU = 7, NGUYEN = 3; // đủ 7 vote thì chết, đủ 3 dấu Cursed thì chết
const SOI = { 5: 2, 6: 2, 7: 2, 8: 3, 9: 3 };
// Vai nâng cao, chỉ từ 7 người. Bộ gốc: có Kẻ Phản Bội thì 2 Sói; chỉ có Thiên Sứ thì thêm một Sói thay chỗ Kẻ Phản Bội.
export const NANG_CAO = 7;
const them = (n, c) => ({ ts: n >= NANG_CAO && !!c?.thiensu, pb: n >= NANG_CAO && !!c?.phanboi });
export const soSoi = (n, c) => { const { ts, pb } = them(n, c); return pb ? 2 : ts ? 3 : SOI[n]; };
export const boVai = (n, c) => { const { ts, pb } = them(n, c), v = [...Array(soSoi(n, c)).fill('soi'), ...(ts ? ['thiensu'] : []), ...(pb ? ['phanboi'] : [])]; return [...v, ...Array(n - v.length).fill('dan')]; };
// haiPhia: Sói cũng biết Kẻ Phản Bội (luật gốc). tsThua: Thiên Sứ chết ban ngày thì Dân thua (luật nhà). tinhTS, tinhPB: có đếm vào số Dân, số Sói khi xét thắng không.
// Luật nhà, chỗ luật gốc không nói. qtHoa: người giữ Quan Tòa cũng hòa vote vẫn được chọn. bcBu, lqBu: bị Ba Chĩa, bị Lạm Quyền thì rút bù. tpMinh: Tiều Phu dùng lên mình được.
// danhHo: hết giờ thì app đánh hộ (tắt: mất lượt). hoaVote: hòa mà không ai được chọn thì khong (không ai chết), chet (cùng chết), boc (bốc thăm một người).
export const LUAT = { haiPhia: false, tsThua: true, tinhTS: true, tinhPB: false, qtHoa: true, bcBu: false, lqBu: false, tpMinh: false, danhHo: true, hoaVote: 'khong' };
export const HOAVOTE = ['khong', 'chet', 'boc'];

const xao = (a, rng) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const day = n => Array.from({ length: n }, (_, i) => i);

// ---------- Hỏi trạng thái ----------
export const laSoi = (g, i) => g.vai[i] === 'soi' || g.vai[i] === 'phanboi';
// i có biết chắc j cùng phe Sói với mình không. Kẻ Phản Bội biết Sói, Sói chỉ biết ngược lại nếu bàn chọn vậy.
export const biet = (g, i, j) => i !== j && laSoi(g, i) && laSoi(g, j) && (g.vai[j] === 'soi' || !!g.luat?.haiPhia);
export const conSong = g => day(g.n).filter(i => g.song[i]);
export const ben = (g, i) => { do i = (i + 1) % g.n; while (!g.song[i]); return i; };
export const soVote = (g, i) => g.truoc[i].reduce((s, l) => s + (DIEM[LA[l]] || 0), 0);
const co = (g, i, la) => g.truoc[i].some(l => LA[l] === la);
const aiCo = (g, la) => conSong(g).find(i => co(g, i, la)) ?? null;

// ---------- Mở ván, mở ngày ----------
export function taoVan(n, rng, vai = null, luat = {}) {
  if (n < IT || n > NHIEU) throw new Error('Hành Quyết chơi từ 5 đến 9 người');
  const g = { n, vai: vai || xao(boVai(n), rng), luat: { ...LUAT, ...luat }, song: Array(n).fill(true), cursed: Array(n).fill(0), trang: Array(n).fill(0), loai: [], ngay: 0, chet: [], nk: [], thang: null };
  moNgay(g, Math.floor(rng() * n), rng); return g;
}
function moNgay(g, dau, rng) {
  const bai = xao(day(LA.length).filter(l => l !== HU && !g.loai.includes(l)), rng), cuoi = xao([...bai.splice(0, 9), HU], rng);
  g.bai = [...bai, ...cuoi]; g.bo = []; g.tay = day(g.n).map(() => []); g.truoc = day(g.n).map(() => []);
  g.yeu = []; g.dich = null; g.cap = null; g.dem = null; g.cho = null; g.them = false; g.ngay++; g.pha = 'ngay';
  for (let k = 0; k < 2; k++) for (const i of conSong(g)) g.tay[i].push(g.bai.shift());
  ghi(g, { t: 'ngay', ngay: g.ngay }); luotCua(g, g.song[dau] ? dau : ben(g, dau));
}
// Mỗi dòng nhật ký có `rieng` thì chỉ những người đó được thấy.
const ghi = (g, x) => { g.nk.push(x); };

function luotCua(g, i) {
  for (;;) {
    g.luot = i; g.truoc[i] = g.truoc[i].filter(l => LA[l] !== 'tusi' || (g.bo.push(l), false));
    const k = g.truoc[i].findIndex(l => LA[l] === 'cam');
    if (k < 0) return;
    g.bo.push(g.truoc[i].splice(k, 1)[0]); ghi(g, { t: 'matluot', i }); i = ben(g, i);
  }
}
// Rút một lá. Rút trúng Sói Hú thì ngày hết ngay sau khi xử lý xong lá đang đánh.
function rut(g, i) { if (!g.bai.length) return null; const l = g.bai.shift(); if (l === HU) { g.hu = i; return null; } g.tay[i].push(l); return l; }

// ---------- Nước đi hợp lệ ----------
// Trả về mọi cách đánh lá `la` của người i. Rỗng nghĩa là lá không thực hiện được: đánh ra thì hủy.
export function nuoc(g, i, la) {
  const mo = conSong(g).filter(j => !co(g, j, 'tusi')), khac = mo.filter(j => j !== i);
  const choVote = (nguoi, j) => !co(g, nguoi, 'trucxuat') && !co(g, j, 'trucxuat') && !(nguoi !== j && g.yeu.includes(nguoi) && g.yeu.includes(j));
  const a = ds => ds.map(j => ({ a: j }));
  switch (la) {
    case 'vote': case 'thitruong': case 'nhansoi': return a(mo.filter(j => choVote(i, j)));
    case 'daobac': return a(mo.filter(j => choVote(i, j) && !biet(g, i, j)));
    case 'trucxuat': return a(mo.filter(j => !soVote(g, j) && !co(g, j, 'trucxuat')));
    case 'cam': case 'baove': case 'cobe': case 'quantoa': case 'phapsucam': case 'tusi': case 'cuoptrang': return a(mo);
    case 'thosan': return a(mo.filter(j => mo.some(k => k !== j)));
    case 'tientri': return a(mo.filter(j => g.trang[j] !== 2 && mo.some(k => k !== j && !g.trang[k])));
    case 'cupid': return mo.flatMap(j => mo.filter(k => k > j).map(k => ({ a: j, b: k })));
    case 'tieuphu': return (g.luat?.tpMinh ? mo : khac).flatMap(j => g.truoc[j].filter(gho).map(l => ({ a: j, l })));
    case 'phuthuy': return mo.flatMap(j => [{ a: j, d: 1 }, ...(g.cursed[j] ? [{ a: j, d: -1 }] : [])]);
    case 'anxa': return a(mo.filter(j => co(g, j, 'vote')));
    case 'diembao': return khac.filter(j => co(g, j, 'vote')).flatMap(j => mo.filter(k => k !== j && choVote(i, k)).map(k => ({ a: j, b: k })));
    case 'kepharoi': return mo.flatMap(j => g.truoc[j].filter(gho).flatMap(l => mo.filter(k => k !== j && (DIEM[LA[l]] ? !co(g, k, 'trucxuat') : LA[l] === 'trucxuat' ? !soVote(g, k) && !co(g, k, 'trucxuat') : LA[l] === 'soitrang' ? mo.includes(ben(g, k)) : LA[l] === 'thosan' ? k !== g.dich : true)).map(k => ({ a: j, l, b: k }))));
    case 'bachia': case 'lamquyen': return a(khac.filter(j => g.tay[j].length));
    case 'soitrang': return mo.filter(j => mo.includes(ben(g, j))).map(j => ({ a: j, b: ben(g, j) }));
    case 'hiepuoc': return [{}];
    default: return [];
  }
}
const gho = l => LA[l] !== 'vote' && LA[l] !== 'nhansoi'; // lá gỡ được khỏi bàn: thẻ ghi Nhẫn Sói không thể bị hủy hay chuyển đi
const giong = (x, y) => ['a', 'b', 'l', 'd'].every(k => (x?.[k] ?? null) === (y?.[k] ?? null));

// ---------- Đánh một lá ----------
// Trả về false nếu không hợp lệ. l là mã lá trên tay, m là một nước trong nuoc().
export function danh(g, i, l, m, rng) {
  if (g.pha !== 'ngay' || g.cho || g.luot !== i || g.thang) return false;
  if (!g.tay[i].length) { ghi(g, { t: 'hetbai', i }); return ketLuot(g, rng); }
  if (!g.tay[i].includes(l)) return false;
  const la = LA[l], ds = nuoc(g, i, la);
  if (ds.length && !ds.some(x => giong(x, m))) return false;
  g.tay[i].splice(g.tay[i].indexOf(l), 1);
  if (!ds.length) { g.bo.push(l); ghi(g, { t: 'huy', i, la }); return ketLuot(g, rng); }
  const { a, b } = m; let bo = true;
  ghi(g, { t: 'danh', i, la, a, b, ...(m.l !== undefined ? { la2: LA[m.l] } : {}), ...(m.d ? { d: m.d } : {}) });
  const dat = j => { g.truoc[j].push(l); bo = false; };
  switch (la) {
    case 'vote': case 'daobac': case 'thitruong': case 'trucxuat': case 'cam': case 'baove': case 'cobe': case 'quantoa': case 'phapsucam': case 'tusi': case 'cuoptrang': dat(a); break;
    case 'nhansoi': dat(a); if (soVote(g, a) < DU) rut(g, a); break;
    case 'thosan': dat(a); g.dich = null; g.cho = { loai: 'thosan', ai: a, chon: conSong(g).filter(j => j !== a && !co(g, j, 'tusi')) }; break; // người nhận lá thành Thợ Săn, tự đưa dấu Target
    case 'soitrang': dat(a); g.cap = [a, b]; break;
    case 'cupid': g.yeu = [a, b]; break;
    case 'phuthuy': g.cursed[a] += m.d; break;
    case 'tieuphu': go(g, a, m.l); g.bo.push(m.l); break;
    case 'anxa': { const v = g.truoc[a].find(x => LA[x] === 'vote'); go(g, a, v); g.bo.push(v); break; }
    case 'diembao': { const v = g.truoc[a].find(x => LA[x] === 'vote'); go(g, a, v); g.truoc[b].push(v); break; }
    case 'kepharoi': go(g, a, m.l); g.truoc[b].push(m.l); if (LA[m.l] === 'soitrang') g.cap = [b, ben(g, b)]; break;
    case 'bachia': { const k = Math.floor(rng() * g.tay[a].length), x = g.tay[a].splice(k, 1)[0]; g.tay[i].push(x); ghi(g, { t: 'matla', i: a, b: i }); ghi(g, { t: 'matlagi', i: a, b: i, la: LA[x], rieng: [a, i] }); if (g.luat?.bcBu) rut(g, a); break; }
    case 'tientri': g.loai.push(l); bo = false; g.cho = { loai: 'soi', ai: a, chon: conSong(g).filter(j => j !== a && !g.trang[j] && !co(g, j, 'tusi')) }; break;
    case 'lamquyen': {
      const v = g.tay[a].find(x => LA[x] === 'vote'), dich = v === undefined ? [] : nuoc(g, a, 'vote').map(x => x.a);
      if (dich.length) g.cho = { loai: 'lamquyen', ai: i, a, l: v, chon: dich };
      else ghi(g, { t: 'xemtay', i, a, bai: g.tay[a].map(x => LA[x]), rieng: [i, a] });
      break;
    }
    case 'hiepuoc': {
      const r = []; for (let k = 0; k < 2 && g.hu == null; k++) { const x = rut(g, i); if (x !== null) r.push(x); }
      const nhan = conSong(g).filter(j => j !== i && !co(g, j, 'tusi'));
      if (g.hu == null && nhan.length && r.length) g.cho = { loai: 'hiepuoc', ai: i, chon: r.flatMap(x => nhan.map(j => ({ l: x, a: j }))) };
      g.khongRut = true; break;
    }
  }
  if (bo) g.bo.push(l);
  return g.cho ? true : ketLuot(g, rng);
}
const go = (g, i, l) => { g.truoc[i].splice(g.truoc[i].indexOf(l), 1); if (LA[l] === 'thosan' && !conSong(g).some(j => co(g, j, 'thosan'))) { /* dấu Target chỉ còn nghĩa khi lá Thợ Săn còn trên bàn */ } };

// Người được hỏi trả lời: soi ai, ép vote ai, đưa lá nào cho ai, xử ai, xem lá Night của hai người nào.
export function chon(g, i, tra, rng) {
  const c = g.cho; if (!c || c.ai !== i || g.thang) return false;
  if (!c.chon.some(x => typeof x === 'object' ? giong(x, tra) : x === tra)) return false;
  g.cho = null;
  switch (c.loai) {
    case 'soi': {
      if (!g.trang[tra]) g.trang[tra] = 1; g.trang[i] = 2;
      ghi(g, { t: 'soi', i, a: tra }); ghi(g, { t: 'soira', i, a: tra, ra: g.vai[tra] === 'soi' || g.vai[tra] === 'thiensu' ? 'soi' : 'dan', rieng: [i] });
      return ketLuot(g, rng);
    }
    case 'thosan': g.dich = tra; ghi(g, { t: 'ngam', i, a: tra }); return ketLuot(g, rng);
    case 'lamquyen': g.tay[c.a].splice(g.tay[c.a].indexOf(c.l), 1); g.truoc[tra].push(c.l); ghi(g, { t: 'epvote', i, a: c.a, b: tra }); if (g.luat?.lqBu && soVote(g, tra) < DU) rut(g, c.a); return ketLuot(g, rng);
    case 'hiepuoc': g.tay[i].splice(g.tay[i].indexOf(tra.l), 1); g.tay[tra.a].push(tra.l); ghi(g, { t: 'dua', i, a: tra.a }); return ketLuot(g, rng);
    case 'quantoa': ghi(g, { t: 'xu', i, a: tra }); return hetNgay(g, tra, 'quantoa', rng);
    case 'cobe': ghi(g, { t: 'tihi', i, a: tra.a, b: tra.b }); ghi(g, { t: 'tihira', i, a: tra.a, b: tra.b, vuot: [tra.a, tra.b].find(j => j === g.dem.vuot) ?? null, rieng: [i] }); return ngayMoi(g, rng);
  }
}

// ---------- Hết lượt, hết ngày ----------
function ketLuot(g, rng) {
  const i = g.luot, khong = g.khongRut; g.khongRut = false;
  const nguyen = conSong(g).find(j => g.cursed[j] >= NGUYEN); if (nguyen !== undefined) return hetNgay(g, nguyen, 'phuthuy', rng);
  const du = conSong(g).find(j => soVote(g, j) >= DU); if (du !== undefined) return hetNgay(g, du, 'duvote', rng);
  if (g.them) { g.them = false; return hanhQuyet(g, rng); } // vừa xong lượt thêm của Cướp Trăng
  if (g.hu == null && !khong) rut(g, i);
  if (g.hu != null) return soiHu(g, rng);
  luotCua(g, ben(g, i)); return true;
}
// Phiếu lúc Sói Hú: người mang dấu Target nhận thêm nửa số vote của người giữ lá Thợ Săn.
export function phieuCuoi(g) {
  const p = day(g.n).map(i => g.song[i] ? soVote(g, i) : 0), tho = aiCo(g, 'thosan');
  if (tho !== null && g.dich !== null && g.song[g.dich]) p[g.dich] += Math.floor(p[tho] / 2);
  return p;
}
// Sói Hú hiện ra. Người giữ Cướp Trăng chơi thêm một lượt rồi mới Hành Quyết; lượt đó cũng là "lượt tới" nên Tu Sĩ hết hạn, còn Cấm thì làm mất lượt.
function soiHu(g, rng) {
  ghi(g, { t: 'hu', i: g.hu }); g.bo.push(HU); g.hu = null; const c = aiCo(g, 'cuoptrang'); if (c === null) return hanhQuyet(g, rng);
  const bo = la => { const k = g.truoc[c].findIndex(l => LA[l] === la); if (k >= 0) g.bo.push(g.truoc[c].splice(k, 1)[0]); return k >= 0; };
  bo('cuoptrang'); while (bo('tusi')); ghi(g, { t: 'cuoptrang', i: c });
  if (bo('cam')) { ghi(g, { t: 'matluot', i: c }); return hanhQuyet(g, rng); }
  g.luot = c; g.them = true; return true;
}
function hanhQuyet(g, rng) {
  const p = phieuCuoi(g), m = Math.max(...p), top = conSong(g).filter(i => p[i] === m);
  if (!m) return hetNgay(g, null, 'khongvote', rng);
  if (top.length === 1) return hetNgay(g, top[0], 'nhieuvote', rng);
  const q = aiCo(g, 'quantoa'); if (q !== null && (g.luat?.qtHoa !== false || !top.includes(q))) { g.cho = { loai: 'quantoa', ai: q, chon: top }; return true; }
  const c = g.luat?.hoaVote; if (c === 'chet') return hetNgay(g, top, 'cungchet', rng); if (c === 'boc') return hetNgay(g, top[Math.floor(rng() * top.length)], 'boctham', rng);
  return hetNgay(g, null, 'hoa', rng);
}
const DEM = new Set(['vuotsoi', 'soitrang']);
// ai: một người hoặc cả nhóm chết cùng lúc. Cả nhóm chết xong mới xét thắng thua.
function giet(g, ai, vi) {
  const ds = [ai].flat(); for (const i of ds) { g.song[i] = false; g.chet.push({ i, vi, ngay: g.ngay }); ghi(g, { t: 'chet', i, vi }); }
  const c = g.luat || LUAT, dem = v => conSong(g).filter(j => g.vai[j] === v).length, s = dem('soi'), d = dem('dan') + (c.tinhTS ? dem('thiensu') : 0);
  if (!s) g.thang = 'dan'; else if (c.tsThua && ds.some(i => g.vai[i] === 'thiensu') && !DEM.has(vi)) { g.thang = 'soi'; ghi(g, { t: 'thiensu', i: ds.find(i => g.vai[i] === 'thiensu') }); } else if (s + (c.tinhPB ? dem('phanboi') : 0) >= d) g.thang = 'soi';
  if (g.thang) { g.pha = 'ket'; g.cho = null; ghi(g, { t: 'ket', phe: g.thang }); }
  return !!g.thang;
}
function hetNgay(g, i, vi, rng) {
  g.hu = null; g.them = false; g.sau = [i].flat()[0] ?? g.luot;
  if (i !== null) { if (giet(g, i, vi)) return true; } else ghi(g, { t: 'khongchet', vi });
  // Đêm: mỗi người còn sống nhận một lá Night, đúng một lá là Vuốt Sói.
  const s = conSong(g), w = s[Math.floor(rng() * s.length)]; g.pha = 'dem'; g.dem = { vuot: w }; ghi(g, { t: 'dem' }); return true;
}
// Mọi người đã xem lá Night của mình: công bố ai chết.
export function hetDem(g, rng) {
  if (g.pha !== 'dem' || g.cho) return false;
  const w = g.dem.vuot, trang = aiCap(g).includes(w), chet = !co(g, w, 'baove') && (trang || !laSoi(g, w));
  if (chet) {
    g.sau = w; // lý do chết phải giống nhau cho mọi vai, không thì lộ ai là Sói
    if (giet(g, w, trang ? 'soitrang' : 'vuotsoi')) return true; return ngayMoi(g, rng); }
  ghi(g, { t: 'yendem' });
  const c = aiCo(g, 'cobe'); if (c !== null) { const k = conSong(g).filter(j => j !== c); g.cho = { loai: 'cobe', ai: c, chon: k.flatMap(a => k.filter(b => b > a).map(b => ({ a, b }))) }; return true; }
  return ngayMoi(g, rng);
}
// Sói Trắng chỉ có tác dụng khi lá còn nằm trên bàn.
export const aiCap = g => g.cap && g.truoc.some(t => t.some(l => LA[l] === 'soitrang')) ? g.cap : [];
function ngayMoi(g, rng) { moNgay(g, ben(g, g.sau), rng); return true; }

// ---------- Hết giờ: chọn hộ, hoặc mất lượt nếu bàn chọn vậy ----------
// Cả vòng không ai đánh thì app lại đánh hộ, để ngày không kéo dài mãi. g.im đếm số lượt bỏ liền nhau.
export const matLuot = g => g.pha === 'ngay' && !g.cho && !g.thang && g.luat?.danhHo === false && (g.im || 0) < conSong(g).length;
export function boLuot(g, rng) { if (!matLuot(g)) return false; g.im = (g.im || 0) + 1; g.khongRut = true; return ketLuot(g, rng); }
export function tuDong(g, rng) {
  const lay = a => a[Math.floor(rng() * a.length)];
  if (g.thang) return false; if (g.cho) return chon(g, g.cho.ai, lay(g.cho.chon), rng); if (g.pha === 'dem') return hetDem(g, rng);
  const i = g.luot, l = lay(g.tay[i]); return danh(g, i, l, l === undefined ? {} : lay(nuoc(g, i, LA[l])), rng);
}

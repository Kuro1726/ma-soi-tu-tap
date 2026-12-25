// Chủ trò của một phòng: vào ra, chat và trọn mode One Night. Hai mode kia nằm ở phong-hq.mjs và phong-nd.mjs, cùng một bộ hàm. Chỉ là dữ liệu và hàm: không biết gì về mạng hay đồng hồ thật,
// nên chạy giống nhau trên máy, trên Cloudflare và trong bài kiểm tra. Trạng thái luôn ghi được thành JSON.
import ON from '../duyet-luat/one-night.js';
import * as HQ from './phong-hq.mjs';
import * as ND from './phong-nd.mjs';
import { GIO } from './gio.mjs';
import * as May from './nguoimay-on.mjs';
const { VAI, ten, boVai, chia, vaiLa, xetThang } = ON;

// Số bản. Máy đang mở bản khác số này sẽ tự tải lại ở phòng chờ. Phải giống BAN trong public/game.js.
export const BAN = '12';
export const IT = 3, NHIEU = 10;
// Số lá mỗi vai có trong bộ gốc.
export const CO = { soi: 2, theosoi: 1, hoikin: 2, tientri: 1, trom: 1, gayroi: 1, say: 1, matngu: 1, dan: 3, thosan: 1, chandoi: 1, nhanban: 1 };
const THU_TU = ['nhanban', 'soi', 'theosoi', 'hoikin', 'tientri', 'trom', 'gayroi', 'say', 'matngu', 'nbmn'];
// Thời gian mỗi lượt gọi là cố định, kể cả khi lá đó nằm giữa bàn, để không ai đoán ra.
export { GIO };
const TEN_MAY = ['Mèo Mun', 'Cú Già', 'Bà Ngoại', 'Chú Cuội', 'Tấm', 'Cám', 'Thỏ Nâu', 'Quạ Đen', 'Cáo Nhỏ', 'Ông Kẹ', 'Bờm', 'Cuội', 'Chằn Tinh', 'Thị Nở'];

export const tao = (ma, now) => ({ ma, mode: 'on', pha: 'cho', nguoi: [], chu: null, so: 0, cau: { tuDong: true, nb: false, bo: [], phut: 0, luot: 20, nd: ND.caiDat(), hq: HQ.caiDat() }, chat: [], han: null, cham: now });
const o = i => 'n' + i, og = k => 'g' + k;
const chon = (a, rng) => a[Math.floor(rng() * a.length)];
const T = (p, i) => p.nguoi[i].ten;
const khac = (p, ...bo) => p.nguoi.map((_, i) => i).filter(i => !bo.includes(i));
const phut = p => p.cau.phut || (p.nguoi.length <= 6 ? 5 : 7);
const MODE = { hq: HQ, nd: ND }, kia = p => MODE[p.mode] || null; // null là One Night
export const TOI_DA = { on: NHIEU, hq: 9, nd: ND.NHIEU };
const cd = i => Number.isInteger(i);

function canBo(p) {
  const n = p.nguoi.length; ND.canBo(p);
  if (p.cau.tuDong) p.cau.bo = n >= IT && n <= NHIEU ? boVai(n, p.cau.nb) : [];
}
export function loiBo(p) {
  const n = p.nguoi.length, b = p.cau.bo;
  if (n < IT) return `Cần ít nhất ${IT} người`; if (n > NHIEU) return `One Night tối đa ${NHIEU} người`;
  if (b.length !== n + 3) return b.length > n + 3 ? `Bỏ bớt ${b.length - n - 3} lá` : `Chọn thêm ${n + 3 - b.length} lá`;
  if (!b.includes('soi')) return 'Cần ít nhất một Ma Sói';
  if (b.filter(v => v === 'hoikin').length === 1) return 'Hội Kín phải đủ hai lá';
  return null;
}

// ---------- Vào, ra ----------
export function vao(p, { tk, ten: t, xa }, now) {
  let i = p.nguoi.findIndex(x => x.tk === tk);
  if (i >= 0) { p.nguoi[i].mat = null; p.nguoi[i].vang = false; tiepTuc(p, now); return i; }
  if (p.pha !== 'cho') return 'dangchoi';
  if (p.nguoi.length >= TOI_DA[p.mode]) return 'day';
  t = String(t || '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Khách';
  let u = t, k = 2; while (p.nguoi.some(x => x.ten.toLowerCase() === u.toLowerCase())) u = `${t} ${k++}`;
  p.nguoi.push({ id: 'p' + ++p.so, tk, ten: u, xa: !!xa, may: false, mat: null, vang: false, diem: 0 });
  if (!p.chu) p.chu = p.nguoi.at(-1).id;
  canBo(p); return p.nguoi.length - 1;
}
export function matMang(p, tk, now) { const x = p.nguoi.find(x => x.tk === tk); if (x) x.mat = now; }
function bo(p, i) {
  const x = p.nguoi[i]; p.nguoi.splice(i, 1);
  if (p.chu === x.id) p.chu = p.nguoi.find(y => !y.may)?.id || null;
  canBo(p);
}

// ---------- Ban đêm ----------
function thuc(p, v) {
  const g = p.ban.goc, nb = g.indexOf('nhanban'), nv = p.dem.nbVai;
  if (v === 'nbmn') return nv === 'matngu' ? [nb] : [];
  return khac(p).filter(i => g[i] === v || (i === nb && nv === v && (v === 'soi' || v === 'hoikin')));
}
const ghi = (p, vai, chu) => p.dem.nk.push({ vai, chu });
// Báo riêng cho một người. la: các lá họ được thấy, theo chỗ trên bàn.
function bao(p, i, chu, la = {}) {
  const d = p.dem.v[i]; d.tin.push(chu); Object.assign(d.la, la); p.dem.biet[i].push(chu);
  Object.assign((p.dem.thay ||= {})[i] ||= {}, la);
}
const doi = (p, a, b) => { const lay = x => x[0] === 'n' ? [p.ban.nguoi, +x.slice(1)] : [p.ban.giua, +x.slice(1)], [A, i] = lay(a), [B, j] = lay(b);[A[i], B[j]] = [B[j], A[i]]; };
const tenDs = (p, a) => a.map(i => T(p, i)).join(', ');

function thaySoi(p, i, vai) {
  const s = thuc(p, 'soi');
  bao(p, i, s.length ? `Ma Sói là ${tenDs(p, s)}.` : 'Không ai trong làng là Sói.', Object.fromEntries(s.map(j => [o(j), 'soi'])));
  ghi(p, vai, s.length ? `${T(p, i)} biết Ma Sói là ${tenDs(p, s)}.` : `${T(p, i)} không thấy Sói nào.`);
}

function vaoBuoc(p, now, rng) {
  const d = p.dem, v = d.buoc[d.k];
  Object.assign(d, { doan: 'goi', v: {} }); p.tu = now; p.han = now + GIO[v];
  if (v === 'mo') return;
  const ai = thuc(p, v);
  for (const i of ai) d.v[i] = { vai: v === 'nbmn' ? 'matngu' : v, can: null, tin: [], la: {} };
  if (!ai.length) { if (v !== 'nbmn') ghi(p, v, `${ten(v)} nằm ở giữa bàn.`); return; }
  if (v === 'soi') {
    if (ai.length > 1) { ghi(p, v, `${tenDs(p, ai)} nhận ra nhau.`); for (const i of ai) bao(p, i, `Đồng bọn của bạn: ${tenDs(p, ai.filter(j => j !== i))}.`, Object.fromEntries(ai.map(j => [o(j), 'soi']))); }
    else { bao(p, ai[0], 'Bạn là con Sói duy nhất.'); d.v[ai[0]].can = 'soi1'; }
  } else if (v === 'theosoi') thaySoi(p, ai[0], v);
  else if (v === 'hoikin') {
    if (ai.length > 1) { ghi(p, v, `${tenDs(p, ai)} nhận ra nhau.`); for (const i of ai) bao(p, i, `Người cùng Hội Kín: ${tenDs(p, ai.filter(j => j !== i))}.`, Object.fromEntries(ai.map(j => [o(j), 'hoikin']))); }
    else { bao(p, ai[0], 'Bạn chỉ có một mình. Lá Hội Kín kia ở giữa bàn.'); ghi(p, v, `${T(p, ai[0])} không thấy ai cùng hội.`); }
  } else if (v === 'matngu' || v === 'nbmn') {
    const i = ai[0], la = p.ban.nguoi[i].vai;
    bao(p, i, `Lá của bạn bây giờ là ${ten(la)}.`, { [o(i)]: la }); if (VAI[la].phe !== 'dan') p.dem.doiPhe = { ...p.dem.doiPhe, [i]: la }; ghi(p, v === 'nbmn' ? 'nhanban' : v, `${T(p, i)} xem lại lá mình: ${ten(la)}.`);
  } else d.v[ai[0]].can = v === 'nhanban' ? 'mot' : v;
  for (const i of ai) if (p.nguoi[i].may) mayLam(p, i, rng);
}

// Người chơi làm việc ban đêm. Trả về true nếu hợp lệ.
export function lam(p, i, m) {
  const d = p.dem, x = d?.v?.[i];
  if (p.pha !== 'dem' || d.doan !== 'goi' || p.dung || !x?.can) return false;
  const nguoiKhac = j => cd(j) && j >= 0 && j < p.nguoi.length && j !== i, giua = k => cd(k) && k >= 0 && k < 3;
  const vai = d.buoc[d.k], B = p.ban, toi = T(p, i);
  if (m.boQua) {
    if (x.can === 'mot' || x.can === 'say') return false;
    ghi(p, vai, `${toi} không làm gì.`); bao(p, i, 'Bạn đã bỏ qua.'); x.can = null; return true;
  }
  switch (x.can) {
    case 'mot': {
      if (!nguoiKhac(m.j)) return false;
      const v = d.nbVai = B.nguoi[m.j].vai; B.nguoi[i].chep = v; x.vai = v; x.can = null;
      bao(p, i, `${T(p, m.j)} là ${ten(v)}. Bạn trở thành ${ten(v)}.`, { [o(m.j)]: v });
      ghi(p, vai, `${toi} xem lá của ${T(p, m.j)} và trở thành ${ten(v)}.`);
      if (['tientri', 'trom', 'gayroi', 'say'].includes(v)) x.can = v;
      else if (v === 'theosoi') thaySoi(p, i, vai);
      else if (v === 'soi' || v === 'hoikin' || v === 'matngu') bao(p, i, `Lát nữa app gọi ${v === 'matngu' ? 'riêng bạn' : ten(v)} thì bạn mở mắt lần nữa.`);
      return true;
    }
    case 'soi1':
      if (!giua(m.k)) return false;
      bao(p, i, `Lá giữa bàn bạn xem là ${ten(B.giua[m.k].vai)}.`, { [og(m.k)]: B.giua[m.k].vai });
      ghi(p, vai, `${toi} là Sói duy nhất, xem một lá giữa bàn: ${ten(B.giua[m.k].vai)}.`); break;
    case 'tientri':
      if (nguoiKhac(m.j)) {
        const v = B.nguoi[m.j].vai; bao(p, i, `${T(p, m.j)} là ${ten(v)}.`, { [o(m.j)]: v });
        ghi(p, vai, `${toi} xem lá của ${T(p, m.j)}: ${ten(v)}.`);
      } else if (Array.isArray(m.ks) && m.ks.length === 2 && m.ks.every(giua) && m.ks[0] !== m.ks[1]) {
        const v = m.ks.map(k => B.giua[k].vai); bao(p, i, `Hai lá giữa bàn là ${v.map(ten).join(' và ')}.`, { [og(m.ks[0])]: v[0], [og(m.ks[1])]: v[1] });
        ghi(p, vai, `${toi} xem hai lá giữa bàn: ${v.map(ten).join(' và ')}.`);
      } else return false;
      break;
    case 'trom': {
      if (!nguoiKhac(m.j)) return false;
      doi(p, o(i), o(m.j)); const v = B.nguoi[i].vai;
      bao(p, i, `Bạn đổi lá với ${T(p, m.j)}. Lá mới của bạn là ${ten(v)}.`, { [o(i)]: v }); d.thay[i][o(m.j)] = v; d.doiPhe = { ...d.doiPhe, [i]: v };
      ghi(p, vai, `${toi} đổi lá với ${T(p, m.j)} và nhận ${ten(v)}.`); break;
    }
    case 'gayroi':
      if (!nguoiKhac(m.a) || !nguoiKhac(m.b) || m.a === m.b) return false;
      doi(p, o(m.a), o(m.b)); (d.trao ||= {})[i] = [m.a, m.b]; bao(p, i, `Bạn đã tráo lá của ${T(p, m.a)} và ${T(p, m.b)}.`); ghi(p, vai, `${toi} tráo lá của ${T(p, m.a)} và ${T(p, m.b)}.`); break;
    case 'say':
      if (!giua(m.k)) return false;
      doi(p, o(i), og(m.k)); bao(p, i, 'Bạn đã đổi lá với một lá giữa bàn. Bạn không biết lá mới là gì.');
      ghi(p, vai, `${toi} đổi lá với một lá giữa bàn và nhận ${ten(B.nguoi[i].vai)} mà không biết.`); break;
  }
  x.can = null; return true;
}
function mayLam(p, i, rng, chiBatBuoc = false) {
  for (let lan = 0; lan < 3 && p.dem.v[i].can; lan++) {
    const c = p.dem.v[i].can, kh = khac(p, i);
    if (chiBatBuoc && c !== 'mot' && c !== 'say') { lam(p, i, { boQua: true }); continue; }
    if (c === 'mot' || c === 'trom') lam(p, i, { j: chon(kh, rng) });
    else if (c === 'soi1' || c === 'say') lam(p, i, { k: Math.floor(rng() * 3) });
    else if (c === 'tientri') lam(p, i, rng() < .8 ? { j: chon(kh, rng) } : { ks: chon([[0, 1], [0, 2], [1, 2]], rng) });
    else { const a = chon(kh, rng); lam(p, i, { a, b: chon(kh.filter(j => j !== a), rng) }); }
  }
}

// ---------- Chuyển pha ----------
function batDau(p, now, rng) {
  p.banLuat = BAN; if (kia(p)) return kia(p).batDau(p, now, rng);
  if (loiBo(p)) return false;
  p.ban = chia(p.cau.bo, p.nguoi.length, rng);
  Object.assign(p, { pha: 'xem', tu: now, han: now + GIO.xem, san: p.nguoi.map(x => x.may), the: p.nguoi.map(() => null), phieu: null, kq: null, dung: false, chat: [], lich: [], dem: null, khai: {} });
  return true;
}
function vaoDem(p, now, rng) {
  const bo = [...p.ban.goc, ...p.ban.giua.map(l => l.vai)];
  p.pha = 'dem';
  p.dem = { buoc: ['mo', ...THU_TU.filter(v => v === 'nbmn' ? bo.includes('nhanban') && bo.includes('matngu') : bo.includes(v))], k: 0, nbVai: null, nk: [], v: {}, biet: p.nguoi.map(() => []), thay: {}, doiPhe: {} };
  vaoBuoc(p, now, rng);
}
function vaoBan(p, now, rng) {
  Object.assign(p, { pha: 'ban', tu: now, han: now + phut(p) * 60000, san: p.nguoi.map(x => x.may) });
  // Người máy tự khai: phe Dân nói thật, phe Sói giả làm người khác.
  p.lich = p.nguoi.flatMap((x, i) => x.may ? [{ luc: now + 9000 + rng() * 25000, ...May.khai(p, i, rng) }] : []).sort((a, b) => a.luc - b.luc); // phe Dân nói thật, phe Sói bịa
}
function vaoPhieu(p, now, rng) {
  Object.assign(p, { pha: 'phieu', tu: now, han: now + GIO.dem321 + GIO.phieu, phieu: p.nguoi.map(() => null), lich: [] });
  p.nguoi.forEach((x, i) => { if (x.may) p.phieu[i] = May.bau(p, i, rng); });
}
function vaoKet(p, now) {
  const cuoi = p.ban.nguoi.map(vaiLa), r = xetThang(cuoi, p.phieu);
  p.kq = { ...r, phieu: p.phieu, bai: p.ban.nguoi, giua: p.ban.giua, goc: p.ban.goc, cuoi, nk: p.dem.nk };
  r.thang.forEach(i => p.nguoi[i].diem++);
  Object.assign(p, { pha: 'ket', tu: now, han: null, lich: [] });
}
function themMay(p) {
  const t = p.nguoi.length < TOI_DA[p.mode] && TEN_MAY.find(t => !p.nguoi.some(y => y.ten === t)); if (!t) return false;
  p.nguoi.push({ id: 'p' + ++p.so, tk: null, ten: t, xa: true, may: true, mat: null, vang: false, diem: 0 }); canBo(p); return true;
}
// Ván tập Hành Quyết: một người học với bốn người máy, không tính điểm. Đang tập thì bấm lại là chia ván khác.
function vaoTap(p, i, now, rng) {
  if (p.nguoi.some((x, j) => j !== i && !x.may)) return false; if (p.tap) vanMoi(p); if (p.pha !== 'cho') return false;
  p.mode = 'hq'; p.nguoi = p.nguoi.filter(x => !x.may); while (p.nguoi.length < HQ.TAP) themMay(p);
  p.tap = true; return batDau(p, now, rng);
}
function vanMoi(p) {
  if (p.tap) { p.tap = false; p.nguoi = p.nguoi.filter(x => !x.may); p.nguoi.forEach(x => { x.diem = 0; }); }
  Object.assign(p, { pha: 'cho', han: null, ban: null, dem: null, kq: null, phieu: null, g: null, nghi: null, tieng: null, dung: false, lich: [] });
  for (let i = p.nguoi.length - 1; i >= 0; i--) if (p.nguoi[i].mat) bo(p, i);
  canBo(p);
}
// Phòng còn lại từ bản trước: bù cài đặt mới. Ván Hành Quyết, Nhiều Đêm đang dở thì về phòng chờ, vì bộ bài và trạng thái có thể đã khác.
export function nangCap(p) {
  const m = tao('', 0).cau; p.cau = { ...m, ...p.cau, nd: { ...m.nd, ...p.cau?.nd }, hq: { ...m.hq, ...p.cau?.hq } };
  if (kia(p) && p.pha !== 'cho' && p.banLuat !== BAN) vanMoi(p);
}
const hetXem = (p, now, rng) => kia(p) ? kia(p).vaoNgay(p, now, rng) : vaoDem(p, now, rng);
const tatDuSan = p => p.nguoi.every((x, i) => p.san[i] || x.may || x.mat);

function dungLai(p) { if (!p.dung) { p.dung = true; p.han = null; } }
// Có mạng lại thì gọi lại từ đầu lượt đang dở. Việc đã làm vẫn giữ nguyên.
function tiepTuc(p, now) {
  if (!p.dung || p.nguoi.some(x => x.mat && !x.vang)) return;
  p.dung = false; p.tu = now; p.han = now + GIO[p.dem.doan === 'dong' ? 'dong' : p.dem.buoc[p.dem.k]];
}

// Mốc giờ kế tiếp cần gọi tick.
export function hen(p) {
  const a = [p.cham + GIO.xoa];
  if (kia(p) && p.g) a.push(kia(p).moc(p)); else if (p.han) a.push(p.han);
  if (!kia(p) && p.lich?.length) a.push(p.lich[0].luc);
  const coNguoi = p.nguoi.some(x => !x.may && !x.mat);
  for (const x of p.nguoi) if (x.mat) {
    if (p.pha === 'dem' && !p.dung && !x.vang) a.push(x.mat + GIO.matMang);
    if (p.pha === 'cho') a.push(x.mat + GIO.roiPhong);
    if (x.id === p.chu && coNguoi) a.push(x.mat + GIO.doiChu);
  }
  return Math.min(...a);
}
// Làm mọi việc đã tới giờ. Trả về 'xoa' khi phòng bỏ hoang.
export function tick(p, now, rng) {
  for (let vong = 0; vong < 200 && hen(p) <= now; vong++) {
    if (p.cham + GIO.xoa <= now) return 'xoa';
    if (p.pha === 'cho') { const i = p.nguoi.findIndex(x => x.mat && x.mat + GIO.roiPhong <= now); if (i >= 0) { bo(p, i); continue; } }
    const c = p.nguoi.find(x => x.id === p.chu);
    if (c?.mat && c.mat + GIO.doiChu <= now) { const m = p.nguoi.find(x => !x.may && !x.mat); if (m) { p.chu = m.id; continue; } }
    if (p.pha === 'dem' && !p.dung && p.nguoi.some(x => x.mat && !x.vang && x.mat + GIO.matMang <= now)) { dungLai(p); continue; }
    if (!kia(p) && p.lich?.length && p.lich[0].luc <= now) { const l = p.lich.shift(); p.the[l.i] = l.the; (p.khai ||= {})[l.i] = { the: l.the, bao: l.bao || {} }; p.chat.push({ i: l.i, ten: T(p, l.i), chu: l.chu }); continue; }
    if (kia(p) && p.g && kia(p).moc(p) <= now) { kia(p).toiGio(p, now, rng); continue; }
    if (p.han && p.han <= now) {
      const d = p.dem;
      if (p.pha === 'xem') vaoDem(p, now, rng);
      else if (p.pha === 'dem') {
        if (d.doan === 'goi' && d.buoc[d.k] !== 'mo') {
          for (const i of Object.keys(d.v)) mayLam(p, +i, rng, true);
          d.doan = 'dong'; d.v = {}; p.tu = now; p.han = now + GIO.dong;
        } else if (++d.k < d.buoc.length) vaoBuoc(p, now, rng);
        else vaoBan(p, now, rng);
      } else if (p.pha === 'ban') vaoPhieu(p, now, rng);
      else if (p.pha === 'phieu') vaoKet(p, now);
      else p.han = null;
      continue;
    }
    break;
  }
}

// ---------- Tin từ người chơi ----------
// Trả về 'all' (gửi lại cho cả phòng), 'toi' (chỉ người gửi) hoặc null.
export function nhan(p, i, m, now, rng) {
  const x = p.nguoi[i], chu = x.id === p.chu, cho = p.pha === 'cho'; p.cham = now;
  if (kia(p) && p.g && kia(p).TIN.includes(m.t) && !['xem', 'ket'].includes(p.pha)) return kia(p).nhan(p, i, m, now, rng);
  switch (m.t) {
    case 'xa': if (!cho) return null; x.xa = !!m.xa; return 'all';
    case 'roi': if (!cho) return null; bo(p, i); return 'all';
    case 'may': return chu && cho && themMay(p) ? 'all' : null;
    case 'tap': return chu && vaoTap(p, i, now, rng) ? 'all' : null;
    case 'moi': { const j = p.nguoi.findIndex(y => y.id === m.id); if (!chu || !cho || j < 0 || j === i) return null; bo(p, j); return 'all'; }
    case 'mode': if (!chu || !cho || !Object.hasOwn(TOI_DA, m.mode)) return null; p.mode = m.mode; return 'all';
    case 'nd': if (!chu || !cho) return null; ND.dat(p, m); return 'all';
    case 'cau':
      if (!chu || !cho) return null;
      if (HQ.LUOT.includes(m.luot)) { p.cau.luot = m.luot; return 'all'; }
      if (typeof m.hq === 'string') return HQ.dat(p, m.hq) ? 'all' : null;
      if (m.goiY) p.cau.tuDong = true;
      if (typeof m.nb === 'boolean') { p.cau.nb = m.nb; p.cau.tuDong = true; }
      if ([0, 1, 3, 5, 7, 10].includes(m.phut)) p.cau.phut = m.phut;
      if (Object.hasOwn(CO, m.vai) && (m.d === 1 || m.d === -1)) {
        const b = [...p.cau.bo], lan = m.vai === 'hoikin' ? 2 : 1;
        for (let k = 0; k < lan; k++) {
          if (m.d > 0) { if (b.filter(v => v === m.vai).length < CO[m.vai]) b.push(m.vai); }
          else { const q = b.lastIndexOf(m.vai); if (q >= 0) b.splice(q, 1); }
        }
        p.cau.bo = b; p.cau.tuDong = false;
      }
      canBo(p); return 'all';
    case 'batdau': return chu && cho && batDau(p, now, rng) ? 'all' : null;
    case 'san':
      if (p.pha !== 'xem' && p.pha !== 'ban') return null;
      p.san[i] = p.pha === 'xem' || !p.san[i];
      if (tatDuSan(p)) p.pha === 'xem' ? hetXem(p, now, rng) : vaoPhieu(p, now, rng);
      return 'all';
    case 'epdem': if (!chu || p.pha !== 'xem') return null; hetXem(p, now, rng); return 'all';
    case 'lam': return lam(p, i, m) ? 'toi' : null;
    case 'tiep': if (!chu || !p.dung) return null; p.nguoi.forEach(y => { if (y.mat) y.vang = true; }); tiepTuc(p, now); return 'all';
    case 'the': if (p.pha !== 'ban' || (m.vai !== null && !p.cau.bo.includes(m.vai))) return null; p.the[i] = m.vai; return 'all';
    case 'them': if (!chu || p.pha !== 'ban') return null; p.han += 60000; return 'all';
    case 'bophieu': if (!chu || p.pha !== 'ban') return null; vaoPhieu(p, now, rng); return 'all';
    case 'phieu':
      if (p.pha !== 'phieu' || !cd(m.j) || m.j < 0 || m.j >= p.nguoi.length || m.j === i) return null;
      p.phieu[i] = m.j; if (now >= p.tu + GIO.dem321 && p.nguoi.every((y, k) => p.phieu[k] !== null || y.mat)) vaoKet(p, now);
      return 'all';
    case 'vanmoi': if (!chu || p.pha !== 'ket' && !p.tap) return null; vanMoi(p); return 'all';
    case 'chat': {
      const t = typeof m.chu === 'string' ? m.chu.replace(/\s+/g, ' ').trim().slice(0, 160) : '';
      if (!t || !moChat(p, i)) return null;
      p.chat.push({ i, ten: x.ten, chu: t, ...(p.g && kia(p) ? kia(p).kenh(p, i) : {}) }); if (p.pha === 'ban') May.nghe(p, i, t); if (p.chat.length > 60) p.chat.shift(); return 'all';
    }
  }
  return null;
}
// Chat chỉ có khi trong phòng có người ở xa (hoặc người máy), và khóa vào ban đêm, lúc bỏ phiếu.
// Mode khác tự quyết ai được nói lúc nào; người bị cấm vẫn thấy khung chat.
const coXa = p => p.nguoi.some(x => x.xa && !x.may);
const moChat = (p, i) => !p.tap && coXa(p) && (kia(p) && p.g ? !!kia(p).kenh(p, i) : ['cho', 'ban', 'ket'].includes(p.pha));

// ---------- Những gì một người được thấy ----------
export function xem(p, i, now) {
  const d = p.dem, tren = p.nguoi.filter(x => !x.may && !x.xa && !x.mat), loa = tren.find(x => x.id === p.chu) || tren[0];
  const r = {
    t: 'xem', soBan: BAN, now, ma: p.ma, pha: p.pha, toi: i, chu: p.nguoi.findIndex(x => x.id === p.chu), loa: loa ? p.nguoi.indexOf(loa) : -1, tu: p.tu, han: p.han, dung: !!p.dung, d321: GIO.dem321,
    nguoi: p.nguoi.map((x, j) => ({ id: x.id, ten: x.ten, xa: x.xa, may: x.may, mat: !!x.mat, diem: x.diem, san: !!p.san?.[j], the: p.the?.[j] ?? null, daBo: p.pha === 'phieu' && p.phieu[j] !== null })),
    cau: { ...p.cau, phutThat: phut(p) }, mode: p.mode, loi: p.pha === 'cho' ? (kia(p) ? kia(p).loi(p) : loiBo(p)) : null,
    // Người chết nói chuyện ở kênh riêng, hết ván mới lộ ra.
    chat: p.g && kia(p) ? p.chat.filter(x => kia(p).doc(p, i, x)) : p.chat, moChat: moChat(p, i) || (['ngay', 'nban', 'nbien'].includes(p.pha) && coXa(p) && !p.tap), tap: !!p.tap, toiDa: TOI_DA[p.mode], ...(p.pha === 'cho' && p.mode === 'nd' ? { can: ND.canCan(p) } : {})
  };
  if (p.g && kia(p)) { r[p.mode] = kia(p).xem(p, i); r.lucDau = r[p.mode].vai; r.tieng = p.tieng; if (r.hq?.cam || (r.nd && ['nban', 'nbien'].includes(p.pha) && r.nd.cam === i && r.nd.song[i])) r.biCam = true; if (p.pha.startsWith('n') && p.pha !== 'ngay') Object.assign(r, { d321: ND.dem321(p), tre321: ND.tre321(p) }); }
  if (p.ban) r.lucDau = p.ban.goc[i];
  if (p.pha === 'dem') { r.buoc = { vai: d.buoc[d.k], doan: d.doan, k: d.k, tong: d.buoc.length }; if (d.v[i]) r.viec = d.v[i]; }
  if (d && p.pha !== 'dem') r.biet = d.biet[i];
  if (p.pha === 'phieu') r.phieuToi = p.phieu[i];
  if (p.pha === 'ket') r.kq = p.kq;
  return r;
}

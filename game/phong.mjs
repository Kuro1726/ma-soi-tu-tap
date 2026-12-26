// Chủ trò của một phòng: vào ra, chat và trọn mode One Night. Hai mode kia nằm ở phong-hq.mjs và phong-nd.mjs, cùng một bộ hàm. Chỉ là dữ liệu và hàm: không biết gì về mạng hay đồng hồ thật,
// nên chạy giống nhau trên máy, trên Cloudflare và trong bài kiểm tra. Trạng thái luôn ghi được thành JSON.
import ON from '../duyet-luat/one-night.js';
import * as HQ from './phong-hq.mjs';
import * as ND from './phong-nd.mjs';
import { GIO } from './gio.mjs';
import * as May from './nguoimay-on.mjs';
const { VAI, KICHBAN, DAYBREAK, BUA, laSoi, ten, boVai, boDB, chia, vaiLa, xetThang } = ON;

// Số bản. Máy đang mở bản khác số này sẽ tự tải lại ở phòng chờ. Phải giống BAN trong public/game.js.
export const BAN = '16';
export const IT = 3, NHIEU = 10;
// Số lá mỗi vai có trong bộ gốc.
export const CO = { soi: 2, theosoi: 1, hoikin: 2, tientri: 1, trom: 1, gayroi: 1, say: 1, matngu: 1, dan: 3, thosan: 1, chandoi: 1, nhanban: 1, ...Object.fromEntries(DAYBREAK.map(v => [v, 1])) };
// Thứ tự gọi trong sách luật Daybreak. nbmn, nbvm, nbgk: Kẻ Nhân Bản đã thành Người Mất Ngủ, Người Vạch Mặt, Người Gác Kho thì thức riêng, ngay sau vai gốc.
const THU_TU = ['linhgac', 'nhanban', 'soi', 'soidau', 'soitri', 'theosoi', 'hoikin', 'tientri', 'trituc', 'dieutra', 'trom', 'phepdoi', 'gayroi', 'khokhao', 'say', 'matngu', 'nbmn', 'vachmat', 'nbvm', 'gackho', 'nbgk'];
const NBSAU = { nbmn: 'matngu', nbvm: 'vachmat', nbgk: 'gackho' };
const NGAY = ['linhgac', 'soidau', 'soitri', 'tientri', 'trituc', 'dieutra', 'trom', 'phepdoi', 'gayroi', 'khokhao', 'say']; // Nhân Bản chép vai này thì làm việc ngay
const BATBUOC = ['mot', 'say', 'soidau', 'phepdoi2']; // không được bỏ qua, hết giờ thì app chọn hộ
// Thời gian mỗi lượt gọi là cố định, kể cả khi lá đó nằm giữa bàn, để không ai đoán ra.
export { GIO };
const TEN_MAY = ['Mèo Mun', 'Cú Già', 'Bà Ngoại', 'Chú Cuội', 'Tấm', 'Cám', 'Thỏ Nâu', 'Quạ Đen', 'Cáo Nhỏ', 'Ông Kẹ', 'Bờm', 'Cuội', 'Chằn Tinh', 'Thị Nở'];

export const tao = (ma, now) => ({ ma, mode: 'on', pha: 'cho', nguoi: [], chu: null, so: 0, cau: { tuDong: true, nb: false, db: false, kb: null, bo: [], phut: 0, luot: 20, nd: ND.caiDat(), hq: HQ.caiDat() }, chat: [], han: null, cham: now });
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
  if (p.cau.tuDong) p.cau.bo = n >= IT && n <= NHIEU ? p.cau.db ? boDB(n, p.cau.kb) : boVai(n, p.cau.nb) : [];
}
export function loiBo(p) {
  const n = p.nguoi.length, b = p.cau.bo;
  if (n < IT) return `Cần ít nhất ${IT} người`; if (n > NHIEU) return `One Night tối đa ${NHIEU} người`;
  if (b.length !== n + 3) return b.length > n + 3 ? `Bỏ bớt ${b.length - n - 3} lá` : `Chọn thêm ${n + 3 - b.length} lá`;
  if (!b.some(laSoi)) return 'Cần ít nhất một Ma Sói';
  if (b.filter(v => v === 'hoikin').length === 1) return 'Hội Kín phải đủ hai lá';
  return null;
}

// ---------- Vào, ra ----------
const MAGOI = /^[a-f0-9]{8}$/;
export function vao(p, { tk, ten: t, xa, goi }, now) {
  let i = p.nguoi.findIndex(x => x.tk === tk);
  if (i >= 0) { p.nguoi[i].mat = null; p.nguoi[i].vang = false; if (typeof goi === 'string' && MAGOI.test(goi) && p.nguoi[i].goi === goi) ; else delete p.nguoi[i].goi; /* rớt mạng rồi vào lại thì cuộc gọi vẫn còn, tải lại trang thì mất */ tiepTuc(p, now); return i; }
  if (p.duoi?.some(x => x.tk === tk)) return 'bimoi';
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
  if (NBSAU[v]) return nb >= 0 && nv === NBSAU[v] ? [nb] : [];
  if (v === 'soi') return khac(p).filter(i => { const x = i === nb ? nv : g[i]; return laSoi(x) && x !== 'soingu'; });
  return khac(p).filter(i => g[i] === v || (i === nb && nv === v && v === 'hoikin'));
}
const ngu = p => khac(p).filter(i => (p.ban.goc[i] === 'nhanban' ? p.dem.nbVai : p.ban.goc[i]) === 'soingu'); // Sói Ngủ không thức, chỉ giơ tay cho Sói khác thấy
// Những chỗ người i chọn được cho việc đang làm. Lá có khiên không ai xem, đổi hay đặt bùa được, kể cả chủ lá.
function duocChon(p, i, can) {
  const d = p.dem, k = d.khien || [], ng = khac(p, i).filter(j => !k.includes(j)).map(o), gi = p.ban.giua.map((_, j) => og(j)), minh = k.includes(i) ? [] : [o(i)];
  switch (can) {
    case 'soi1': case 'trituc': case 'phepdoi': return gi;
    case 'tientri': return [...ng, ...gi];
    case 'say': return minh.length ? gi : [];
    case 'trom': return minh.length ? ng : [];
    case 'gayroi': case 'khokhao': return ng.length > 1 ? ng : [];
    case 'soidau': { const s = d.v[i].nbXem === undefined ? [...thuc(p, 'soi'), ...ngu(p)] : [d.v[i].nbXem]; return ng.filter(x => !s.includes(+x.slice(1))); }
    case 'dieutra': return ng.filter(x => !(x in d.v[i].la));
    case 'phepdoi2': return [...minh, ...ng];
    case 'vachmat': return ng.filter(x => !(+x.slice(1) in d.lat));
    case 'gackho': return [...minh, ...ng].filter(x => !(+x.slice(1) in d.bua));
  }
  return ng;
}
// Giao việc cho người i. Không còn lá nào chọn được (vì khiên) thì báo và cho qua.
function giao(p, i, can) {
  const x = p.dem.v[i]; x.can = can; if (!can) { x.duoc = []; return; } x.duoc = duocChon(p, i, can); if (x.duoc.length) return;
  const minh = (p.dem.khien || []).includes(i) && ['trom', 'say'].includes(can); x.can = null;
  bao(p, i, minh ? 'Lá của bạn có khiên nên bạn không đổi được.' : 'Không còn lá nào bạn chọn được.'); ghi(p, p.dem.buoc[p.dem.k], `${T(p, i)} không làm được gì vì khiên.`);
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
  const s = [...thuc(p, 'soi'), ...ngu(p)].sort((a, b) => a - b);
  bao(p, i, s.length ? `Ma Sói là ${tenDs(p, s)}.` : 'Không ai trong làng là Sói.', Object.fromEntries(s.map(j => [o(j), 'soi'])));
  ghi(p, vai, s.length ? `${T(p, i)} biết Ma Sói là ${tenDs(p, s)}.` : `${T(p, i)} không thấy Sói nào.`);
}

function vaoBuoc(p, now, rng) {
  const d = p.dem, v = d.buoc[d.k];
  Object.assign(d, { doan: 'goi', v: {} }); p.tu = now; p.han = now + gioGoi(p, v);
  if (v === 'mo') return;
  const ai = thuc(p, v);
  for (const i of ai) d.v[i] = { vai: NBSAU[v] || v, can: null, duoc: [], tin: [], la: {} };
  if (!ai.length) { if (!NBSAU[v]) ghi(p, v, v === 'soi' && ngu(p).length ? `${tenDs(p, ngu(p))} là Sói Ngủ, không Sói nào khác thức.` : `${ten(v)} nằm ở giữa bàn.`); return; }
  if (v === 'soi') {
    const s = ngu(p), ca = [...ai, ...s], tenS = j => T(p, j) + (s.includes(j) ? ' (Sói Ngủ)' : '');
    if (ca.length > 1) { ghi(p, v, ai.length > 1 ? `${tenDs(p, ai)} nhận ra nhau${s.length ? ` và biết ${tenDs(p, s)} là Sói Ngủ` : ''}.` : `${T(p, ai[0])} biết ${tenDs(p, s)} là Sói Ngủ.`); for (const i of ai) bao(p, i, `Đồng bọn của bạn: ${ca.filter(j => j !== i).map(tenS).join(', ')}.`, Object.fromEntries(ca.map(j => [o(j), s.includes(j) ? 'soingu' : 'soi']))); }
    else { bao(p, ai[0], 'Bạn là con Sói duy nhất.'); giao(p, ai[0], 'soi1'); }
  } else if (v === 'theosoi') thaySoi(p, ai[0], v);
  else if (v === 'hoikin') {
    if (ai.length > 1) { ghi(p, v, `${tenDs(p, ai)} nhận ra nhau.`); for (const i of ai) bao(p, i, `Người cùng Hội Kín: ${tenDs(p, ai.filter(j => j !== i))}.`, Object.fromEntries(ai.map(j => [o(j), 'hoikin']))); }
    else { bao(p, ai[0], 'Bạn chỉ có một mình. Lá Hội Kín kia ở giữa bàn.'); ghi(p, v, `${T(p, ai[0])} không thấy ai cùng hội.`); }
  } else if (v === 'matngu' || v === 'nbmn') {
    const i = ai[0], la = p.ban.nguoi[i].vai;
    if (d.khien.includes(i)) { bao(p, i, 'Lá của bạn có khiên nên không xem lại được.'); ghi(p, v, `${T(p, i)} không xem lại được lá mình vì có khiên.`); } else {
    bao(p, i, `Lá của bạn bây giờ là ${ten(la)}.`, { [o(i)]: la }); if (VAI[la].phe !== 'dan') p.dem.doiPhe = { ...p.dem.doiPhe, [i]: la }; ghi(p, v === 'nbmn' ? 'nhanban' : v, `${T(p, i)} xem lại lá mình: ${ten(la)}.`); }
  } else giao(p, ai[0], v === 'nhanban' ? 'mot' : NBSAU[v] || v);
  for (const i of ai) if (p.nguoi[i].may) mayLam(p, i, rng);
}

// Bùa còn lại trong hộp. Bùa Quay Mặt chỉ dùng khi cả nhóm ngồi cùng bàn (user chốt).
const buaCon = p => Object.keys(BUA).filter(b => !Object.values(p.dem.bua).includes(b) && (b !== 'quay' || p.nguoi.every(x => x.may || !x.xa)));
const biCam = (p, i) => p.mode === 'on' && p.pha === 'ban' && p.dem?.bua?.[i] === 'cam';
// Đổi vai giữa chừng: lá gốc của người đó mang phe mới, dù lá đang nằm ở đâu.
const laGoc = (p, i) => [...p.ban.nguoi, ...p.ban.giua].find(l => l.id === i);

// Người chơi làm việc ban đêm. Trả về true nếu hợp lệ.
export function lam(p, i, m, rng = Math.random) {
  const d = p.dem, x = d?.v?.[i];
  if (p.pha !== 'dem' || d.doan !== 'goi' || p.dung || !x?.can) return false;
  const nguoiKhac = j => cd(j) && x.duoc.includes(o(j)), giua = k => cd(k) && x.duoc.includes(og(k));
  const vai = d.buoc[d.k], B = p.ban, toi = T(p, i);
  if (m.boQua) {
    if (BATBUOC.includes(x.can)) return false; const doDang = x.can === 'dieutra' && x.xem;
    ghi(p, vai, doDang ? `${toi} dừng lại.` : `${toi} không làm gì.`); bao(p, i, doDang ? 'Bạn dừng lại.' : 'Bạn đã bỏ qua.'); x.can = null; return true;
  }
  switch (x.can) {
    case 'mot': {
      if (!nguoiKhac(m.j)) return false;
      const v = d.nbVai = B.nguoi[m.j].vai; B.nguoi[i].chep = v; x.vai = v; x.can = null; x.nbXem = m.j;
      bao(p, i, `${T(p, m.j)} là ${ten(v)}. Bạn trở thành ${ten(v)}.`, { [o(m.j)]: v });
      ghi(p, vai, `${toi} xem lá của ${T(p, m.j)} và trở thành ${ten(v)}.`);
      if (NGAY.includes(v)) giao(p, i, v);
      else if (v === 'theosoi') thaySoi(p, i, vai);
      if (v === 'hoikin' || Object.values(NBSAU).includes(v) || laSoi(v) && v !== 'soingu') bao(p, i, `Lát nữa app gọi ${v === 'hoikin' ? ten(v) : laSoi(v) ? ten('soi') : 'riêng bạn'} thì bạn mở mắt lần nữa.`);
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
    // ---------- Daybreak ----------
    case 'linhgac':
      if (!nguoiKhac(m.j)) return false;
      d.khien.push(m.j); bao(p, i, `Bạn đặt khiên lên lá của ${T(p, m.j)}.`); ghi(p, vai, `${toi} đặt khiên lên lá của ${T(p, m.j)}.`); break;
    case 'soidau':
      if (!nguoiKhac(m.j)) return false;
      doi(p, og(3), o(m.j)); bao(p, i, `Bạn đổi lá Sói giữa bàn cho ${T(p, m.j)}. ${T(p, m.j)} không biết.`); d.thay[i][o(m.j)] = 'soi';
      ghi(p, vai, `${toi} đổi lá Sói giữa bàn cho ${T(p, m.j)}. ${T(p, m.j)} giờ cầm ${ten(B.nguoi[m.j].vai)}.`); break;
    case 'soitri': {
      if (!nguoiKhac(m.j)) return false;
      const v = B.nguoi[m.j].vai; bao(p, i, `${T(p, m.j)} là ${ten(v)}.`, { [o(m.j)]: v }); ghi(p, vai, `${toi} xem lá của ${T(p, m.j)}: ${ten(v)}.`); break;
    }
    case 'trituc': {
      if (!giua(m.k)) return false;
      const v = B.giua[m.k].vai; bao(p, i, `Lá giữa bàn bạn xem là ${ten(v)}.`, { [og(m.k)]: v }); ghi(p, vai, `${toi} xem một lá giữa bàn: ${ten(v)}.`); break;
    }
    case 'dieutra': {
      if (!nguoiKhac(m.j)) return false;
      const v = B.nguoi[m.j].vai, theo = laSoi(v) ? 'soi' : v === 'chandoi' ? v : null; x.xem = (x.xem || 0) + 1;
      bao(p, i, `${T(p, m.j)} là ${ten(v)}.${theo ? ` Bạn trở thành ${ten(theo)}.` : ''}`, { [o(m.j)]: v }); ghi(p, vai, `${toi} xem lá của ${T(p, m.j)}: ${ten(v)}${theo ? `, nên trở thành ${ten(theo)}` : ''}.`);
      if (theo) { laGoc(p, i).chep = theo; d.doiPhe = { ...d.doiPhe, [i]: theo }; break; }
      if (x.xem > 1) break; x.duoc = duocChon(p, i, 'dieutra'); if (!x.duoc.length) break; return true;
    }
    case 'phepdoi': {
      if (!giua(m.k)) return false;
      const v = B.giua[m.k].vai; x.k = m.k; bao(p, i, `Lá giữa bàn là ${ten(v)}. Bạn phải đổi lá này cho một người.`, { [og(m.k)]: v }); ghi(p, vai, `${toi} xem một lá giữa bàn: ${ten(v)}.`); giao(p, i, 'phepdoi2'); return true;
    }
    case 'phepdoi2': {
      if (!nguoiKhac(m.j)) return false;
      doi(p, og(x.k), o(m.j)); const v = B.nguoi[m.j].vai, minh = m.j === i; delete x.la[og(x.k)]; delete d.thay[i][og(x.k)];
      bao(p, i, minh ? `Bạn đổi lá đó cho mình. Bây giờ bạn là ${ten(v)}.` : `Bạn đổi lá đó cho ${T(p, m.j)}. ${T(p, m.j)} không biết.`, { [o(m.j)]: v }); if (minh) d.doiPhe = { ...d.doiPhe, [i]: v };
      ghi(p, vai, `${toi} đổi lá ${ten(v)} đó cho ${minh ? 'chính mình' : T(p, m.j)}.`); break;
    }
    case 'khokhao': { // người ngồi kế tiếp trong danh sách ngồi bên trái, giống bàn vẽ trên màn hình
      if (m.h !== 1 && m.h !== -1) return false;
      const ds = x.duoc.map(y => +y.slice(1)), cu = ds.map(j => B.nguoi[j]), n = ds.length; ds.forEach((_, k) => { B.nguoi[ds[(k + m.h + n) % n]] = cu[k]; }); (d.dich ||= {})[i] = { ds, h: m.h };
      const huong = m.h > 0 ? 'trái' : 'phải'; bao(p, i, `Bạn dịch lá của mọi người khác sang ${huong} một chỗ.`); ghi(p, vai, `${toi} dịch lá của mọi người khác sang ${huong} một chỗ.`); break;
    }
    case 'vachmat': {
      if (!nguoiKhac(m.j)) return false;
      const v = B.nguoi[m.j].vai, up = laSoi(v) || v === 'chandoi'; if (!up) d.lat[m.j] = v;
      bao(p, i, up ? `${T(p, m.j)} là ${ten(v)}. Lá đã úp lại, chỉ mình bạn biết.` : `Bạn lật ngửa lá của ${T(p, m.j)}: ${ten(v)}. Sáng ra cả bàn đều thấy.`, { [o(m.j)]: v }); ghi(p, vai, `${toi} lật lá của ${T(p, m.j)}: ${ten(v)}${up ? ', rồi úp lại' : ''}.`); break;
    }
    case 'gackho': {
      if (!nguoiKhac(m.j)) return false;
      const b = d.bua[m.j] = chon(buaCon(p), rng), ai = m.j === i ? 'mình' : T(p, m.j); bao(p, i, `Bạn đặt một bùa úp lên lá của ${ai}.`); ghi(p, vai, `${toi} đặt ${BUA[b]} lên lá của ${ai}.`); break;
    }
  }
  x.can = null; return true;
}
function mayLam(p, i, rng, chiBatBuoc = false) {
  for (let lan = 0; lan < 4 && p.dem.v[i].can; lan++) {
    const x = p.dem.v[i], c = x.can, kh = x.duoc.filter(y => y[0] === 'n').map(y => +y.slice(1)), gi = x.duoc.filter(y => y[0] === 'g').map(y => +y.slice(1));
    if (chiBatBuoc && !BATBUOC.includes(c)) { lam(p, i, { boQua: true }); continue; }
    if (c === 'phepdoi2') lam(p, i, { j: May.phepDoi(p, i, kh, rng) });
    else if (c === 'khokhao') lam(p, i, rng() < .3 ? { boQua: true } : { h: rng() < .5 ? 1 : -1 });
    else if (['mot', 'trom', 'linhgac', 'soidau', 'soitri', 'dieutra', 'vachmat', 'gackho'].includes(c)) lam(p, i, { j: chon(kh, rng) }, rng);
    else if (['soi1', 'say', 'trituc', 'phepdoi'].includes(c)) lam(p, i, { k: chon(gi, rng) });
    else if (c === 'tientri') lam(p, i, rng() < .8 && kh.length ? { j: chon(kh, rng) } : { ks: chon([[0, 1], [0, 2], [1, 2]], rng) });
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
  p.dem = { buoc: ['mo', ...THU_TU.filter(v => NBSAU[v] ? bo.includes('nhanban') && bo.includes(NBSAU[v]) : v === 'soi' ? bo.some(laSoi) : bo.includes(v))], k: 0, nbVai: null, nk: [], khien: [], lat: {}, bua: {}, v: {}, biet: p.nguoi.map(() => []), thay: {}, doiPhe: {} };
  vaoBuoc(p, now, rng);
}
const TIN_BUA = { soi: 'Bạn là Ma Sói.', dan: 'Bạn là Dân Làng, mất hết khả năng khác.', chandoi: 'Bạn là Kẻ Chán Đời, chỉ thắng khi chính bạn chết.', khong: 'Không có gì xảy ra.', cam: 'Bạn không được nói, chỉ được ra hiệu.', quay: 'Quay lưng lại bàn. Bạn vẫn được nói và chỉ.' };
function vaoBan(p, now, rng) {
  for (const [j, b] of Object.entries(p.dem.bua || {})) { p.dem.biet[j].push(`${BUA[b]}: ${TIN_BUA[b]}`); if (VAI[b]) p.dem.doiPhe = { ...p.dem.doiPhe, [j]: b }; } // sáng ra ai có bùa thì xem trộm bùa của mình
  Object.assign(p, { pha: 'ban', tu: now, han: now + phut(p) * 60000, san: p.nguoi.map(x => x.may) });
  // Người máy tự khai: phe Dân nói thật, phe Sói giả làm người khác.
  p.lich = p.nguoi.flatMap((x, i) => x.may ? [{ luc: now + 9000 + rng() * 25000, ...May.khai(p, i, rng) }] : []).sort((a, b) => a.luc - b.luc); // phe Dân nói thật, phe Sói bịa
}
function vaoPhieu(p, now, rng) {
  Object.assign(p, { pha: 'phieu', tu: now, han: now + GIO.dem321 + GIO.phieu, phieu: p.nguoi.map(() => null), lich: [] });
  p.nguoi.forEach((x, i) => { if (x.may) p.phieu[i] = May.bau(p, i, rng); });
}
function vaoKet(p, now) {
  for (const [j, b] of Object.entries(p.dem.bua || {})) p.ban.nguoi[j].bua = b;
  const cuoi = p.ban.nguoi.map(vaiLa), r = xetThang(cuoi, p.phieu);
  p.kq = { ...r, phieu: p.phieu, bai: p.ban.nguoi, giua: p.ban.giua, goc: p.ban.goc, cuoi, nk: p.dem.nk, khien: p.dem.khien || [] };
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
  // One Night đang giữa đêm thì chơi tiếp được, chỉ bù những thứ bản 13 mới có.
  if (!kia(p) && p.dem) { const d = p.dem; d.khien ||= []; d.lat ||= {}; d.bua ||= {}; for (const [i, x] of Object.entries(d.v || {})) x.duoc ||= x.can ? duocChon(p, +i, x.can) : []; }
}
const hetXem = (p, now, rng) => kia(p) ? kia(p).vaoNgay(p, now, rng) : vaoDem(p, now, rng);
const tatDuSan = p => p.nguoi.every((x, i) => p.san[i] || x.may || x.mat);

// Bộ có Thám Tử hoặc Phù Thủy thì lượt Kẻ Nhân Bản dài hơn, vì chép hai vai đó phải chọn hai lần. Bộ bài ai cũng biết nên không lộ gì.
const gioGoi = (p, v) => GIO[v] + (v === 'nhanban' && p.cau.bo.some(x => x === 'dieutra' || x === 'phepdoi') ? 12000 : 0);
function dungLai(p) { if (!p.dung) { p.dung = true; p.han = null; } }
// Có mạng lại thì gọi lại từ đầu lượt đang dở. Việc đã làm vẫn giữ nguyên.
function tiepTuc(p, now) {
  if (!p.dung || p.nguoi.some(x => x.mat && !x.vang)) return;
  p.dung = false; p.tu = now; p.han = now + (p.dem.doan === 'dong' ? GIO.dong : gioGoi(p, p.dem.buoc[p.dem.k]));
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
    if (!kia(p) && p.lich?.length && p.lich[0].luc <= now) { const l = p.lich.shift(), cam = biCam(p, l.i); p.the[l.i] = l.the; (p.khai ||= {})[l.i] = { the: l.the, bao: !cam && l.bao || {} }; if (!cam) p.chat.push({ i: l.i, ten: T(p, l.i), chu: l.chu }); continue; }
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
    case 'goi': if (m.s === null && x.goi) { delete x.goi; return 'all'; } if (typeof m.s !== 'string' || !MAGOI.test(m.s) || !duocGoi(p, i)) return null; x.goi = m.s; return 'all';
    case 'xa': if (!cho) return null; x.xa = !!m.xa; return 'all';
    case 'roi': if (!cho) return null; bo(p, i); return 'all';
    case 'may': return chu && cho && themMay(p) ? 'all' : null;
    case 'tap': return chu && vaoTap(p, i, now, rng) ? 'all' : null;
    case 'moi': { const j = p.nguoi.findIndex(y => y.id === m.id); if (!chu || !cho || j < 0 || j === i) return null; const y = p.nguoi[j]; if (!y.may && !y.mat) p.duoi = [...(p.duoi || []), { id: y.id, tk: y.tk, ten: y.ten }].slice(-50); /* người đang rớt mạng thì chỉ dọn chỗ, có mạng lại vẫn vào được */ bo(p, j); return 'all'; }
    case 'chovao': if (!chu || !p.duoi?.some(y => y.id === m.id)) return null; p.duoi = p.duoi.filter(y => y.id !== m.id); return 'all';
    case 'mode': if (!chu || !cho || !Object.hasOwn(TOI_DA, m.mode)) return null; p.mode = m.mode; return 'all';
    case 'nd': if (!chu || !cho) return null; ND.dat(p, m); return 'all';
    case 'cau':
      if (!chu || !cho) return null;
      if (HQ.LUOT.includes(m.luot)) { p.cau.luot = m.luot; return 'all'; }
      if (typeof m.hq === 'string') return HQ.dat(p, m.hq) ? 'all' : null;
      if (m.goiY) p.cau.tuDong = true;
      if (typeof m.nb === 'boolean') { p.cau.nb = m.nb; p.cau.tuDong = true; }
      if (typeof m.db === 'boolean') { p.cau.db = m.db; p.cau.kb = null; p.cau.tuDong = true; }
      if (p.cau.db && (m.kb === null || Object.hasOwn(KICHBAN, m.kb))) { p.cau.kb = m.kb; p.cau.tuDong = true; }
      if ([0, 1, 3, 5, 7, 10].includes(m.phut)) p.cau.phut = m.phut;
      if (Object.hasOwn(CO, m.vai) && (m.d === 1 || m.d === -1) && (p.cau.db || !DAYBREAK.includes(m.vai))) {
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
    case 'lam': return lam(p, i, m, rng) ? 'toi' : null;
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
      if (!t || !moChat(p, i) || biCam(p, i)) return null;
      p.chat.push({ i, ten: x.ten, chu: t, ...(p.g && kia(p) ? kia(p).kenh(p, i) : {}) }); if (p.pha === 'ban') May.nghe(p, i, t); if (p.chat.length > 60) p.chat.shift(); return 'all';
    }
  }
  return null;
}
// Chat chỉ có khi trong phòng có người ở xa (hoặc người máy), và khóa vào ban đêm, lúc bỏ phiếu.
// Mode khác tự quyết ai được nói lúc nào; người bị cấm vẫn thấy khung chat.
const coXa = p => p.nguoi.some(x => x.xa && !x.may);
const moChat = (p, i) => !p.tap && coXa(p) && (kia(p) && p.g ? !!kia(p).kenh(p, i) : ['cho', 'ban', 'ket'].includes(p.pha));

// Gọi bằng giọng. Người ở xa ai cũng vào được. Người ngồi ở bàn chỉ một máy (máy làm loa) nối cả bàn, hai máy cạnh nhau là hú.
const loaCua = p => { const tren = p.nguoi.filter(x => !x.may && !x.xa && !x.mat); return tren.find(x => x.id === p.chu) || tren[0]; };
const duocGoi = (p, i) => !p.tap && !p.nguoi[i].may && coXa(p) && (p.nguoi[i].xa || loaCua(p) === p.nguoi[i]);
export const trongGoi = (p, i) => !!p.nguoi[i]?.goi && duocGoi(p, i);
// Giọng của i có được tới tai j không: theo đúng luật của chat. Đêm và lúc bỏ phiếu im hẳn, kể cả bầy Sói, vì nói thành tiếng là lộ.
const nghe = (p, i, j) => {
  if (!moChat(p, i) || biCam(p, i)) return false; if (!p.g || !kia(p)) return true;
  const k = kia(p).kenh(p, i); return !k.soi && (!k.ma || kia(p).doc(p, j, { i, ma: true }));
};

// ---------- Những gì một người được thấy ----------
export function xem(p, i, now) {
  const d = p.dem, loa = loaCua(p);
  const r = {
    t: 'xem', soBan: BAN, now, ma: p.ma, pha: p.pha, toi: i, chu: p.nguoi.findIndex(x => x.id === p.chu), loa: loa ? p.nguoi.indexOf(loa) : -1, tu: p.tu, han: p.han, dung: !!p.dung, d321: GIO.dem321,
    nguoi: p.nguoi.map((x, j) => ({ id: x.id, ten: x.ten, xa: x.xa, may: x.may, ...(trongGoi(p, j) ? { goi: x.goi } : {}), mat: !!x.mat, diem: x.diem, san: !!p.san?.[j], the: p.the?.[j] ?? null, daBo: p.pha === 'phieu' && p.phieu[j] !== null })),
    cau: { ...p.cau, phutThat: phut(p) }, mode: p.mode, loi: p.pha === 'cho' ? (kia(p) ? kia(p).loi(p) : loiBo(p)) : null,
    // Người chết nói chuyện ở kênh riêng, hết ván mới lộ ra.
    chat: p.g && kia(p) ? p.chat.filter(x => kia(p).doc(p, i, x)) : p.chat, moChat: moChat(p, i) || (['ngay', 'nban', 'nbien'].includes(p.pha) && coXa(p) && !p.tap), tap: !!p.tap, toiDa: TOI_DA[p.mode], ...(p.pha === 'cho' && p.mode === 'nd' ? { can: ND.canCan(p) } : {})
  };
  if (p.g && kia(p)) { r[p.mode] = kia(p).xem(p, i); r.lucDau = r[p.mode].vai; r.tieng = p.tieng; if (r.hq?.cam || (r.nd && ['nban', 'nbien'].includes(p.pha) && r.nd.cam === i && r.nd.song[i])) r.biCam = true; if (p.pha.startsWith('n') && p.pha !== 'ngay') Object.assign(r, { d321: ND.dem321(p), tre321: ND.tre321(p) }); }
  if (p.pha === 'cho' && p.duoi?.length && p.nguoi[i].id === p.chu) r.duoi = p.duoi.slice(-2).map(({ id, ten }) => ({ id, ten })); // chủ phòng lỡ tay thì cho vào lại được
  if (duocGoi(p, i)) r.duocGoi = true;
  if (trongGoi(p, i)) r.noi = p.nguoi.filter((x, j) => j !== i && trongGoi(p, j) && nghe(p, i, j)).map(x => x.id);
  if (p.ban) { r.lucDau = p.ban.goc[i]; r.soGiua = p.ban.giua.length; }
  if (d && (p.pha !== 'dem' || d.v[i])) Object.assign(r, { khien: d.khien || [], lat: d.lat || {}, coBua: Object.keys(d.bua || {}).map(Number) }); // khiên, lá ngửa và bùa úp nằm ngay trên bàn, ai mở mắt cũng thấy
  if (biCam(p, i)) r.biCam = true;
  if (p.pha === 'dem') { r.buoc = { vai: d.buoc[d.k], doan: d.doan, k: d.k, tong: d.buoc.length }; if (d.v[i]) r.viec = d.v[i]; }
  if (d && p.pha !== 'dem') r.biet = d.biet[i];
  if (p.pha === 'phieu') r.phieuToi = p.phieu[i];
  if (p.pha === 'ket') r.kq = p.kq;
  return r;
}

// Nhiều Đêm: từng luật một, rồi cả phòng chơi thật (người bấm bừa, người máy, rớt mạng) kèm thử lộ bài.
// node test/nhieudem.mjs [số ván]
import assert from 'node:assert/strict';
import * as P from '../phong.mjs';
import * as N from '../phong-nd.mjs';
import { GIO } from '../gio.mjs';
const SO = +process.argv[2] || 900, may = s => () => ((s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), (s ^ s >>> 14) >>> 0) / 2 ** 32), lay = (a, q) => a[Math.floor(q() * a.length)];
const tk = i => (i + 'x').repeat(20).slice(0, 32); let hong = 0, dat = 0;
const thu = (ten, f) => { try { f(); dat++; } catch (e) { hong++; console.log('HỎNG', ten, '\n ', e.stack.split('\n').slice(0, 4).join('\n  ')); } };
// Bàn toàn người thật với vai chỉ định, đứng ở đầu đêm 1.
function ban(vai, cau = {}) {
  const q = may(7), p = P.tao('TEST', 0); p.mode = 'nd'; vai.forEach((_, i) => P.vao(p, { tk: tk(i), ten: 'N' + i, xa: true }, 0)); assert.equal(p.nguoi.length, vai.length);
  Object.assign(p.cau.nd, { tuDong: false, soi: 1, vai: [], ...cau }); assert(N.batDau(p, 0, q)); p.g.vai = [...vai];
  const o = { p, q, now: 0, g: p.g, lam: (i, m) => P.nhan(p, i, { t: 'lam', ...m }, o.now, q), gui: (i, t, x) => P.nhan(p, i, { t, ...x }, o.now, q), buoc: () => { o.now = P.hen(p); P.tick(p, o.now, q); }, xem: i => P.xem(p, i, o.now).nd,
    toi: f => { for (let k = 0; k < 60 && !f(); k++) o.buoc(); assert(f(), 'không tới được, đang ở ' + p.pha + ' ' + JSON.stringify(p.g.buoc[p.g.k])); },
    goi: v => o.toi(() => p.pha === 'ndem' && p.g.buoc[p.g.k] === v && p.g.doan === 'goi'), sang: () => o.toi(() => p.pha === 'nban'),
    phieu: a => { o.toi(() => p.pha === 'nban'); o.gui(0, 'bophieu'); o.now = p.tu + GIO.nd321; a.forEach((j, i) => { if (j !== null) assert(o.gui(i, 'phieu', { j }), 'phiếu ' + i); }); }, xu: a => { o.toi(() => p.pha === 'nxu'); o.now = p.tu + 5000; a.forEach((x, i) => { if (x !== null) o.gui(i, 'xu', { treo: x }); }); } };
  o.buoc(); return o;
}
const D = 'dan', S = 'soi';
thu('Sói cắn chết người, không lộ vai', () => { const o = ban([S, D, D, D, D, D]); o.goi(S); assert.equal(o.lam(1, { a: 2 }), null); assert.equal(o.lam(0, { a: 0 }), null); assert.equal(o.lam(0, { a: 2 }), 'all'); o.sang(); assert.deepEqual(o.g.song, [true, true, false, true, true, true]); const c = o.xem(1).nk.find(x => x.t === 'chet'); assert(c && !('vai' in c)); assert.equal(o.xem(1).lo[2], null); assert.equal(o.xem(2).lo[0], S); assert.equal(o.p.tieng.f, 'nd-sang-chet'); });
thu('Bật lộ vai', () => { const o = ban([S, D, D, D, D, D], { loVai: true }); o.goi(S); o.lam(0, { a: 2 }); o.sang(); assert.equal(o.xem(1).nk.find(x => x.t === 'chet').vai, D); assert.equal(o.xem(1).lo[2], D); assert.equal(o.xem(1).lo[0], null); });
thu('Bảo Vệ cứu, không giữ một người hai đêm liền', () => { const o = ban([S, 'baove', D, D, D, D], { vai: ['baove'] }); o.goi('baove'); assert(o.lam(1, { a: 2 })); assert.equal(o.lam(1, { a: 3 }), null); o.goi(S); o.lam(0, { a: 2 }); o.sang(); assert(o.g.song.every(Boolean)); assert.equal(o.p.tieng.f, 'nd-sang-yen'); o.phieu([-1, -1, -1, -1, -1, -1]); o.goi('baove'); assert.equal(o.g.dem, 2); assert(!o.xem(1).viec.duoc.includes(2)); assert.equal(o.lam(1, { a: 2 }), null); assert(o.lam(1, { a: 1 })); });
thu('Tắt tự bảo vệ', () => { const o = ban([S, 'baove', D, D, D, D], { vai: ['baove'], tuBaoVe: false }); o.goi('baove'); assert.equal(o.lam(1, { a: 1 }), null); });
thu('Tiên Tri', () => { const o = ban([S, 'tientri', D, D, D, D], { vai: ['tientri'] }); o.goi('tientri'); assert(o.lam(1, { a: 0 })); assert.deepEqual(o.xem(1).viec.tin, [{ t: 'soi', a: 0, ra: 'soi' }]); assert(!o.xem(2).viec); assert(!o.xem(2).nk.some(x => x.t === 'soi')); assert.equal(o.lam(1, { a: 2 }), null); });
thu('Phù Thủy cứu rồi độc, mỗi bình một lần', () => { const o = ban([S, 'phuthuy', D, D, D, D, D, D], { vai: ['phuthuy'] }); o.goi(S); o.lam(0, { a: 2 }); o.goi('phuthuy'); assert.equal(o.xem(1).viec.nan, 2); assert(o.lam(1, { cuu: true })); assert(o.lam(1, { a: 3 })); o.sang(); assert.equal(o.g.song.indexOf(false), 3); assert(o.g.song[2]); o.phieu([-1, -1, -1, null, -1, -1, -1, -1]); o.goi(S); o.lam(0, { a: 2 }); o.goi('phuthuy'); assert(!o.xem(1).viec.can); assert.equal(o.xem(1).viec.nan, null); assert.equal(o.lam(1, { cuu: true }), null); });
thu('Đêm đầu yên bình', () => { const o = ban([S, 'phuthuy', D, D, D, D], { vai: ['phuthuy'], demDau: false }); o.goi(S); assert.equal(o.lam(0, { a: 2 }), null); o.goi('phuthuy'); assert.equal(o.lam(1, { a: 2 }), null); o.sang(); assert(o.g.song.every(Boolean)); });
thu('Cặp đôi chết theo nhau', () => { const o = ban(['cupid', S, D, D, D, D, D], { vai: ['cupid'] }); o.goi('cupid'); assert.equal(o.lam(0, { a: 2, b: 2 }), null); assert(o.lam(0, { a: 2, b: 3 })); o.goi('capdoi'); assert.equal(o.xem(2).viec.tin[0].a, 3); assert.equal(o.xem(4).yeu, null); o.goi(S); o.lam(1, { a: 2 }); o.sang(); assert(!o.g.song[2] && !o.g.song[3]); assert.equal(o.g.nk.filter(x => x.t === 'chet')[1].vi, 'yeu'); });
thu('Cặp đôi khác phe thắng riêng', () => { const o = ban(['cupid', S, D, D, D, D], { vai: ['cupid'] }); o.goi('cupid'); o.lam(0, { a: 1, b: 2 }); o.g.song = [true, true, true, false, false, false]; o.goi(S); o.lam(1, { a: 0 }); o.toi(() => o.p.pha === 'ket'); assert.equal(o.p.kq.ketQua, 'Cặp đôi thắng'); assert.deepEqual(o.p.kq.thang, [1, 2]); });
thu('Sói bằng số Dân thì thắng', () => { const o = ban([S, D, D, D, D, D]); o.g.song = [true, true, true, false, false, false]; o.goi(S); o.lam(0, { a: 1 }); o.toi(() => o.p.pha === 'ket'); assert.equal(o.p.kq.ketQua, 'Sói thắng'); assert.deepEqual(o.p.kq.thang, [0]); });
thu('Treo cổ qua biện hộ', () => { const o = ban([S, D, D, D, D, D]); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 0, 0, 0, 2]); assert.equal(o.p.pha, 'nbien'); assert.equal(o.g.bi, 0); assert.equal(o.gui(2, 'san'), null); assert(o.gui(0, 'san')); assert.equal(o.gui(0, 'xu', { treo: false }), null); o.xu([null, null, true, true, true, false]); assert.equal(o.p.pha, 'ket'); assert.equal(o.p.kq.ketQua, 'Dân thắng'); });
thu('Được tha', () => { const o = ban([S, D, D, D, D, D]); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 3, 2, 2, 2]); o.gui(2, 'san'); o.xu([true, null, null, true, false, false]); assert(o.g.song[2]); assert.equal(o.p.pha, 'ndem'); assert.equal(o.p.tieng.f, 'nd-dem-khong'); });
thu('Hòa phiếu không ai bị treo', () => { const o = ban([S, D, D, D, D, D]); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 0, 0, 2, -1]); assert.equal(o.p.pha, 'ndem'); assert.equal(o.g.nk.findLast(x => x.t === 'khongtreo').vi, 'hoa'); });
thu('Hòa phiếu: bỏ phiếu lại một lần, chỉ trong những người vừa hòa', () => { const o = ban([S, D, D, D, D, D], { hoa: 'lai' }); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 0, 0, 2, -1]); assert.equal(o.p.pha, 'nphieu'); assert.deepEqual(o.g.lai, [0, 2]); o.now = o.p.tu + GIO.nd321; assert.equal(o.gui(3, 'phieu', { j: 4 }), null); assert.deepEqual(o.xem(3).duocChi, [0, 2]); assert.deepEqual(o.xem(0).duocChi, [2]);
  [2, null, 0, 0, 2, -1].forEach((j, i) => j !== null && o.gui(i, 'phieu', { j })); assert.equal(o.p.pha, 'ndem'); assert.equal(o.g.lai, null); });
thu('Hòa phiếu: cùng chết', () => { const o = ban([S, D, D, D, D, D, D, D], { hoa: 'chet' }); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 3, 2, 3, -1, -1, -1]); assert(!o.g.song[2] && !o.g.song[3]); assert.equal(o.p.pha, 'ndem'); });
thu('Người yêu không chỉ nhau được, biết vai nhau nếu bật', () => { for (const b of [false, true]) { const o = ban(['cupid', S, D, D, D, D, D], { vai: ['cupid'], bietVai: b }); o.goi('cupid'); o.lam(0, { a: 1, b: 2 }); o.goi('capdoi'); assert.equal(o.xem(2).yeuVai, b ? S : null); assert.equal(o.xem(3).yeuVai, null); o.goi(S); o.lam(1, { a: 3 }); o.toi(() => o.p.pha === 'nban'); o.gui(0, 'bophieu'); assert.equal(o.gui(1, 'phieu', { j: 2 }), null); assert(!o.xem(1).duocChi.includes(2)); assert(o.gui(0, 'phieu', { j: 2 })); } });
thu('Chọn treo xong sớm thì chốt lúc đọc xong câu', () => { const o = ban([S, D, D, D, D, D]); o.goi(S); o.lam(0, { a: 1 }); o.phieu([2, null, 0, 2, 2, -1]); o.toi(() => o.p.pha === 'nxu'); const t = o.p.tu; for (const i of [0, 3, 4, 5]) o.gui(i, 'xu', { treo: true }); assert(N.moc(o.p) - t <= 5000); });
thu('Thợ Săn bắn, chưa bắn thì chưa được xem bài', () => { const o = ban([S, 'thosan', D, D, D, D, D], { vai: ['thosan'] }); o.goi(S); o.lam(0, { a: 1 }); o.toi(() => o.p.pha === 'nthosan'); assert.equal(o.xem(1).lo[0], null); assert.equal(o.lam(2, { a: 0 }), null); assert.equal(o.lam(1, { a: 1 }), null); assert(o.lam(1, { a: 0 })); assert.equal(o.p.kq.ketQua, 'Dân thắng'); assert.deepEqual(o.p.kq.thang, [1, 2, 3, 4, 5, 6]); });
thu('Kênh chat', () => { const o = ban([S, S, D, D, D, D, D, D], { soi: 2 }); o.goi(S); assert(o.gui(0, 'chat', { chu: 'cắn ai' })); assert.equal(o.gui(2, 'chat', { chu: 'a' }), null); assert.equal(P.xem(o.p, 1, o.now).chat.length, 1); assert.equal(P.xem(o.p, 2, o.now).chat.length, 0); o.lam(0, { a: 2 }); o.lam(1, { a: 2 }); o.sang(); assert(o.gui(2, 'chat', { chu: 'tôi chết' })); assert.equal(P.xem(o.p, 3, o.now).chat.length, 0); assert.equal(P.xem(o.p, 2, o.now).chat.length, 2); });

// ---------- Cả phòng ----------
let lanThu = 0; const thang = {}, soDem = {};
// Đổi những điều người i không được biết, màn hình của họ phải y nguyên.
function doiBiMat(p, i, q) {
  if (N.daChet(p, i) || p.pha === 'ket') return; const s = JSON.parse(JSON.stringify(p)), g = s.g, soi = g.vai[i] === 'soi';
  const biet = new Set([i, ...(g.luat.loVai ? g.vai.map((_, j) => g.song[j] ? -1 : j) : []), ...(soi ? g.vai.map((v, j) => v === 'soi' ? j : -1) : []), ...(p.pha === 'nthosan' ? [g.ban] : []), ...(g.luat.bietVai && g.cap?.includes(i) ? g.cap : [])]);
  const kh = g.vai.map((_, j) => j).filter(j => !biet.has(j)), tri = g.nk.filter(x => x.t === 'soi' && x.i === i).map(x => x.a); // người đã soi phải giữ đúng phe, nên giữ nguyên
  const doi = kh.filter(j => !tri.includes(j)), v = doi.map(j => g.vai[j]).sort(() => q() - .5); doi.forEach((j, k) => { g.vai[j] = v[k]; });
  if (g.vai[i] !== 'cupid' && !g.cap?.includes(i) && g.cap) g.cap = kh.slice(0, 2).length === 2 ? kh.slice(0, 2) : g.cap; if (g.vai[i] !== 'baove') g.bao = 0;
  if (!soi) { g.soiChon = { 0: 1 }; if (g.vai[i] !== 'phuthuy') { g.nan = 0; g.cuuDem = !g.cuuDem; g.cuu = !g.cuu; } } else if (g.vai[i] !== 'phuthuy') { g.cuu = !g.cuu; g.docDem = 0; }
  if (p.pha === 'nphieu') g.phieu = g.phieu.map((x, j) => j === i || x === null ? x : -1); if (p.pha === 'nxu') g.xu = g.xu.map((x, j) => j === i || x === null ? x : !x);
  for (const x of g.nk) if (x.rieng && !x.rieng.includes(i)) x.a = 99; for (const x of s.chat) if (x.ma || (x.soi && (!soi || p.pha !== 'ndem'))) x.chu = 'BÍ MẬT';
  const A = JSON.stringify(P.xem(s, i, 1)), B = JSON.stringify(P.xem(p, i, 1)); let k = 0; while (A[k] === B[k] && k < A.length) k++;
  assert(A === B, `…${A.slice(k - 60, k + 60)}… khác …${B.slice(k - 60, k + 60)}… lộ cho người ${i} (${p.g.vai[i]}) ở pha ${p.pha}`); lanThu++;
}
let chiMay = 0; for (let v = 0; v < SO; v++) {
  const q = may(9e7 + v), n = 6 + v % 10, that = 1 + v % 5; let now = 1000; const p = P.tao('TEST', now);
  for (let i = 0; i < that; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: true }, now); P.nhan(p, 0, { t: 'mode', mode: 'nd' }, now, q); assert(P.xem(p, 0, now).loi);
  while (p.nguoi.length < n) assert(P.nhan(p, 0, { t: 'may' }, now, q)); for (const k of ['loVai', 'tuBaoVe', 'demDau', 'bienHo', 'bietVai']) P.nhan(p, 0, { t: 'nd', [k]: q() < .5 }, now, q); P.nhan(p, 0, { t: 'nd', hoa: lay(N.HOA, q) }, now, q);
  if (v % 4 === 0) { P.nhan(p, 0, { t: 'nd', soi: q() < .5 ? 1 : -1 }, now, q); P.nhan(p, 0, { t: 'nd', vai: lay(N.DAC_BIET, q) }, now, q); if (P.xem(p, 0, now).loi) P.nhan(p, 0, { t: 'nd', goiY: true }, now, q); }
  assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, q), 'all', P.xem(p, 0, now).loi);
  for (let b = 0; p.pha !== 'ket'; b++) {
    if (b > 9000) throw new Error('phòng kẹt ở ' + p.pha); const i = Math.floor(q() * that), h = P.xem(p, i, now).nd; if (q() < .25) doiBiMat(p, i, q);
    if (!p.dung && ['nban', 'nphieu', 'nxu'].includes(p.pha) && p.g.song.every((s, j) => !s || p.nguoi[j].may)) { const cho = N.moc(p) - p.tu; assert(cho <= { nban: 60000, nphieu: 7000, nxu: 5000 }[p.pha], 'chỉ còn người máy mà vẫn chờ ' + cho + ' ở ' + p.pha); chiMay++; }
    if (p.pha === 'xem') P.nhan(p, i, { t: 'san' }, now, q); else if (q() < .03) P.matMang(p, tk(i), now); else if (p.nguoi[i].mat && q() < .3) P.vao(p, { tk: tk(i) }, now);
    else if (h.viec?.can && q() < .7) { const w = h.viec, a = lay(w.duoc, q), b2 = lay(w.duoc.filter(j => j !== a), q); assert(P.nhan(p, i, { t: 'lam', ...(w.can === 'cupid' ? { a, b: b2 } : w.can === 'phuthuy' ? w.nan !== null && q() < .5 ? { cuu: true } : w.duoc.length && q() < .4 ? { a } : { boQua: true } : { a }) }, now, q), 'việc gửi xuống máy bị từ chối: ' + JSON.stringify(w)); }
    else if (p.pha === 'nphieu' && h.song[i]) assert(P.nhan(p, i, { t: 'phieu', j: lay([-1, ...h.duocChi], q) }, now, q)); else if (p.pha === 'nxu' && h.song[i] && h.bi !== i) P.nhan(p, i, { t: 'xu', treo: q() < .6 }, now, q);
    else { if (!h.viec?.can) for (const m of [{ a: 1 }, { cuu: true }, { a: 0, b: 1 }, { boQua: true }]) assert.equal(P.nhan(p, i, { t: 'lam', ...m }, now, q), null, 'làm khi không tới lượt'); P.nhan(p, i, { t: 'san' }, now, q); P.nhan(p, i, { t: 'chat', chu: 'x' }, now, q); if (p.pha === 'nban' && q() < .2) P.nhan(p, i, { t: 'bophieu' }, now, q); }
    const k = P.hen(p); assert(Number.isFinite(k)); now = Math.max(now + 200, Math.min(k, now + 9000)); assert.notEqual(P.tick(p, now, q), 'xoa');
  }
  const k = P.xem(p, 0, now); assert(/thắng/.test(k.kq.ketQua)); assert.equal(k.nd.lo.length, n); const N0 = n <= 7 ? '6-7' : n <= 10 ? '8-10' : '11-15'; (thang[N0] ||= {})[k.kq.ketQua] = (thang[N0][k.kq.ketQua] || 0) + 1; soDem[p.g.dem] = (soDem[p.g.dem] || 0) + 1;
  for (let i = 0; i < that; i++) P.vao(p, { tk: tk(i) }, now); P.nhan(p, p.nguoi.findIndex(x => x.id === p.chu), { t: 'vanmoi' }, now, q); assert.equal(p.pha, 'cho'); assert(!p.g);
}
console.log('Thắng:', JSON.stringify(thang), '\nSố đêm:', JSON.stringify(soDem)); if (hong) process.exit(1);
console.log(`Đạt: ${dat} luật Nhiều Đêm, ${SO} ván cả phòng, ${lanThu} lần thử lộ bài, ${chiMay} lần kiểm tra không bắt người chết chờ`);

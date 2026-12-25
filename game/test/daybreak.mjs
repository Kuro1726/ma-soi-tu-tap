// Bộ mở rộng Daybreak: từng câu trong sách luật, rồi hàng nghìn ván bấm bừa với bộ có vai mới.
import assert from 'node:assert/strict';
import * as P from '../phong.mjs';
import ON from '../../duyet-luat/one-night.js';
import { nghi } from '../nguoimay-on.mjs';
const ngau = h => () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };
const tk = i => String(i).padStart(32, '0'), T0 = Date.now(), truong = (x, s = new Set()) => { if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) { if (!Array.isArray(x)) s.add(k); truong(v, s); } return s; };
let so = 0; const thu = (ten, f) => { try { f(); so++; } catch (e) { e.message = ten + ': ' + e.message; throw e; } };

// Đặt sẵn lá: goc là lá của A, B, C...; giua là ba lá giữa.
function san(goc, giua, xa) {
  const p = P.tao('TEST', 0); goc.forEach((_, i) => P.vao(p, { tk: tk(i), ten: 'ABCDEFGHIJ'[i], xa: !!xa }, 0));
  p.cau = { ...p.cau, tuDong: false, db: true, bo: [...goc, ...giua], phut: 0 }; assert.equal(P.nhan(p, 0, { t: 'batdau' }, 0, Math.random), 'all', 'không chia bài được');
  const n = goc.length, bon = [...goc, ...giua].includes('soidau');
  p.ban = { n, nguoi: goc.map((vai, id) => ({ id, vai })), giua: [...giua, ...bon ? ['soi'] : []].map((vai, k) => ({ id: n + k, vai })), goc: [...goc] };
  goc.forEach((_, i) => P.nhan(p, i, { t: 'san' }, 0, Math.random)); return p;
}
const toi = (p, v) => { for (let g = 0; g < 90 && p.pha === 'dem' && !(p.dem.buoc[p.dem.k] === v && p.dem.doan === 'goi'); g++) P.tick(p, P.hen(p), () => 0); assert.equal(p.dem.buoc[p.dem.k], v, 'không tới bước ' + v); };
const sang = p => { for (let g = 0; g < 90 && p.pha === 'dem'; g++) P.tick(p, P.hen(p), () => 0); assert.equal(p.pha, 'ban'); };
const lam = (p, i, m) => assert(P.lam(p, i, m, () => 0), 'bị từ chối: ' + JSON.stringify(m)), khong = (p, i, m) => assert(!P.lam(p, i, m, () => 0), 'lẽ ra phải từ chối: ' + JSON.stringify(m));
const bai = p => p.ban.nguoi.map(l => l.vai).join(), G = ['dan', 'dan', 'soi'];

thu('thứ tự gọi', () => { const p = san(['nhanban', 'soidau', 'soitri', 'theosoi', 'linhgac', 'dieutra', 'vachmat'], ['gackho', 'phepdoi', 'khokhao']);
  assert.deepEqual(p.dem.buoc, ['mo', 'linhgac', 'nhanban', 'soi', 'soidau', 'soitri', 'theosoi', 'dieutra', 'phepdoi', 'khokhao', 'vachmat', 'nbvm', 'gackho', 'nbgk']); });
thu('khiên chặn chủ lá', () => { for (const v of ['trom', 'say', 'matngu']) { const p = san(['linhgac', v, 'dan', 'soi'], G); toi(p, 'linhgac'); khong(p, 0, { j: 0 }); lam(p, 0, { j: 1 }); toi(p, v); assert.equal(p.dem.v[1].can, null); assert.match(p.dem.v[1].tin.join(), /khiên/); assert.equal(bai(p), `linhgac,${v},dan,soi`); } });
thu('khiên chặn người khác', () => { let p = san(['linhgac', 'tientri', 'trom', 'gayroi', 'dan', 'soi'], G); toi(p, 'linhgac'); lam(p, 0, { j: 4 }); toi(p, 'tientri'); khong(p, 1, { j: 4 }); lam(p, 1, { j: 5 }); toi(p, 'trom'); khong(p, 2, { j: 4 }); lam(p, 2, { boQua: true }); toi(p, 'gayroi'); khong(p, 3, { a: 4, b: 5 }); lam(p, 3, { a: 0, b: 5 });
  p = san(['linhgac', 'gackho', 'vachmat', 'soi'], G); toi(p, 'linhgac'); lam(p, 0, { j: 3 }); toi(p, 'vachmat'); khong(p, 2, { j: 3 }); toi(p, 'gackho'); khong(p, 1, { j: 3 }); lam(p, 1, { j: 1 }); });
thu('Phù Thủy có khiên vẫn làm nhưng không tự đổi', () => { const p = san(['linhgac', 'phepdoi', 'dan', 'soi'], G); toi(p, 'linhgac'); lam(p, 0, { j: 1 }); toi(p, 'phepdoi'); lam(p, 1, { k: 2 }); khong(p, 1, { j: 1 }); khong(p, 1, { boQua: true }); lam(p, 1, { j: 2 }); assert.equal(bai(p), 'linhgac,phepdoi,soi,soi'); });
thu('Sói Đầu Đàn', () => { const p = san(['soidau', 'soi', 'dan', 'soingu'], ['dan', 'dan', 'trom']); toi(p, 'soi'); assert.deepEqual(Object.keys(p.dem.v), ['0', '1']); assert.match(p.dem.v[0].tin[0], /D \(Sói Ngủ\)/); toi(p, 'soidau'); khong(p, 0, { boQua: true }); khong(p, 0, { j: 1 }); khong(p, 0, { j: 3 }); lam(p, 0, { j: 2 }); assert.equal(bai(p), 'soidau,soi,soi,soingu'); assert.equal(p.ban.giua[3].vai, 'dan');
  const q = san(['soidau', 'dan', 'dan'], ['soi', 'dan', 'trom']); toi(q, 'soidau'); P.tick(q, P.hen(q), () => 0); assert.equal(q.ban.nguoi.filter(l => l.vai === 'soi').length, 1, 'hết giờ thì app đổi hộ'); });
thu('Lá Sói thứ tư chỉ có khi trong bộ có Sói Đầu Đàn', () => { assert.equal(ON.chia([...'abc'].map(() => 'dan').concat('soi', 'soitri', 'dan'), 3, Math.random).giua.length, 3); const b = ON.chia(['soidau', 'soi', 'dan', 'dan', 'dan', 'dan'], 3, Math.random); assert.equal(b.giua[3].vai, 'soi');
  const p = san(['trituc', 'say', 'tientri', 'soidau'], G); toi(p, 'tientri'); lam(p, 2, { ks: [2, 3] }); toi(p, 'trituc'); lam(p, 0, { k: 3 }); toi(p, 'say'); lam(p, 1, { k: 3 }); });
thu('Sói đơn độc vẫn được xem lá giữa', () => { const p = san(['soitri', 'dan', 'dan'], ['soi', 'soidau', 'dan']); toi(p, 'soi'); lam(p, 0, { k: 3 }); toi(p, 'soitri'); lam(p, 0, { j: 1 }); assert.match(p.dem.biet[0].at(-1), /B là Dân Làng/); });
thu('Sói Ngủ không thức, không biết đồng bọn', () => { const p = san(['soingu', 'soi', 'theosoi', 'dan'], G); toi(p, 'soi'); assert(!p.dem.v[0]); assert.equal(p.dem.v[1].can, null, 'không đơn độc thì không xem lá giữa'); toi(p, 'theosoi'); assert.match(p.dem.v[2].tin.join(), /A.*B/); sang(p); assert.equal(p.dem.biet[0].length, 0);
  const q = san(['soingu', 'dan', 'dan'], ['soi', 'dan', 'trom']); toi(q, 'soi'); assert.deepEqual(q.dem.v, {}); });
thu('Thám Tử', () => { let p = san(['dieutra', 'soingu', 'dan', 'dan'], G); toi(p, 'dieutra'); lam(p, 0, { j: 2 }); khong(p, 0, { j: 2 }); lam(p, 0, { j: 1 }); assert.equal(p.dem.v[0].can, null); assert.equal(ON.vaiLa(p.ban.nguoi[0]), 'soi');
  p = san(['dieutra', 'chandoi', 'dan', 'trom', 'soi'], G); toi(p, 'dieutra'); lam(p, 0, { j: 1 }); khong(p, 0, { j: 2 }); toi(p, 'trom'); lam(p, 3, { j: 0 }); assert.equal(ON.vaiLa(p.ban.nguoi[3]), 'chandoi', 'phe đi theo lá Thám Tử'); assert.equal(ON.vaiLa(p.ban.nguoi[0]), 'trom');
  p = san(['dieutra', 'theosoi', 'dan', 'soi'], G); toi(p, 'dieutra'); lam(p, 0, { j: 1 }); lam(p, 0, { j: 2 }); khong(p, 0, { j: 3 }); assert.equal(ON.vaiLa(p.ban.nguoi[0]), 'dieutra', 'Kẻ Theo Sói không phải Sói');
  p = san(['dieutra', 'dan', 'dan', 'soi'], G); toi(p, 'dieutra'); lam(p, 0, { j: 1 }); lam(p, 0, { boQua: true }); });
thu('Phù Thủy', () => { const p = san(['phepdoi', 'dan', 'soi'], ['trom', 'dan', 'soi']); toi(p, 'phepdoi'); lam(p, 0, { k: 0 }); khong(p, 0, { k: 1 }); lam(p, 0, { j: 0 }); assert.equal(bai(p), 'trom,dan,soi'); assert.equal(p.ban.giua[0].vai, 'phepdoi');
  const q = san(['phepdoi', 'dan', 'soi'], ['trom', 'dan', 'soi']); toi(q, 'phepdoi'); lam(q, 0, { k: 0 }); P.tick(q, P.hen(q), () => 0); assert.notEqual(q.ban.giua[0].vai, 'trom', 'xem rồi hết giờ thì app đổi hộ'); });
thu('Kẻ Khờ', () => { let p = san(['khokhao', 'soi', 'dan', 'trom', 'say'], G); toi(p, 'khokhao'); khong(p, 0, { h: 2 }); lam(p, 0, { h: 1 }); assert.equal(bai(p), 'khokhao,say,soi,dan,trom');
  p = san(['khokhao', 'soi', 'dan', 'linhgac', 'thosan'], G); toi(p, 'linhgac'); lam(p, 3, { j: 2 }); toi(p, 'khokhao'); lam(p, 0, { h: -1 }); assert.equal(bai(p), 'khokhao,linhgac,dan,thosan,soi', 'lá có khiên đứng yên'); });
thu('Người Vạch Mặt', () => { for (const [v, ngua] of [['soitri', 0], ['chandoi', 0], ['theosoi', 1], ['nhanban', 1], ['dieutra', 1], ['dan', 1]]) { const p = san(['vachmat', v, 'dan', 'soi', 'dan'], G); toi(p, 'vachmat'); lam(p, 0, { j: 1 }); sang(p); const x = P.xem(p, 2, 0); assert.deepEqual(x.lat, ngua ? { 1: v } : {}); assert.match(p.dem.biet[0].join(), new RegExp(ON.ten(v))); } });
thu('Người Gác Kho', () => { let p = san(['gackho', 'soi', 'dan', 'thosan'], G); toi(p, 'gackho'); lam(p, 0, { j: 1 }); p.dem.bua[1] = 'dan'; sang(p); assert.match(P.xem(p, 1, 0).biet.at(-1), /Bùa Dân/); assert(!JSON.stringify(P.xem(p, 0, 0)).includes('Bùa Dân'), 'Người Gác Kho không được biết bùa gì'); assert.deepEqual(P.xem(p, 2, 0).coBua, [1]);
  p = san(['gackho', 'soi', 'dan', 'thosan'], G, true); for (let k = 0; k < 40; k++) { const q = structuredClone(p); toi(q, 'gackho'); assert(P.lam(q, 0, { j: 1 }, Math.random)); assert.notEqual(q.dem.bua[1], 'quay', 'có người ở xa thì không có Bùa Quay Mặt'); }
  toi(p, 'gackho'); lam(p, 0, { j: 1 }); p.dem.bua[1] = 'cam'; sang(p); assert.equal(P.nhan(p, 1, { t: 'chat', chu: 'a' }, 0, Math.random), null, 'Bùa Câm khóa chat'); assert.equal(P.xem(p, 1, 0).biCam, true); assert(!P.xem(p, 2, 0).biCam); assert(P.nhan(p, 2, { t: 'chat', chu: 'a' }, 0, Math.random)); assert(P.nhan(p, 1, { t: 'the', vai: 'dan' }, 0, Math.random), 'vẫn nhận vai được');
  p = P.tao('TEST', 0); P.vao(p, { tk: tk(0), ten: 'A' }, 0); for (let k = 0; k < 3; k++) P.nhan(p, 0, { t: 'may' }, 0, Math.random); P.nhan(p, 0, { t: 'cau', db: true }, 0, Math.random); P.nhan(p, 0, { t: 'batdau' }, 0, Math.random); P.nhan(p, 0, { t: 'san' }, 0, Math.random); p.dem.bua[2] = 'cam'; sang(p); while (p.pha === 'ban') P.tick(p, P.hen(p), Math.random); assert.equal(p.chat.filter(x => x.i === 2).length, 0, 'người máy trúng Bùa Câm vẫn nói'); assert(p.chat.some(x => x.i === 1) && p.the[2], 'người máy khác vẫn nói, người bị câm vẫn đeo thẻ'); });
thu('bùa đè lên lá và phe đã nhập', () => { assert.equal(ON.vaiLa({ vai: 'nhanban', chep: 'soi', bua: 'dan' }), 'dan'); assert.equal(ON.vaiLa({ vai: 'thosan', bua: 'chandoi' }), 'chandoi'); for (const b of ['khong', 'cam', 'quay']) assert.equal(ON.vaiLa({ vai: 'soitri', bua: b }), 'soitri'); });
thu('Nhân Bản', () => {
  let p = san(['nhanban', 'soidau', 'dan', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); assert.equal(p.dem.v[0].can, 'soidau'); khong(p, 0, { j: 1 }); lam(p, 0, { j: 2 }); toi(p, 'soi'); assert.deepEqual(Object.keys(p.dem.v), ['0', '1']); toi(p, 'soidau'); assert.deepEqual(Object.keys(p.dem.v), ['1']);
  p = san(['nhanban', 'soingu', 'soi', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); toi(p, 'soi'); assert.deepEqual(Object.keys(p.dem.v), ['2']); assert.match(p.dem.v[2].tin[0], /A \(Sói Ngủ\), B \(Sói Ngủ\)/);
  p = san(['nhanban', 'dieutra', 'soi', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); lam(p, 0, { j: 2 }); assert.equal(ON.vaiLa(p.ban.nguoi[0]), 'soi'); toi(p, 'soi'); assert.deepEqual(Object.keys(p.dem.v), ['2'], 'thành Sói nhờ Thám Tử thì không thức cùng Sói');
  p = san(['nhanban', 'vachmat', 'soi', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); assert.equal(p.dem.v[0].can, null); toi(p, 'nbvm'); lam(p, 0, { j: 3 }); assert.deepEqual(p.dem.lat, { 3: 'dan' });
  p = san(['nhanban', 'gackho', 'soi', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); toi(p, 'gackho'); lam(p, 1, { j: 3 }); toi(p, 'nbgk'); khong(p, 0, { j: 3 }); lam(p, 0, { j: 2 }); assert.equal(new Set(Object.values(p.dem.bua)).size, 2);
  p = san(['nhanban', 'phepdoi', 'soi', 'dan'], G); toi(p, 'nhanban'); lam(p, 0, { j: 1 }); lam(p, 0, { k: 2 }); lam(p, 0, { j: 3 }); assert.equal(p.ban.nguoi[3].vai, 'soi');
  p = san(['nhanban', 'linhgac', 'soi', 'dan'], G); toi(p, 'linhgac'); lam(p, 1, { j: 3 }); toi(p, 'nhanban'); khong(p, 0, { j: 3 }); lam(p, 0, { j: 1 }); khong(p, 0, { j: 3 }); lam(p, 0, { j: 2 }); assert.deepEqual(p.dem.khien, [3, 2]); });
thu('Vệ Sĩ', () => { const x = (v, f) => ON.xetThang(v, f);
  assert.deepEqual(x(['vesi', 'dan', 'soi', 'dan', 'dan'], [1, 2, 1, 1, 2]).chet, [2], 'che người nhiều phiếu nhất thì người nhì chết'); assert.deepEqual(x(['vesi', 'dan', 'soi', 'dan'], [1, 2, 1, 1]).chet, [], 'người nhì chỉ một phiếu thì không ai chết');
  assert.deepEqual(x(['vesi', 'dan', 'soi', 'dan', 'thosan', 'dan', 'dan'], [1, 2, 1, 2, 3, 3, 1]).chet, [2, 3], 'hai người nhì bằng phiếu thì cùng chết'); assert.deepEqual(x(['vesi', 'thosan', 'soi', 'dan'], [2, 2, 1, 1]).chet, [1], 'Thợ Săn không bắn được người được che');
  assert.deepEqual(x(['vesi', 'thosan', 'soi', 'dan'], [1, 2, 1, 1]).chet, [], 'Thợ Săn được che thì không chết và không bắn'); });
thu('mọi loại Sói đều tính khi xét thắng', () => { for (const s of ['soidau', 'soitri', 'soingu']) { assert.match(ON.xetThang([s, 'dan', 'dan'], [1, 0, 0]).ketQua, /Dân thắng/); assert.match(ON.xetThang([s, 'dan', 'dan'], [1, 2, 1]).ketQua, /Sói thắng/); } assert.deepEqual(ON.xetThang(['chandoi', 'chandoi', 'soi', 'dan'], [1, 0, 0, 0]).thang, [0], 'mỗi Kẻ Chán Đời thắng riêng'); });
thu('bộ gợi ý', () => { for (const kb of [null, ...Object.keys(ON.KICHBAN)]) for (let n = 3; n <= 10; n++) { const b = ON.boDB(n, kb); assert.equal(b.length, n + 3); assert.equal(b.filter(v => ON.laSoi(v)).length, 2, `${kb} ${n}`); assert.equal(new Set(b.filter(v => v !== 'dan')).size, b.filter(v => v !== 'dan').length, `trùng vai ${kb} ${n}`); assert(b.filter(v => v === 'dan').length <= 3); } });
thu('phòng chờ', () => { const p = P.tao('TEST', 0); for (let i = 0; i < 5; i++) P.vao(p, { tk: tk(i), ten: 'x' }, 0); const cu = p.cau.bo.join(); assert.equal(P.nhan(p, 0, { t: 'cau', vai: 'soitri', d: 1 }, 0, Math.random) && p.cau.bo.includes('soitri'), false, 'chưa bật thì không thêm được vai mới');
  P.nhan(p, 0, { t: 'cau', goiY: true }, 0, Math.random); P.nhan(p, 0, { t: 'cau', db: true }, 0, Math.random); assert.deepEqual([...p.cau.bo].sort(), ON.boDB(5).sort()); P.nhan(p, 0, { t: 'cau', kb: 'dailoan' }, 0, Math.random); assert(p.cau.bo.includes('gackho')); P.nhan(p, 0, { t: 'cau', kb: '__proto__' }, 0, Math.random); assert.equal(p.cau.kb, 'dailoan'); P.nhan(p, 0, { t: 'cau', db: false }, 0, Math.random); assert.equal(p.cau.bo.join(), cu); });

// ---------- Bấm bừa ----------
const LAO = ['tk', 'giua', 'goc', 'nk', 'nghi', 'nbVai', 'ban', 'dem', 'doiPhe', 'kq', 'thay', 'trao', 'khai', 'bao', 'bua', 'dich', 'nbXem'], dem = {}, may0 = { van: 0, dan: 0, soi: 0 };
const PHAN = +(process.argv[2] || 0), TONG = +(process.argv[3] || 1); // node test/daybreak.mjs 0 4: chạy phần 0 trong 4 phần, để chạy song song
for (let s = Math.floor(6000 / TONG * PHAN); s < Math.floor(6000 / TONG * (PHAN + 1)); s++) {
  const rng = ngau(s + 9e5), n = 3 + s % 8, may = s % 4 === 0 ? n - 1 : s % 4 === 1 ? 1 : 0; let now = 1e6; const p = P.tao('TEST', now);
  for (let i = 0; i < n - may; i++) P.vao(p, { tk: tk(i), ten: 'B' + i, xa: rng() < .4 }, now); for (let i = 0; i < may; i++) P.nhan(p, 0, { t: 'may' }, now, rng);
  P.nhan(p, 0, { t: 'cau', db: true }, now, rng); const kb = [null, ...Object.keys(ON.KICHBAN)][Math.floor(s / 8) % 6]; P.nhan(p, 0, { t: 'cau', kb }, now, rng);
  if (s % 3 === 0) { let ds = ['soidau', 'soitri', 'soingu', 'soi', ...ON.DAYBREAK, 'nhanban', 'nhanban', 'nhanban', 'say', 'matngu', 'trom', 'gayroi', 'tientri', 'theosoi', 'thosan', 'chandoi', 'dan', 'dan', 'dan'].sort(() => rng() - .5); ds = [...new Set(ds)]; if (!ds.slice(0, n + 3).some(ON.laSoi)) ds.unshift('soitri'); p.cau.bo = ds.slice(0, n + 3); p.cau.tuDong = false; }
  assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, rng), 'all', 'không chia được ' + p.cau.bo); const that = p.nguoi.map((x, i) => i).filter(i => !p.nguoi[i].may), bo = [...p.cau.bo, ...p.cau.bo.includes('soidau') ? ['soi'] : []].sort().join();
  for (const i of that) P.nhan(p, i, { t: 'san' }, now, rng);
  for (let g = 0; p.pha !== 'ket'; g++) {
    assert(g < 600, 'kẹt'); assert.equal([...p.ban.nguoi, ...p.ban.giua].map(l => l.vai).sort().join(), bo, 'mất hoặc thừa lá');
    const khoa = p.pha === 'dem' ? (p.dem.khien || []).map(j => [j, p.ban.nguoi[j].id]) : [];
    for (const i of that) { const v = P.xem(p, i, now), t = truong(v); for (const k of LAO) assert(!t.has(k), `lộ ${k} lúc ${p.pha}`);
      if (p.pha === 'dem' && !p.dem.v[i]) for (const k of ['khien', 'lat', 'coBua', 'viec']) assert(!(k in v), `đang nhắm mắt mà thấy ${k}`);
      if (p.pha === 'dem' || p.pha === 'ban') { const q = structuredClone(p); q.ban.nguoi.forEach((l, j) => { if (j !== i) l.vai = 'an'; }); q.ban.giua.forEach(l => { l.vai = 'an'; }); for (const j of Object.keys(q.dem.bua || {})) q.dem.bua[j] = q.dem.bua[j] === 'cam' && +j === i ? 'cam' : 'an'; assert.deepEqual(P.xem(q, i, now), v, 'dữ liệu gửi đi phụ thuộc lá người khác'); } }
    if (p.pha === 'dem') for (const i of that) for (let l = 0; l < 4; l++) { const r = () => Math.floor(rng() * (n + 2)) - 1, truoc = p.dem.v[i]?.can, ok = P.lam(p, i, [{ j: r() }, { j: r() }, { k: Math.floor(rng() * 5) }, { ks: [r(), r()] }, { a: r(), b: r() }, { h: r() }, { boQua: true }, { j: '1' }, { h: '1' }][Math.floor(rng() * 9)], rng); if (ok) { assert(truoc); dem[truoc] = (dem[truoc] || 0) + 1; } }
    for (const [j, id] of khoa) assert.equal(p.ban.nguoi[j].id, id, 'lá có khiên bị đổi');
    if (p.pha === 'phieu') { p.nguoi.forEach((x, i) => { if (!x.may) return; const q = structuredClone(p); q.ban.goc = q.ban.goc.map((v, j) => j === i ? v : 'an'); q.ban.nguoi.forEach((l, j) => { if (j !== i) l.vai = 'an'; }); q.ban.giua.forEach(l => { l.vai = 'an'; }); for (const k of ['thay', 'biet', 'doiPhe', 'trao', 'dich']) for (const j of Object.keys(q.dem[k] || {})) if (+j !== i) delete q.dem[k][j]; for (const j of Object.keys(q.dem.bua)) q.dem.bua[j] = 'an'; if (p.ban.goc[i] !== 'nhanban') q.dem.nbVai = null; assert.deepEqual(nghi(q, i), nghi(p, i), 'người máy nhìn trộm'); });
      now += P.GIO.dem321; for (const i of that) if (p.pha === 'phieu') P.nhan(p, i, { t: 'phieu', j: (i + 1 + Math.floor(rng() * (n - 1))) % n }, now, rng); if (p.pha === 'ket') break; }
    now = Math.max(now, P.hen(p)); P.tick(p, now, rng);
  }
  const k = P.xem(p, 0, now).kq; assert.deepEqual(k.cuoi, k.bai.map(ON.vaiLa)); assert(k.ketQua); may0.van++; if (/Sói thắng/.test(k.ketQua)) may0.soi++; else if (/Dân/.test(k.ketQua)) may0.dan++;
}
for (const c of ['linhgac', 'soidau', 'soitri', 'trituc', 'dieutra', 'phepdoi', 'phepdoi2', 'khokhao', 'vachmat', 'gackho']) assert(dem[c] > 20 / TONG, 'hầu như không thử việc ' + c);
console.log(`Đạt: ${so} mục luật Daybreak, ${may0.van} ván bấm bừa (Dân ${may0.dan}, Sói ${may0.soi}), ${Date.now() - T0}ms`);

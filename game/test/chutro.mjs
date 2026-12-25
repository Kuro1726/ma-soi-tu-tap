// Máy tự chơi hàng nghìn ván với đồng hồ giả, rồi soi từng quy tắc.
import assert from 'node:assert/strict';
import * as P from '../phong.mjs';
import ON from '../../duyet-luat/one-night.js';
import { nghi } from '../nguoimay-on.mjs';

const ngau = h => () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };
const tk = i => String(i).padStart(32, '0');
const laoXao = ['tk', 'giua', 'goc', 'nk', 'nghi', 'nbVai', 'ban', 'dem', 'doiPhe', 'kq', 'thay', 'trao', 'khai', 'bao'];
// Tìm mọi tên trường trong dữ liệu gửi đi
const truong = (x, s = new Set()) => { if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) { if (!Array.isArray(x)) s.add(k); truong(v, s); } return s; };

function soiLo(p, now) {
  p.nguoi.forEach((x, i) => {
    if (x.may) return;
    const v = P.xem(p, i, now), t = truong(v);
    assert(!JSON.stringify(v).includes(tk(i).slice(0, 30)), 'lộ mã riêng');
    if (p.pha !== 'ket') for (const k of laoXao) assert(!t.has(k), `lộ ${k} lúc ${p.pha}`);
    if (p.pha === 'dem') {
      const d = p.dem, buoc = d.buoc[d.k], g = p.ban.goc[i], duoc = g === buoc || (g === 'nhanban' && (d.nbVai === buoc || (buoc === 'nbmn' && d.nbVai === 'matngu')));
      if (v.viec) assert(duoc && d.doan === 'goi', `${g} được thấy việc của ${buoc}`);
    }
    if (p.pha === 'phieu') assert(!('phieu' in v), 'lộ phiếu');
  });
}
function doiLaBiMat(p, i, now, rng) { // Đổi lá của người khác thì máy của i không được thấy gì khác
  const q = structuredClone(p), khac = [...q.ban.nguoi.keys()].filter(j => j !== i);
  const [a, b] = khac.sort(() => rng() - .5); [q.ban.nguoi[a], q.ban.nguoi[b]] = [q.ban.nguoi[b], q.ban.nguoi[a]];
  const [c] = khac; [q.ban.nguoi[c], q.ban.giua[0]] = [q.ban.giua[0], q.ban.nguoi[c]];
  assert.deepEqual(P.xem(q, i, now), P.xem(p, i, now), 'dữ liệu gửi đi phụ thuộc lá của người khác');
}

function mayKhongNhinTrom(p) { // Đổi hết lá thật của người khác thì người máy vẫn phải nghi y như cũ
  p.nguoi.forEach((x, i) => { if (!x.may) return; const q = structuredClone(p); q.ban.goc = q.ban.goc.map((v, j) => j === i ? v : 'an'); q.ban.nguoi.forEach((l, j) => { if (j !== i) l.vai = 'an'; }); q.ban.giua.forEach(l => { l.vai = 'an'; });
    for (const k of ['thay', 'biet', 'doiPhe', 'trao']) for (const j of Object.keys(q.dem[k] || {})) if (+j !== i) delete q.dem[k][j]; if (p.ban.goc[i] !== 'nhanban') q.dem.nbVai = null; q.dem.nk = []; assert.deepEqual(nghi(q, i), nghi(p, i), 'người máy nhìn trộm bài'); });
}

const thongKe = { van: 0, ngat: 0, ket: {} }, t0 = Date.now();
for (let s = 0; s < 6000; s++) {
  const rng = ngau(s), n = 3 + s % 8, may = s % 3 === 0 ? Math.min(n - 1, 1 + s % 4) : 0, rot = s % 5 === 0;
  let now = 1e6; const p = P.tao('TEST', now);
  for (let i = 0; i < n - may; i++) assert.equal(P.vao(p, { tk: tk(i), ten: 'Bạn', xa: rng() < .5 }, now), i);
  for (let i = 0; i < may; i++) assert.equal(P.nhan(p, 0, { t: 'may' }, now, rng), 'all');
  assert.equal(new Set(p.nguoi.map(x => x.ten)).size, n, 'trùng tên');
  if (s % 2) P.nhan(p, 0, { t: 'cau', nb: true }, now, rng);
  assert.equal(P.nhan(p, 1, { t: 'batdau' }, now, rng), null, 'không phải chủ phòng mà bắt đầu được');
  assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, rng), 'all');
  const boDau = [...p.cau.bo].sort().join(), nguoiThat = p.nguoi.map((x, i) => i).filter(i => !p.nguoi[i].may);
  for (const i of nguoiThat) if (p.pha === 'xem') { soiLo(p, now); P.nhan(p, i, { t: 'san' }, now, rng); }
  assert.equal(p.pha, 'dem');
  let daNgat = false, dauDem = now;
  for (let vong = 0; p.pha !== 'ket'; vong++) {
    assert(vong < 500, 'ván bị kẹt ở ' + p.pha);
    soiLo(p, now);
    const la = [...p.ban.nguoi, ...p.ban.giua];
    assert.equal(la.map(l => l.vai).sort().join(), boDau, 'mất hoặc thừa lá'); assert.equal(new Set(la.map(l => l.id)).size, n + 3);
    if (p.pha === 'dem') {
      doiLaBiMat(p, nguoiThat[Math.floor(rng() * nguoiThat.length)], now, rng);
      if (rot && !daNgat && rng() < .3) { // Rớt mạng giữa đêm: phải dừng, có lại thì chạy tiếp
        daNgat = true; thongKe.ngat++;
        const i = nguoiThat.at(-1); P.matMang(p, tk(i), now); now += P.GIO.matMang; P.tick(p, now, rng);
        if (p.pha === 'dem' && P.xem(p, 0, now).dung) {
          const k = p.dem.k; assert.equal(p.han, null); now += 40000; P.tick(p, now, rng); assert.equal(p.dem.k, k, 'đang dừng mà vẫn chạy');
          if (s % 2) P.vao(p, { tk: tk(i) }, now); else P.nhan(p, nguoiThat[0], { t: 'tiep' }, now, rng) || P.vao(p, { tk: tk(i) }, now);
          assert(!p.dung && p.han > now, 'không chạy tiếp được');
        } else P.vao(p, { tk: tk(i) }, now);
        continue;
      }
      for (const i of nguoiThat) for (let lan = 0; lan < 3; lan++) { // Bấm bừa, kể cả sai luật
        const r = () => Math.floor(rng() * (n + 2)) - 1, truoc = p.dem.v[i]?.can;
        const ok = P.lam(p, i, [{ j: r() }, { k: r() }, { ks: [r(), r()] }, { a: r(), b: r() }, { boQua: true }, { j: i }, { j: '1' }][Math.floor(rng() * 7)]);
        if (ok) assert(truoc, 'làm được khi không tới lượt');
      }
    } else if (p.pha === 'ban') {
      if (dauDem) { thongKe.demDai = Math.max(thongKe.demDai || 0, now - dauDem); dauDem = 0; }
      const i = nguoiThat[Math.floor(rng() * nguoiThat.length)];
      P.nhan(p, i, { t: 'chat', chu: ' xin  chào ' }, now, rng); P.nhan(p, i, { t: 'the', vai: 'dan' }, now, rng);
      if (rng() < .3) P.nhan(p, 0, { t: 'bophieu' }, now, rng);
    } else if (p.pha === 'phieu') {
      mayKhongNhinTrom(p);
      assert.equal(P.nhan(p, 0, { t: 'phieu', j: 0 }, now, rng), null, 'tự chỉ mình');
      assert.equal(P.nhan(p, 0, { t: 'chat', chu: 'a' }, now, rng), null, 'chat lúc bỏ phiếu');
      now += P.GIO.dem321; for (const i of nguoiThat) if (rng() < .9 && p.pha === 'phieu') P.nhan(p, i, { t: 'phieu', j: (i + 1 + Math.floor(rng() * (n - 1))) % n }, now, rng);
      if (p.pha === 'ket') break;
    }
    const h = P.hen(p); assert(Number.isFinite(h)); now = Math.max(now, h); P.tick(p, now, rng);
  }
  const k = P.xem(p, 0, now).kq, vai = k.bai.map(ON.vaiLa);
  assert.deepEqual(k.cuoi, vai); assert.deepEqual([k.chet, k.thang, k.ketQua], (r => [r.chet, r.thang, r.ketQua])(ON.xetThang(vai, k.phieu)));
  assert(k.nk.length >= p.cau.bo.filter((v, i, a) => a.indexOf(v) === i && !['dan', 'thosan', 'chandoi'].includes(v)).length, 'kể thiếu bước đêm');
  thongKe.ket[k.ketQua] = (thongKe.ket[k.ketQua] || 0) + 1; thongKe.van++;
  for (const i of nguoiThat) P.vao(p, { tk: tk(i) }, now);
  P.nhan(p, 0, { t: 'vanmoi' }, now, rng); assert.equal(p.pha, 'cho'); assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, rng), 'all', 'không chơi được ván hai');
}

// Tình huống viết tay: đặt sẵn lá rồi đi từng bước
function san(goc, giua) {
  const p = P.tao('TEST', 0); goc.forEach((_, i) => P.vao(p, { tk: tk(i), ten: 'ABCDEFGHIJ'[i] }, 0));
  p.cau = { tuDong: false, nb: false, bo: [...goc, ...giua], phut: 0 }; P.nhan(p, 0, { t: 'batdau' }, 0, Math.random);
  p.ban = { n: goc.length, nguoi: goc.map((vai, id) => ({ id, vai })), giua: giua.map((vai, k) => ({ id: goc.length + k, vai })), goc: [...goc] };
  goc.forEach((_, i) => P.nhan(p, i, { t: 'san' }, 0, Math.random)); return p;
}
const toi = (p, v) => { for (let g = 0; g < 60 && !(p.dem.buoc[p.dem.k] === v && p.dem.doan === 'goi'); g++) P.tick(p, P.hen(p), () => 0); assert.equal(p.dem.buoc[p.dem.k], v); };
let p = san(['nhanban', 'soi', 'trom', 'dan'], ['dan', 'soi', 'tientri']);
toi(p, 'nhanban'); assert(P.lam(p, 0, { j: 1 })); toi(p, 'soi');
assert.deepEqual(Object.keys(p.dem.v), ['0', '1'], 'Nhân Bản thành Sói phải thức cùng Sói'); toi(p, 'trom'); assert(P.lam(p, 2, { j: 0 }));
assert.equal(ON.vaiLa(p.ban.nguoi[2]), 'soi', 'trộm lá Nhân Bản đã thành Sói thì là phe Sói'); assert.match(p.dem.biet[2][0], /Kẻ Nhân Bản/, 'Trộm chỉ thấy mặt lá Nhân Bản');
p = san(['nhanban', 'say', 'matngu', 'soi'], ['dan', 'soi', 'tientri']);
toi(p, 'nhanban'); P.lam(p, 0, { j: 1 }); assert.equal(p.dem.v[0].can, 'say'); assert(!P.lam(p, 0, { boQua: true }), 'Kẻ Say không được bỏ qua');
P.tick(p, P.hen(p), () => 0); assert.equal(p.ban.giua[0].vai, 'nhanban', 'hết giờ thì app đổi ngẫu nhiên');
p = san(['nhanban', 'gayroi', 'matngu', 'soi'], ['dan', 'soi', 'tientri']);
toi(p, 'nhanban'); P.lam(p, 0, { j: 2 }); toi(p, 'nbmn'); assert.match(p.dem.biet[0].at(-1), /Lá của bạn bây giờ là/);
p = san(['soi', 'dan', 'dan'], ['soi', 'tientri', 'trom']); toi(p, 'soi'); assert.equal(p.dem.v[0].can, 'soi1'); assert(P.lam(p, 0, { k: 1 })); assert(!P.lam(p, 0, { k: 2 }), 'xem quá một lá');
// Người máy hiểu câu người thật gõ
p = san(['soi', 'dan', 'tientri'], ['dan', 'trom', 'soi']); p.nguoi[0].xa = true; for (let k = 0; k < 60 && p.pha === 'dem'; k++) P.tick(p, P.hen(p), Math.random); P.nhan(p, 2, { t: 'chat', chu: 'Tôi là Tiên Tri, A là sói nhé' }, 0, Math.random); assert.deepEqual(p.khai[2], { bao: { 0: 'soi' }, the: 'tientri' });
P.nhan(p, 1, { t: 'chat', chu: 'A không phải là sói' }, 0, Math.random); assert.deepEqual(p.khai[1], { bao: {} });
// Chủ phòng mất mạng thì chuyển quyền; phòng bỏ hoang thì xóa
p = P.tao('TEST', 1);[0, 1, 2].forEach(i => P.vao(p, { tk: tk(i), ten: 'x' }, 1)); P.matMang(p, tk(0), 1); P.tick(p, 1 + P.GIO.doiChu, Math.random); assert.equal(p.chu, 'p2');
assert.equal(P.tick(p, 1 + P.GIO.xoa, Math.random), 'xoa'); assert.equal(P.vao(san(['soi', 'dan', 'dan'], ['soi', 'tientri', 'trom']), { tk: tk(9) }, 0), 'dangchoi');
console.log(`Đạt: ${thongKe.van} ván, ${thongKe.ngat} lần rớt mạng giữa đêm, đêm dài nhất ${Math.round(thongKe.demDai / 1000)} giây, ${Date.now() - t0}ms`, thongKe.ket);

// Máy chủ khởi động lại giữa ván: sau mỗi bước, ghi phòng ra rồi đọc lại như Durable Object. Ván phải diễn ra y hệt ván không khởi động lại.
import assert from 'node:assert/strict'; import { serialize, deserialize } from 'node:v8'; import * as P from '../phong.mjs'; import * as ND from '../phong-nd.mjs'; import { Chay } from '../chay.mjs';
const may = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const tk = i => String(i).padStart(32, 'a'), SO = +(process.argv[2] || 60); let toNhat = 0, buoc = 0;
function lam(p, i, now, q, rng) { // một người bấm một việc hợp lệ nào đó
  const v = P.xem(p, i, now), lay = a => a[Math.floor(q() * a.length)], gui = m => P.nhan(p, i, m, now, rng);
  if (v.hq?.hoi) { const x = lay(v.hq.hoi); return gui({ t: 'chon', m: x }); }
  if (v.hq?.nuoc) { const l = lay(Object.keys(v.hq.nuoc)); if (l === undefined) return gui({ t: 'danh' }); return gui({ t: 'danh', l: +l, m: lay(v.hq.nuoc[l]) }); }
  const w = v.nd?.viec; if (w?.can) { const a = lay(w.duoc), b = lay(w.duoc.filter(j => j !== a)); return gui({ t: 'lam', ...(w.can === 'gayroi' ? (q() < .3 ? { roi: true } : { boQua: true }) : ['cupid', 'giangho'].includes(w.can) ? { a, b } : a === undefined || q() < .2 ? { boQua: true } : { a }) }); }
  const y = v.pha === 'dem' && v.viec; if (y?.can) { if (q() < .15) return gui({ t: 'lam', boQua: true }); if (y.can === 'khokhao') return gui({ t: 'lam', h: q() < .5 ? 1 : -1 }); const a = lay(y.duoc), k = +a.slice(1); if (y.can === 'gayroi') return gui({ t: 'lam', a: k, b: +lay(y.duoc.filter(x => x !== a)).slice(1) }); return gui({ t: 'lam', ...(a[0] === 'n' ? { j: k } : { k, ks: [k, (k + 1) % 3] }) }); }
  if (p.pha === 'nphieu' || p.pha === 'phieu') return gui({ t: 'phieu', j: Math.floor(q() * p.nguoi.length) }); if (p.pha === 'nxu') return gui({ t: 'xu', treo: q() < .6 });
  if (q() < .1) return gui({ t: 'chat', chu: 'câu số ' + Math.floor(q() * 99) }); return gui({ t: 'san' });
}
function choi(mode, n, that, hat, lai) {
  const rng = may(hat), q = may(hat + 1); let now = 1000, p = P.tao('TEST', now); const vet = [];
  for (let i = 0; i < that; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: i % 2 === 0 }, now); P.nhan(p, 0, { t: 'mode', mode }, now, rng); while (p.nguoi.length < n) assert(P.nhan(p, 0, { t: 'may' }, now, rng));
  if (hat % 3 === 0) { for (const k of ['qtHoa', 'bcBu', 'lqBu', 'tpMinh', 'danhHo', 'hoaVote:chet']) P.nhan(p, 0, { t: 'cau', hq: k }, now, rng); P.nhan(p, 0, { t: 'nd', soiNhieu: false, tuCuu: false, maThay: false }, now, rng); }
  if (mode === 'nd' && hat % 2) { for (let k = 0; k < 9; k++) { const v = ND.DAC_BIET[Math.floor(q() * ND.DAC_BIET.length)]; if (p.cau.nd.vai.includes(v)) continue; P.nhan(p, 0, { t: 'nd', vai: v }, now, rng); if (ND.loi(p)) P.nhan(p, 0, { t: 'nd', vai: v }, now, rng); } }
  if (mode === 'on' && hat % 2) { P.nhan(p, 0, { t: 'cau', db: true }, now, rng); P.nhan(p, 0, { t: 'cau', kb: [null, 'dailoan', 'bienhinh'][hat % 3] }, now, rng); }
  assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, rng), 'all');
  for (let b = 0; p.pha !== 'ket'; b++) {
    assert(b < 9000, 'kẹt ở ' + p.pha); lam(p, Math.floor(q() * that), now, q, rng); now = Math.max(now + 300, Math.min(P.hen(p), now + 8000)); P.tick(p, now, rng);
    if (lai) { const d = serialize(p); toNhat = Math.max(toNhat, d.length); p = deserialize(d); buoc++; } vet.push(p.pha);
  }
  return JSON.stringify([vet, p.kq, P.xem(p, 0, now)]);
}
for (const [mode, ds] of [['on', [4, 7, 10]], ['hq', [5, 7, 9]], ['nd', [6, 10, 15]]]) for (let v = 0; v < SO; v++) { const n = ds[v % 3], that = 1 + v % 4, A = choi(mode, n, that, v * 7 + 5, false), B = choi(mode, n, that, v * 7 + 5, true); assert(A === B, `${mode} ${n} người, ván ${v}: khởi động lại thì ván đi khác`); }
// Khởi động lại xong, người không quay lại phải được tính là rớt mạng.
{ const p = P.tao('TEST', Date.now()); for (let i = 0; i < 3; i++) P.vao(p, { tk: tk(i), ten: 'N' + i }, Date.now()); const c = new Chay(p, { ma: 'TEST', ds: () => [{ tk: tk(1), gui() {}, dong() {} }], luu() {}, hen() {}, xoa() {} }); c.kiemLai(); assert.deepEqual(p.nguoi.map(x => !!x.mat), [true, false, true]); }
// Phòng mở từ bản cũ: ván Hành Quyết, Nhiều Đêm đang dở về phòng chờ, cài đặt thiếu được bù; ván của bản này giữ nguyên.
for (const mode of ['hq', 'nd']) for (const cu of [true, false]) { const rng = may(9), p = P.tao('TEST', 0); for (let i = 0; i < 7; i++) P.vao(p, { tk: tk(i), ten: 'N' + i }, 0); p.mode = mode; assert.equal(P.nhan(p, 0, { t: 'batdau' }, 0, rng), 'all'); if (cu) { delete p.banLuat; delete p.cau.hq; delete p.cau.nd.chan; } P.nangCap(p); assert.equal(p.pha, cu ? 'cho' : 'xem'); assert.equal(p.nguoi.length, 7); assert(p.cau.hq && p.cau.nd.chan); P.xem(p, 0, 1); }
// Ván One Night đang giữa đêm của bản trước (chưa có khiên, bùa, danh sách chọn): chơi tiếp được tới hết.
for (let k = 0; k < 60; k++) { const rng = may(300 + k), q = may(k), p = P.tao('TEST', 0); let now = 0; for (let i = 0; i < 5; i++) P.vao(p, { tk: tk(i), ten: 'N' + i }, 0); assert.equal(P.nhan(p, 0, { t: 'batdau' }, 0, rng), 'all'); for (let i = 0; i < 5; i++) P.nhan(p, i, { t: 'san' }, 0, rng);
  for (let b = 0; b < k % 17 && p.pha === 'dem'; b++) { now = Math.max(now, P.hen(p)); P.tick(p, now, rng); } p.banLuat = 'cu'; for (const x of ['khien', 'lat', 'bua']) delete p.dem[x]; for (const x of Object.values(p.dem.v || {})) delete x.duoc; delete p.cau.db; delete p.cau.kb;
  P.nangCap(p); while (p.pha !== 'ket' && p.pha !== 'cho') { for (let i = 0; i < 5; i++) lam(p, i, now, q, rng); now = Math.max(now, P.hen(p)); P.tick(p, now, rng); } assert.equal(p.cau.db, false); }
// Ván tập: một người với bốn máy, người học là Dân, đi trước, có Vote; có người thật khác thì không cho; thoát thì máy ra hết, không tính điểm.
for (let k = 0; k < 40; k++) { const rng = may(100 + k), p = P.tao('TEST', 0); P.vao(p, { tk: tk(0), ten: 'A' }, 0); assert.equal(P.nhan(p, 0, { t: 'tap' }, 0, rng), 'all'); assert.equal(p.nguoi.length, 5); assert.equal(p.g.vai[0], 'dan'); assert.equal(p.g.luot, 0); assert(p.g.tay[0].some(l => l < 13)); assert.equal(new Set([...p.g.tay.flat(), ...p.g.bai]).size, 57);
  let now = 0, rap = 0; while (p.pha !== 'ket' && rap++ < 2000) { const h = P.hen(p); assert(Number.isFinite(h)); now = Math.max(now, h); P.tick(p, now, rng); assert(!P.xem(p, 0, now).moChat); } assert.equal(p.pha, 'ket'); assert.equal(P.vao(p, { tk: tk(1), ten: 'B' }, now), 'dangchoi');
  assert.equal(P.nhan(p, 0, { t: 'tap' }, now, rng), 'all'); assert.equal(p.pha, 'xem'); assert.equal(P.nhan(p, 0, { t: 'vanmoi' }, now, rng), 'all'); assert.equal(p.pha, 'cho'); assert.equal(p.nguoi.length, 1); assert.equal(p.nguoi[0].diem, 0); P.vao(p, { tk: tk(1), ten: 'B' }, now); assert.equal(P.nhan(p, 0, { t: 'tap' }, now, rng), null); assert.equal(P.nhan(p, 1, { t: 'tap' }, now, rng), null); }
console.log(`Đạt: ${SO * 3} ván khởi động lại sau mỗi bước (${buoc} lần) vẫn y hệt; phòng nặng nhất ${(toNhat / 1024).toFixed(0)} KB`);

// Gửi tin bậy (sai kiểu, sai số, sai lúc) vào phòng đang chơi: không được sập, không được hỏng ván, ván vẫn phải chơi tới hết.
import assert from 'node:assert/strict'; import * as P from '../phong.mjs';
const SO = +(process.argv[2] || 60), r = Math.random, lay = a => a[Math.floor(r() * a.length)], tk = i => String(i).padStart(32, 'a');
const LOAI = ['mode', 'may', 'bo', 'vai', 'duoi', 'xa', 'gio', 'luat', 'batdau', 'san', 'chon', 'danh', 'lam', 'phieu', 'xu', 'chat', 'nhan', 'the', 'them', 'dung', 'vanmoi', 've', 'loa', 'ten', 'ndvai', 'xong', 'doi', 'tiep', 'kenh', 'cau', '__proto__', 'constructor', 'toString'];
const BAY = () => lay([undefined, null, -1, 0, 1, 2, 3, 5, 99, 1.5, NaN, Infinity, '', '0', '1', 'soi', 'dailoan', 'soidau', 'hq', 'nd', 'on', '__proto__', 'constructor', 'toString', 'x'.repeat(5000), [], [0], [0, 0], [0, 1], [1, 2, 3], {}, { a: 0 }, { a: '__proto__', b: 1 }, { d: 1, a: 0 }, true, false]);
const KHOA = ['m', 'j', 'l', 'a', 'b', 'i', 'x', 'k', 'v', 'mode', 'treo', 'chu', 'boQua', 'cuu', 'doc', 'n', 'id', 'vai', 'bat', 'xa', 'ten', 'd', 'h', 'ks', 'kb', 'db', 'nb', 'goiY'];
let gui = 0; const loi = {};
for (const mode of ['on', 'hq', 'nd']) for (let v = 0; v < SO; v++) {
  let now = 1000; const p = P.tao('TEST', now); for (let i = 0; i < 4; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: i % 2 }, now);
  P.nhan(p, 0, { t: 'mode', mode }, now, r); if (v % 2) { P.nhan(p, 0, { t: 'cau', db: true }, now, r); if (v % 4 === 1) P.nhan(p, 0, { t: 'cau', kb: 'dailoan' }, now, r); } while (p.nguoi.length < 8) P.nhan(p, 0, { t: 'may' }, now, r); assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, r), 'all');
  for (let b = 0; p.pha !== 'ket' && p.pha !== 'cho'; b++) {
    assert(b < 9000, 'kẹt ở ' + p.pha);
    for (let q = 0; q < 6; q++) { const m = { t: lay(LOAI) }; for (const k of KHOA) if (r() < .3) m[k] = BAY(); const luc = p.pha; gui++;
      try { P.nhan(p, Math.floor(r() * 4), m, now, r); for (let i = 0; i < 4; i++) JSON.stringify(P.xem(p, i, now)); } catch (e) { const k = `${mode} ${luc} ${m.t}: ${e.message} ${e.stack.split('\n')[1].trim()}`; loi[k] ||= JSON.stringify(m).slice(0, 200); }
      if (p.pha === 'cho' || p.pha === 'ket') break; }
    if (p.pha === 'cho' || p.pha === 'ket') break; now = Math.max(now + 200, Math.min(P.hen(p), now + 6000));
    try { P.tick(p, now, r); } catch (e) { loi[`${mode} tick ${p.pha}: ${e.message} ${e.stack.split('\n')[1].trim()}`] ||= 'tick'; break; }
  }
  assert(JSON.stringify(p).length < 200000, 'phòng phình to');
}
assert.equal({}.a, undefined); console.log(loi); assert.equal(Object.keys(loi).length, 0, 'tin bậy làm sập'); console.log(`Đạt: ${gui} tin bậy trong ${SO * 3} ván, không sập, không kẹt`);

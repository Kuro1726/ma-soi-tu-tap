// Cuộc gọi bằng giọng, phần máy chủ: ai nói được cho ai nghe, và lời hẹn nối chỉ tới đúng người.
import assert from 'node:assert/strict'; import * as P from '../phong.mjs'; import { Chay } from '../chay.mjs';
const r = Math.random, tk = i => String(i).padStart(32, 'a'), G = i => String(i).padStart(8, 'c');
const ban = (mode, xa, n = 6) => { const p = P.tao('TEST', 1000); for (let i = 0; i < n; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: xa(i) }, 1000); P.nhan(p, 0, { t: 'mode', mode }, 1000, r); return p; };
const noi = (p, i) => (P.xem(p, i, 1000).noi || []).map(id => p.nguoi.findIndex(x => x.id === id)).join();
{ // Ngồi cả ở bàn thì không có cuộc gọi; có người ở xa thì chỉ máy loa của bàn nối được.
  let p = ban('on', () => false); assert.equal(P.nhan(p, 0, { t: 'goi', s: G(0) }, 1000, r), null);
  p = ban('on', i => i > 3); assert.equal(P.nhan(p, 0, { t: 'goi', s: G(0) }, 1000, r), 'all'); assert.equal(P.nhan(p, 1, { t: 'goi', s: G(1) }, 1000, r), null, 'hai máy cùng bàn là hú');
  P.nhan(p, 4, { t: 'goi', s: G(4) }, 1000, r); P.nhan(p, 5, { t: 'goi', s: 'bậy' }, 1000, r); assert.equal(noi(p, 0), '4'); assert.equal(noi(p, 4), '0'); assert.equal(P.xem(p, 5, 1000).noi, undefined);
  assert.equal(P.xem(p, 1, 1000).duocGoi, undefined); P.nhan(p, 4, { t: 'xa', xa: false }, 1000, r); assert.equal(noi(p, 0), '', 'về bàn thì rời cuộc gọi');
  P.nhan(p, 0, { t: 'goi', s: null }, 1000, r); assert.equal(P.xem(p, 0, 1000).noi, undefined);
}
for (const mode of ['on', 'nd', 'hq']) { // Chạy hết ván: đêm, lúc phiếu im hẳn; người chết không bao giờ tới tai người sống.
  let dem = 0, ngay = 0, ma = 0;
  for (let v = 0; v < 25; v++) {
    const p = ban(mode, () => true, 7); let now = 1000; for (let i = 0; i < 7; i++) P.nhan(p, i, { t: 'goi', s: G(i) }, now, r); assert.equal(noi(p, 0), '1,2,3,4,5,6');
    while (p.nguoi.length < 8) if (!P.nhan(p, 0, { t: 'may' }, now, r)) break; assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, r), 'all'); for (let i = 0; i < 7; i++) P.nhan(p, i, { t: 'san' }, now, r);
    for (let b = 0; p.pha !== 'ket' && b < 4000; b++) {
      for (let i = 0; i < 7; i++) {
        const x = noi(p, i), song = p.g?.song; if (!['ban', 'ngay', 'nban', 'nbien'].includes(p.pha)) { if (song && !song[i]) for (const j of x.split(',').filter(Boolean)) assert(!song[j], 'người chết nói tới tai người sống'); else { assert.equal(x, '', `${mode} ${p.pha} mà vẫn nói được`); dem++; } continue; }
        if (song && !song[i]) { ma++; for (const j of x.split(',').filter(Boolean)) assert(!song[j], 'người chết nói tới tai người sống'); } else if (x) ngay++;
      }
      now = Math.max(now + 200, Math.min(P.hen(p), now + 8000)); P.tick(p, now, r);
    }
    assert.equal(p.pha, 'ket'); assert.equal(noi(p, 0), '1,2,3,4,5,6', 'hết ván cả bàn nói lại được');
  }
  assert(dem > 50 && ngay > 50 && (mode === 'on' || ma > 20), `${mode} thử chưa đủ: ${dem} ${ngay} ${ma}`);
}
{ // Lời hẹn nối: đúng người, đúng cuộc gọi, không lưu vào phòng; rớt mạng giữ cuộc gọi, tải lại trang thì mất.
  const kn = [], mt = { ma: 'TEST', ds: () => kn, luu() {}, hen() {}, xoa() {} }, ch = new Chay(null, mt), mo = i => { const c = { tk: null, nhan: [], gui: s => c.nhan.push(JSON.parse(s)), dong() {} }; kn.push(c); return c; };
  const c = [0, 1, 2].map(mo), g = (i, m) => ch.nhan(c[i], JSON.stringify(m)); for (let i = 0; i < 3; i++) await g(i, { t: 'vao', tk: tk(i), ten: 'N' + i, xa: true, tao: !i });
  await g(0, { t: 'goi', s: G(0) }); await g(1, { t: 'goi', s: G(1) }); assert(c[0].nhan.some(m => m.t === 'ice')); const id = ch.p.nguoi.map(x => x.id), tin = i => c[i].nhan.filter(m => m.t === 'tin');
  const sd = { type: 'offer', sdp: 'x'.repeat(5000) }; await g(0, { t: 'tin', den: id[1], s: G(0), cua: G(1), n: 1, sd }); assert.equal(tin(1).length, 1); assert.equal(tin(1)[0].tu, id[0]); assert.equal(tin(0).length + tin(2).length, 0);
  await g(0, { t: 'tin', den: id[2], s: G(0), cua: G(2), sd }); await g(2, { t: 'tin', den: id[1], s: G(2), cua: G(1), sd }); await g(0, { t: 'tin', den: id[1], s: G(5), cua: G(1), sd }); await g(0, { t: 'tin', den: id[1], s: G(0), cua: G(1), sd: { type: 'bậy' } }); await g(0, { t: 'tin', den: '__proto__', s: G(0) });
  assert.equal(tin(1).length, 1); assert.equal(tin(2).length, 0); assert(!JSON.stringify(ch.p).includes('xxxx')); await ch.nhan(c[0], JSON.stringify({ t: 'chat', chu: 'y'.repeat(3000) })); assert.equal(ch.p.chat.length, 0);
  kn.splice(0, 1); await ch.roi(c[0]); c[0] = mo(0); await g(0, { t: 'vao', tk: tk(0), xa: true, goi: G(0) }); assert.equal(ch.p.nguoi[0].goi, G(0)); await g(0, { t: 'vao', tk: tk(0), xa: true }); assert.equal(ch.p.nguoi[0].goi, undefined);
}
console.log('Đạt: gọi bằng giọng, đêm im, người chết không lọt tiếng, lời hẹn nối đúng người');

// Nhật ký lỗi: ghi đủ để lần ra chỗ hỏng, không lộ vai, tên, tin nhắn, mã phòng; một tin làm hỏng thì phòng vẫn chơi tiếp.
import assert from 'node:assert/strict';
import { Chay, ghiLoi, giu, rng } from '../chay.mjs';
import * as P from '../phong.mjs';
const that = console.error, ra = []; console.error = s => ra.push(s);
const tk = k => String(k).repeat(32), kn = [1, 2, 3].map(k => ({ tk: null, tin: [], gui(s) { this.tin.push(JSON.parse(s)); }, dong() {} }));
const c = new Chay(null, { ma: 'QZXW', ds: () => kn, luu() {}, xoa() {}, hen() {} }), gui = (i, m) => { const s = JSON.stringify(m); return giu('nhan', () => c.nhan(kn[i], s), () => c.p, s); };
for (const i of [0, 1, 2]) await gui(i, { t: 'vao', tk: tk(i + 1), ten: 'Tên' + i, tao: i === 0 });
assert.equal(c.p.nguoi.length, 3);
// Cố tình làm hỏng: phần cài đặt biến mất đúng lúc có người đổi luật.
const cau = c.p.cau; c.p.cau = null; await gui(0, { t: 'cau', luot: 30, chu: 'bí mật của Tên0' });
assert.equal(ra.length, 1, 'lỗi phải được ghi đúng một lần'); const d = JSON.parse(ra[0]);
assert.equal(d.viec, 'nhan'); assert.equal(d.tin, 'cau'); assert.equal(d.pha, 'cho'); assert.equal(d.nguoi, 3); assert.equal(d.ban, P.BAN); assert.equal(d.loi, 'TypeError'); assert(d.dong.some(x => /phong\.mjs:\d+/.test(x)), 'thiếu dòng code: ' + ra[0]);
for (const x of ['Tên0', 'Tên1', 'bí mật', 'QZXW', tk(1), 'soi', '/Anhtupham', 'file:']) assert(!ra[0].includes(x), 'nhật ký lộ: ' + x);
// Sửa lại thì phòng chơi tiếp bình thường.
c.p.cau = cau; await gui(0, { t: 'batdau' }); assert.equal(c.p.pha, 'xem'); assert.equal(ra.length, 1);
// Lỗi dồn dập không làm ngập nhật ký.
for (let i = 0; i < 500; i++) ghiLoi('gio', new Error('x'), c.p); assert(ra.length <= 41, ra.length + ' dòng');
console.error = that; assert(rng() < 1); console.log('Đạt: lỗi được ghi có dòng code, không lộ vai, tên, tin nhắn, mã phòng; phòng vẫn chơi tiếp');

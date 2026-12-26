// Chống quậy phòng: chiếm hết chỗ nối, dò mã phòng, bị mời ra rồi vào lại, link giả trong góp ý.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as P from '../phong.mjs';
import { Chay } from '../chay.mjs';
import { khoaMang, nhuongCho, taoDem, TOI_DA_NOI, VAO_PHUT } from '../cong.mjs';
import { baoDiscord } from '../gopy.mjs';
// Khóa theo mạng
for (const [a, b] of [['1.2.3.4', '1.2.3.4'], [null, ''], ['2001:db8:1:2:aaaa::1', '2001:db8:1:2'], ['2001:0DB8:1:2:3:4:5:6', '2001:db8:1:2'], ['2001:db8::1', '2001:db8:0:0'], ['::1', '0:0:0:0'], ['::ffff:1.2.3.4', '::ffff:1.2.3.4']]) assert.equal(khoaMang(a), b, String(a));
// Nhường chỗ: máy im trước, máy chờ sau, người chơi không bao giờ
const tk = i => i.toString(16).padStart(32, '0'), nguoi = i => ({ tk: tk(i), luc: 0 });
assert.equal(nhuongCho([nguoi(1), { tk: null, luc: 9 }, { tk: 'cho', luc: 1 }, { tk: null, luc: 5 }]), 3); assert.equal(nhuongCho([nguoi(1), { tk: 'cho', luc: 3 }, { tk: 'cho', luc: 2 }]), 2);
assert.equal(nhuongCho(Array.from({ length: TOI_DA_NOI }, (_, i) => nguoi(i))), -1); assert.equal(nhuongCho([]), -1); assert(TOI_DA_NOI > Math.max(...Object.values(P.TOI_DA)), 'phải còn chỗ cho cả bàn nối lại');
const w = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8'), c = fs.readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'); assert(w.indexOf("'vao '") > 0 && w.indexOf("'vao '") < w.indexOf('env.ROOM.get'), 'phải đếm số lần nối trước khi mở phòng'); assert(/"DEM"/.test(c) && !/"ratelimits"/.test(c), 'bộ đếm có sẵn của Cloudflare lọt trên link thật, đừng dùng lại');
const dem = taoDem(), P0 = 6e4 * 1000; let qua = 0; for (let i = 0; i < 500; i++) qua += dem(VAO_PHUT, P0 + i); assert.equal(qua, VAO_PHUT); assert(!dem(VAO_PHUT, P0 + 59999)); assert(dem(VAO_PHUT, P0 + 60000), 'sang phút mới thì được nối lại');
// Mời ra
const ds = [], phong = new Chay(null, { ma: 'TEST', ds: () => ds, luu() {}, hen() {}, xoa() {} });
const noi = async (i, them = {}) => { const k = { tk: null, tin: [], gui(s) { this.tin.push(JSON.parse(s)); }, dong() { const j = ds.indexOf(this); if (j >= 0) ds.splice(j, 1); }, get cuoi() { return this.tin.at(-1); }, noi: m => phong.nhan(k, JSON.stringify(m)) }; ds.push(k); await k.noi({ t: 'vao', tk: tk(i), ten: 'N' + i, xa: true, ...them }); return k; };
const a = await noi(1, { tao: true }), b = await noi(2), id = ten => a.cuoi.nguoi.find(x => x.ten === ten).id;
await b.noi({ t: 'moi', id: id('N1') }); assert.equal(a.cuoi.nguoi.length, 2, 'không phải chủ phòng thì không mời ai ra được');
const idb = id('N2'); await a.noi({ t: 'moi', id: idb }); assert.equal(b.cuoi.t, 'daroi'); assert.deepEqual(a.cuoi.duoi, [{ id: idb, ten: 'N2' }]); assert(!JSON.stringify(a.tin).includes(tk(2)), 'không được lộ khóa của người bị mời ra');
const b2 = await noi(2); assert.deepEqual(b2.cuoi, { t: 'loi', ma: 'bimoi' }); assert.equal(b2.tk, null); const d = await noi(3); assert.equal(b2.cuoi.ma, 'bimoi', 'người bị mời ra không nhận tin của phòng nữa'); assert(!('duoi' in d.cuoi), 'chỉ chủ phòng thấy');
await d.noi({ t: 'chovao', id: idb }); assert.equal((await noi(2)).cuoi.ma, 'bimoi', 'người thường không cho vào lại được'); await a.noi({ t: 'chovao', id: idb }); assert.equal((await noi(2)).cuoi.t, 'xem'); assert(!('duoi' in a.cuoi));
P.matMang(phong.p, tk(3), Date.now()); await a.noi({ t: 'moi', id: id('N3') }); assert.equal((await noi(3)).cuoi.t, 'xem', 'người rớt mạng bị dọn chỗ thì vào lại được');
await a.noi({ t: 'may' }); await a.noi({ t: 'moi', id: a.cuoi.nguoi.find(x => x.may).id }); assert(!('duoi' in a.cuoi), 'người máy không cần ghi lại');
for (let i = 10; i < 90; i++) { await noi(i); await a.noi({ t: 'moi', id: id('N' + i) }); } assert.equal(phong.p.duoi.length, 50); assert.equal(a.cuoi.duoi.length, 2);
// Link giả
let ra; const goi = async (_, o) => { ra = JSON.parse(o.body).content; return { ok: true }; }, bao = chu => baoDiscord('https://discord.com/api/webhooks/1/x', { loai: 'y', chu }, goi);
for (const x of ['[xem](https://xau.com)', '\\[xem](https://xau.com)', '\\\\[xem](https://xau.com)', '[a[b]](https://xau.com)']) { await bao(x); assert(!/(?<!\\)(?:\\\\)*[[\]]/.test(ra), ra); assert(ra.includes('https://xau.com')); }
await bao('['.repeat(1000)); assert(ra.length <= 2000); await bao('Bấm nút không ăn!'); assert.equal(ra, '**Ý TƯỞNG**\nBấm nút không ăn!');
console.log('Đạt: nhường chỗ đúng người, đếm theo mạng, mời ra là ra hẳn, link giả hiện nguyên địa chỉ');

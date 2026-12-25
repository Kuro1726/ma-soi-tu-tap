// Góp ý: lọc lời gửi lên, chặn gửi từ trang khác và gửi dồn, giữ đúng hạn, lưu thật vào SQLite (cùng loại với D1).
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { soat, luu, don, nhanGopY, baoDiscord, MOI_NGAY, GIU_NGAY, DAI } from '../gopy.mjs';
const S = m => soat(JSON.stringify(m));
for (const x of [null, '', 'rác {', 'null', '[]', '5', '{"loai":"loi"}', '{"loai":"loi","chu":"   "}', '{"loai":"la","chu":"a"}', '{"loai":"loi","chu":{"a":1}}', '{"loai":["loi"],"chu":"a"}', JSON.stringify({ loai: 'loi', chu: 'a', ky: 'x'.repeat(20000) })]) assert.equal(soat(x), null, String(x).slice(0, 40));
assert.deepEqual(S({ loai: 'y', chu: '  Thêm vai  ', ky: 'máy X', ten: 'An' }), { loai: 'y', chu: 'Thêm vai', ky: '' }, 'ý tưởng thì không giữ loại máy');
assert.equal(S({ loai: 'loi', chu: 'a'.repeat(5000) }).chu.length, DAI); assert.equal(S({ loai: 'loi', chu: 'a\x1b[2J\u202eb\r\nc' }).chu, 'a [2J b\nc', 'chữ điều khiển phải bị bỏ');
// Giả lớp D1 trên SQLite thật.
const d = new DatabaseSync(':memory:'), db = {
  prepare(sql) { const c = { sql, a: [], bind(...a) { return { ...c, a }; } }; return c; },
  async batch(ds) { return ds.map(c => { const s = d.prepare(c.sql), so = /\?1/.test(c.sql); const r = so ? s.run(Object.fromEntries(c.a.map((x, i) => [`?${i + 1}`, x]))) : s.run(...c.a); return { meta: { changes: Number(r.changes) } }; }); }
};
const NGAY = 864e5, now = 1.8e12, dem = () => d.prepare('SELECT COUNT(*) n FROM gopy').get().n;
assert(await luu(db, S({ loai: 'loi', chu: "x'); DROP TABLE gopy;--", ky: 'Bản 15' }), now)); assert.equal(d.prepare('SELECT chu FROM gopy').get().chu, "x'); DROP TABLE gopy;--");
for (let i = 1; i < MOI_NGAY; i++) assert(await luu(db, S({ loai: 'y', chu: 'a' }), now + i)); assert.equal(await luu(db, S({ loai: 'y', chu: 'quá' }), now + 999), false, 'phải chặn khi đã đầy trong ngày');
assert.equal(dem(), MOI_NGAY); assert(await luu(db, S({ loai: 'y', chu: 'mai' }), now + NGAY + 999)); await don(db, now + GIU_NGAY * NGAY + 500); assert.equal(dem(), 1, 'quá 90 ngày phải xóa, chưa quá thì giữ');
// Cửa nhận.
let nhan = [], loi = 0, cho = true; const hoi = async (m, { goc = 'https://a.b', method = 'POST', hong } = {}) => (await nhanGopY(new Request('https://a.b/gopy', { method, headers: goc ? { Origin: goc } : {}, ...(method === 'POST' ? { body: JSON.stringify(m) } : {}) }), { cat: async g => { if (hong) throw new Error('x'); nhan.push(g); return true; }, chan: async () => cho, hong: () => loi++ })).status;
const g = { loai: 'loi', chu: 'hỏng', ky: 'Bản 15' };
assert.equal(await hoi(g), 200); assert.equal(await hoi(g, { goc: 'https://xau.com' }), 400); assert.equal(await hoi(g, { goc: null }), 400); assert.equal(await hoi(0, { method: 'GET' }), 405); assert.equal(await hoi({ loai: 'loi' }), 400);
cho = false; assert.equal(await hoi(g), 429); cho = true; assert.equal(await hoi(g, { hong: 1 }), 500); assert.equal(loi, 1); assert.equal(nhan.length, 1);
// Báo qua Discord: chỉ lời góp ý, không phần kỹ thuật, không réo cả kênh, lỗi không lộ địa chỉ bí mật.
const DC = 'https://discord.com/api/webhooks/1/bimat'; let gui = null; const goi = async (u, o) => { gui = { u, b: JSON.parse(o.body) }; return { ok: true }; };
assert.equal(await baoDiscord(undefined, g, goi), false); assert.equal(gui, null); assert(await baoDiscord(DC, { loai: 'loi', chu: '@everyone hỏng', ky: 'Bản 15 máy X' }, goi)); assert.equal(gui.u, DC); assert.equal(gui.b.content, '**BÁO LỖI**\n@everyone hỏng'); assert.deepEqual(gui.b.allowed_mentions, { parse: [] });
for (const [dia, f] of [['https://xau.com/api/webhooks/1/bimat', goi], [DC, async () => ({ ok: false, status: 404 })], [DC, async u => { throw new Error(u); }]]) await assert.rejects(baoDiscord(dia, g, f), e => !/bimat/.test(e.stack));
console.log('Đạt: góp ý lọc sạch, chặn trang khác và gửi dồn, đầy ngày thì dừng, quá 90 ngày thì xóa');

// Góp ý, báo lỗi. Lưu trong D1 của Cloudflare, không lưu tên, vai, mã phòng hay địa chỉ mạng của người gửi.
export const GIU_NGAY = 90, MOI_NGAY = 300, DAI = 1000, TO = 16000;
const LOAI = ['loi', 'y', 'khac'], NGAY = 864e5;
const sach = (s, n) => typeof s === 'string' ? s.replace(/\r\n?/g, '\n').replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n) : '';

// Lời người chơi gửi lên -> bản ghi sạch, hoặc null nếu không nhận được.
export function soat(raw) {
  if (typeof raw !== 'string' || raw.length > TO) return null;
  let m; try { m = JSON.parse(raw); } catch { return null; }
  if (!m || typeof m !== 'object' || !LOAI.includes(m.loai)) return null;
  const chu = sach(m.chu, DAI); if (!chu) return null;
  return { loai: m.loai, chu, ky: m.loai === 'loi' ? sach(m.ky, 5000) : '' };
}

const BANG = 'CREATE TABLE IF NOT EXISTS gopy (id INTEGER PRIMARY KEY, luc INTEGER NOT NULL, loai TEXT NOT NULL, chu TEXT NOT NULL, ky TEXT NOT NULL)';
const xoaCu = (db, now) => db.prepare('DELETE FROM gopy WHERE luc < ?').bind(now - GIU_NGAY * NGAY);
// false: hôm nay đã nhận đủ, chặn người gửi rác làm đầy chỗ chứa.
export async function luu(db, g, now) {
  const r = await db.batch([db.prepare(BANG), xoaCu(db, now),
    db.prepare('INSERT INTO gopy (luc, loai, chu, ky) SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM gopy WHERE luc > ?5) < ?6').bind(now, g.loai, g.chu, g.ky, now - NGAY, MOI_NGAY)]);
  return r[2].meta.changes > 0;
}
export const don = (db, now) => db.batch([db.prepare(BANG), xoaCu(db, now)]);

// Nhắn lời góp ý vào kênh Discord của người làm game. Không gửi phần kỹ thuật. dia: địa chỉ webhook, là khóa bí mật DISCORD_GOPY; chưa đặt thì thôi.
// Chặn @everyone và ảnh xem trước, vì chữ là của người lạ gõ vào.
// [chữ](link) thì Discord giấu mất địa chỉ thật, nên thêm dấu \ để hiện nguyên cả link cho người đọc thấy.
const lo = s => s.replace(/[\\[\]]/g, '\\$&');
const TEN = { loi: 'BÁO LỖI', y: 'Ý TƯỞNG', khac: 'GÓP Ý' };
export async function baoDiscord(dia, g, goi = fetch) {
  if (!dia) return false; if (!/^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/webhooks\//.test(dia)) throw new Error('DISCORD_GOPY sai dạng');
  let r; try { r = await goi(dia.trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: `**${TEN[g.loai]}**\n${lo(g.chu)}`.slice(0, 2000), allowed_mentions: { parse: [] }, flags: 4 }), signal: AbortSignal.timeout(5000) }); } catch { throw new Error('Không gọi được Discord'); } // lỗi gốc có thể chứa địa chỉ bí mật
  if (!r.ok) throw new Error('Discord trả ' + r.status); return true;
}

// cat(g): lưu một góp ý, trả false khi đã đầy. chan(): false khi máy này gửi dồn dập.
export async function nhanGopY(req, { cat, chan, hong }) {
  const tra = (status, ma) => new Response(JSON.stringify(ma ? { ma } : { ok: true }), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  if (req.method !== 'POST') return tra(405, 'sai');
  if (req.headers.get('Origin') !== new URL(req.url).origin || +req.headers.get('Content-Length') > TO * 4) return tra(400, 'sai');
  try {
    if (!await chan()) return tra(429, 'nhanh');
    const g = soat(await req.text()); if (!g) return tra(400, 'sai');
    return await cat(g) ? tra(200) : tra(429, 'day');
  } catch (e) { hong(e); return tra(500, 'hong'); }
}

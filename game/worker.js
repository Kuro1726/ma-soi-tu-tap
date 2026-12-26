// Bản chạy trên Cloudflare: Worker phục vụ file tĩnh, mỗi phòng là một Durable Object giữ toàn bộ bí mật.
import { DurableObject } from 'cloudflare:workers';
import { Chay, MA, ghiLoi, giu } from './chay.mjs';
import { traDoan } from './doan.mjs';
import { TOI_DA_NOI, VAO_PHUT, GOPY_PHUT, khoaMang, nhuongCho, taoDem } from './cong.mjs';
import { nhanGopY, luu, don, baoDiscord } from './gopy.mjs';

// Đếm số lần gõ cửa của một mạng. Không dùng bộ đếm "ratelimits" có sẵn của Cloudflare: thử trên link thật (12/2026) thì mỗi đường nối mới lại đếm từ đầu, 530 lần nối trong 45 giây không bị chặn lần nào.
// Mỗi mạng một Durable Object, chỉ nhớ trong bộ nhớ, không ghi địa chỉ xuống đĩa. Bộ đếm hỏng thì cho qua, đừng để cả bàn không vào được.
export class Dem extends DurableObject { dem = taoDem(); go(toiDa) { return this.dem(toiDa, Date.now()); } }
async function choQua(env, viec, req, toiDa) { try { return await env.DEM.get(env.DEM.idFromName(viec + khoaMang(req.headers.get('CF-Connecting-IP')))).go(toiDa); } catch (e) { ghiLoi('dem', e); return true; } }

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // Địa chỉ mạng chỉ dùng để đếm số lần gửi trong một phút, không lưu lại.
    if (url.pathname === '/gopy') return nhanGopY(req, { cat: async g => { const co = await luu(env.GOPY, g, Date.now()); if (co) ctx.waitUntil(giu('discord', () => baoDiscord(env.DISCORD_GOPY, g))); return co; }, chan: () => choQua(env, 'gopy ', req, GOPY_PHUT), hong: e => ghiLoi('gopy', e) });
    if (url.pathname !== '/ws') return traDoan(req, r => env.ASSETS.fetch(r));
    const ma = (url.searchParams.get('p') || '').toUpperCase();
    if (req.headers.get('Upgrade') !== 'websocket' || req.headers.get('Origin') !== url.origin || !MA.test(ma)) return new Response('Bad request', { status: 400 });
    if (!await choQua(env, 'vao ', req, VAO_PHUT)) return new Response('Too many requests', { status: 429 }); // chặn dò mã phòng
    return env.ROOM.get(env.ROOM.idFromName(ma)).fetch(req);
  },
  async scheduled(_, env) { await giu('don', () => don(env.GOPY, Date.now())); } // mỗi ngày xóa góp ý quá hạn
};

const boc = ws => ({
  get tk() { return ws.deserializeAttachment()?.tk || null; }, set tk(tk) { ws.serializeAttachment({ ...ws.deserializeAttachment(), tk }); },
  gui(s) { try { ws.send(s); } catch {} }, dong(code, why) { try { ws.close(code, why); } catch {} }, ws
});
// Mạng điện thoại hay chặn hai máy nối thẳng nhau, lúc đó tiếng phải đi vòng qua máy trung gian của Cloudflare.
// Chưa đặt hai khóa TURN_KEY_ID và TURN_KEY_API_TOKEN thì chỉ nối thẳng.
async function ice(env) {
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return null;
  const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, { method: 'POST', headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' }, body: '{"ttl":21600}', signal: AbortSignal.timeout(3000) });
  return r.ok ? (await r.json()).iceServers : null;
}
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => { this.p = await ctx.storage.get('phong'); });
  }
  chay(ma) {
    const s = this.ctx.storage; if (this.c) return this.c;
    this.c = new Chay(this.p, {
      ma: ma || this.p?.ma, ice: () => ice(this.env), ds: () => this.ctx.getWebSockets().filter(w => w.readyState === 1).map(boc),
      luu: p => s.put('phong', p), hen: luc => this.hen(luc), xoa: () => { clearTimeout(this.gio); this.c = null; this.p = null; s.deleteAll(); }
    });
    this.c.kiemLai(); return this.c;
  }
  // Alarm của Cloudflare có lúc gọi trễ gần một phút (đo được 50 giây), nên trong ván dùng đồng hồ thường.
  // Alarm vẫn đặt để phòng khi máy chủ khởi động lại. Chờ lâu hơn 15 phút thì chỉ dùng alarm, cho phòng được ngủ.
  hen(luc) {
    this.ctx.storage.setAlarm(luc); clearTimeout(this.gio); const cho = luc - Date.now();
    if (cho < 15 * 60e3) this.gio = setTimeout(() => giu('gio', () => this.c?.tick(), () => this.c?.p), Math.max(0, cho) + 5);
  }
  async fetch(req) {
    const mo = this.ctx.getWebSockets().filter(w => w.readyState === 1);
    if (mo.length >= TOI_DA_NOI) { const k = nhuongCho(mo.map(w => w.deserializeAttachment() || {})); if (k < 0) return new Response(null, { status: 429 }); mo[k].close(4008, 'nhuong'); }
    try { this.chay(new URL(req.url).searchParams.get('p').toUpperCase()); } catch (e) { ghiLoi('mo', e, this.c?.p || this.p); throw e; }
    const [client, ws] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(ws); ws.serializeAttachment({ tk: null, luc: Date.now() });
    return new Response(null, { status: 101, webSocket: client });
  }
  sach(ws) { // Tối đa 40 tin mỗi 5 giây một máy
    const a = ws.deserializeAttachment() || {}, now = Date.now();
    if (now - (a.tu || 0) > 5000) { a.tu = now; a.dem = 0; }
    a.dem++; ws.serializeAttachment(a); return a.dem <= 40;
  }
  async webSocketMessage(ws, m) { if (this.sach(ws)) await giu('nhan', () => this.chay().nhan(boc(ws), m), () => this.c?.p, m); }
  async webSocketClose(ws) { await giu('roi', () => this.chay().roi(boc(ws)), () => this.c?.p); }
  async webSocketError(ws) { await giu('roi', () => this.chay().roi(boc(ws)), () => this.c?.p); }
  async alarm() { try { await this.chay().tick(); } catch (e) { ghiLoi('alarm', e, this.c?.p); throw e; } } // ném tiếp để Cloudflare tự gọi lại
}

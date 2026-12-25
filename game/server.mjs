// Máy chủ chạy trên máy: phục vụ file game và giữ các phòng. Không cần cài thư viện.
// Bản đưa lên mạng dùng worker.js, cùng một chủ trò (phong.mjs).
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Chay, MA, giu, ghiLoi } from './chay.mjs';
import { nhanGopY } from './gopy.mjs';
import { GIO } from './phong.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const PORT = Number(process.env.PORT || 8095);
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json' };
// Chỉ dùng khi kiểm tra: NHANH=4 cho đêm chạy nhanh gấp bốn.
if (Number(process.env.NHANH) > 1) for (const k of Object.keys(GIO)) if (!['matMang', 'doiChu', 'roiPhong', 'xoa', 'xem', 'hqRot', 'toi'].includes(k)) GIO[k] /= Number(process.env.NHANH);
const MAX = 16384, phong = new Map(); // mã phòng -> { chay, kn: Set, giờ }

const server = http.createServer((req, res) => {
  let p; try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
  if (p.endsWith('/')) p += 'index.html'; else if (p === '/gioi-thieu' || p === '/rieng-tu') p += '.html';
  if (p === '/gopy') { gopY(req, res); return; }
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
  const cham = file.endsWith('.webp') ? +process.env.CHAMHINH || 0 : 0; // CHAMHINH=3000: giả mạng chậm, hình tới trễ
  setTimeout(() => fs.readFile(file, (e, d) => {
    if (e) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Không tìm thấy'); return; }
    const k = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || ''), tu = k && +k[1], den = k && Math.min(k[2] ? +k[2] : Infinity, d.length - 1); // video: trả từng đoạn để tua được
    if (k && tu <= den) { res.writeHead(206, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Content-Range': `bytes ${tu}-${den}/${d.length}`, 'Cache-Control': 'no-cache' }).end(d.subarray(tu, den + 1)); return; }
    res.writeHead(200, { 'Accept-Ranges': 'bytes', 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(d);
  }), cham);
});
// Chạy trên máy thì góp ý in ra cửa sổ này, không lưu. GOPYHONG=1: giả máy chủ hỏng.
async function gopY(req, res) {
  const kh = []; let n = 0; for await (const d of req) { if ((n += d.length) > MAX * 4) { res.writeHead(413).end(); req.destroy(); return; } kh.push(d); }
  const r = await nhanGopY(new Request(`http://${req.headers.host}/gopy`, { method: req.method, headers: { Origin: req.headers.origin || '' }, ...(req.method === 'POST' ? { body: Buffer.concat(kh) } : {}) }), {
    cat: g => { if (process.env.GOPYHONG) throw new Error('giả hỏng'); console.log(`\nGóp ý (${g.loai}): ${g.chu}${g.ky ? '\n' + g.ky : ''}`); return true; }, chan: () => true, hong: e => ghiLoi('gopy', e) });
  res.writeHead(r.status, { 'Content-Type': 'application/json' }).end(await r.text());
}
function moPhong(ma) {
  let r = phong.get(ma); if (r) return r;
  r = { kn: new Set(), gio: null };
  r.chay = new Chay(null, {
    ma, ds: () => [...r.kn], luu() {}, xoa() { clearTimeout(r.gio); phong.delete(ma); },
    hen(luc) { clearTimeout(r.gio); r.gio = setTimeout(() => giu('gio', () => r.chay.tick(), () => r.chay.p), Math.max(0, Math.min(luc - Date.now(), 2 ** 31 - 1))); }
  });
  phong.set(ma, r); return r;
}
function khung(op, d) {
  const n = d.length, h = n < 126 ? Buffer.from([0x80 | op, n]) : n < 65536 ? Buffer.from([0x80 | op, 126, n >> 8, n & 255]) : null;
  if (!h) { const x = Buffer.alloc(10); x[0] = 0x80 | op; x[1] = 127; x.writeBigUInt64BE(BigInt(n), 2); return Buffer.concat([x, d]); }
  return Buffer.concat([h, d]);
}
server.on('upgrade', (req, sock) => {
  const url = new URL(req.url, 'http://x'), ma = (url.searchParams.get('p') || '').toUpperCase(), key = req.headers['sec-websocket-key'];
  let goc = ''; try { goc = new URL(req.headers.origin).host; } catch {}
  if (url.pathname !== '/ws' || !key || !MA.test(ma) || goc !== req.headers.host) { sock.end('HTTP/1.1 400 Bad Request\r\n\r\n'); return; }
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64') + '\r\n\r\n');
  sock.setNoDelay(true);
  const r = moPhong(ma);
  const c = { tk: null, song: Date.now(), gui: s => sock.writable && sock.write(khung(1, Buffer.from(s))), dong(code, why) { r.kn.delete(c); if (sock.writable) sock.end(khung(8, Buffer.concat([Buffer.from([code >> 8, code & 255]), Buffer.from(why)]))); } };
  r.kn.add(c);
  let buf = Buffer.alloc(0), dem = 0;
  const gio = setInterval(() => { dem = 0; if (Date.now() - c.song > 20000) sock.destroy(); }, 5000);
  sock.on('data', d => {
    c.song = Date.now(); buf = Buffer.concat([buf, d]);
    while (buf.length >= 6) {
      const op = buf[0] & 15; let n = buf[1] & 127, o = 2;
      if (!(buf[1] & 128) || n === 127) { sock.destroy(); return; }
      if (n === 126) { if (buf.length < 8) return; n = buf.readUInt16BE(2); o = 4; }
      if (n > MAX) { sock.destroy(); return; }
      if (buf.length < o + 4 + n) return;
      const mask = buf.subarray(o, o + 4), data = Buffer.from(buf.subarray(o + 4, o + 4 + n));
      for (let i = 0; i < n; i++) data[i] ^= mask[i & 3];
      buf = buf.subarray(o + 4 + n);
      if (op === 8) { sock.end(khung(8, data.subarray(0, 2))); return; }
      if (op === 9) { sock.write(khung(10, data)); continue; }
      if (op !== 1) continue;
      const s = data.toString();
      if (s === 'ping') c.gui('pong'); else if (++dem <= 40) giu('nhan', () => r.chay.nhan(c, s), () => r.chay.p, s);
    }
  });
  sock.on('error', () => {});
  sock.on('close', () => { clearInterval(gio); r.kn.delete(c); giu('roi', () => r.chay.roi(c), () => r.chay.p); if (!r.kn.size && !r.chay.p) phong.delete(ma); });
});
server.listen(PORT, () => {
  console.log(`Wolf Hour: http://localhost:${PORT}`);
  for (const [ten, ds] of Object.entries(os.networkInterfaces())) for (const a of ds) if (a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254') && !/vEthernet|WSL/i.test(ten)) console.log(`Máy khác cùng Wi-Fi: http://${a.address}:${PORT}`);
});

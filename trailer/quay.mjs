// Xuất trailer: nhiều Chrome ẩn cùng vẽ từng khung hình, rồi FFmpeg ghép với tiếng.
// node trailer/quay.mjs <thư mục tạm> <file tiếng .wav> <file ra .mp4>        xuất cả phim
// node trailer/quay.mjs <thư mục tạm> anh 1.2,5.5,7                          chỉ chụp vài giây để xem
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAI, FPS } from './moc.mjs';
const [, , tam, tieng, them] = process.argv, GOC = fileURLToPath(new URL('..', import.meta.url)), KH = path.join(tam, 'khung');
fs.mkdirSync(KH, { recursive: true });
const CANH = process.env.CANH || path.join(tam, '..', 'q'); // thư mục cảnh quay do quay-on, quay-nd, quay-hq làm ra
const KIEU = { '.jpg': 'image/jpeg', '.json': 'application/json', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.webp': 'image/webp' };
const sv = http.createServer((q, r) => { const u = path.normalize(decodeURIComponent(q.url.split('?')[0])), f = /^[\\/]canh[\\/]/.test(u) ? path.join(CANH, u.slice(6)) : path.join(GOC, u); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': KIEU[path.extname(f)] || 'application/octet-stream' }); r.end(d || ''); }); }).listen(0, '127.0.0.1');
await new Promise(r => sv.once('listening', r));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f)), W = ms => new Promise(r => setTimeout(r, ms));
const chiAnh = tieng === 'anh', ds = chiAnh ? them.split(',').map(x => Math.round(+x * FPS)) : Array.from({ length: Math.round(DAI * FPS) }, (_, i) => i), SO = Math.min(chiAnh ? 5 : 9, ds.length);
let ke = 0; const t0 = Date.now();
async function tho(k) {
  const cong = 9400 + k, hs = path.join(tam, 'ho-so-' + k), cr = spawn(exe, ['--headless=new', '--mute-audio', '--remote-debugging-port=' + cong, '--user-data-dir=' + hs, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  try {
    let t; for (let i = 0; i < 100 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${cong}/json`)).json()).find(x => x.type === 'page'); } catch {} if (!t) await W(150); }
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const cho = {}, loi = [];
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) cho[d.id](d.result || d); else if (d.method === 'Runtime.exceptionThrown') loi.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
    const goi = (method, params = {}) => new Promise(r => { cho[++id] = r; ws.send(JSON.stringify({ id, method, params })); }), js = async e => { const r = await goi('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'lỗi vẽ'); return r.result?.value; };
    await goi('Runtime.enable'); await goi('Page.navigate', { url: `http://127.0.0.1:${sv.address().port}/trailer/index.html?quay` });
    for (let i = 0; i < 300 && !(await js('window.sanSang===true')); i++) { if (loi.length) throw new Error(loi[0]); await W(150); }
    while (ke < ds.length) { const i = ds[ke++]; fs.writeFileSync(path.join(KH, `${chiAnh ? 'x' : 'k'}${String(i).padStart(5, '0')}.jpg`), Buffer.from(await js(`jpg(${i})`), 'base64')); }
  } finally { cr.kill(); }
}
try {
  await Promise.all(Array.from({ length: SO }, (_, k) => tho(k))); console.log(`Vẽ xong ${ds.length} khung trong ${((Date.now() - t0) / 1000).toFixed(0)} giây`);
  if (!chiAnh) { const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', FPS, '-i', path.join(KH, 'k%05d.jpg'), '-i', tieng, '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', them]); if (r.status) throw new Error(String(r.stderr)); console.log('Xong', them, (fs.statSync(them).size / 1e6).toFixed(1) + ' MB'); }
} catch (e) { console.log('HỎNG', e.message); process.exitCode = 1; }
sv.close(); setTimeout(() => process.exit(), 300);

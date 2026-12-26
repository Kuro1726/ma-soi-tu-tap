// Dàn diễn viên: mỗi người một Chrome ẩn, bấm như người thật và quay lại màn hình. Dùng cho quay-nd.mjs và quay-hq.mjs.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const GAME = fileURLToPath(new URL('../game/', import.meta.url)), exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
export const W = ms => new Promise(r => setTimeout(r, ms));
export const doi = async (f, ten, ms = 40000) => { const t = Date.now(); while (!(await f())) { if (Date.now() - t > ms) throw new Error('chờ quá lâu: ' + ten); await W(60); } };
const dang = [], MAY = []; export const chupHet = async tam => { for (const c of MAY) await c.chup(path.join(tam, 'hong-' + c.ten + '.png')).catch(() => {}); }; export const dong = () => { for (const x of dang) x.kill(); };
export async function maychu(port, env) { const s = spawn(process.execPath, ['--import', new URL('./chia-san.mjs', import.meta.url).href, path.join(GAME, 'server.mjs')], { env: { ...process.env, PORT: port, ...env }, stdio: ['ignore', 'pipe', 'inherit'] }); dang.push(s); await new Promise(r => s.stdout.once('data', r)); return `http://localhost:${port}`; }
// ten: tên file quay. may: 'dt' (điện thoại) hay 'lt' (laptop).
// CHI=h-linh,h-nam: chỉ quay mấy máy này, càng ít máy quay cùng lúc thì hình càng mượt.
export async function dienVien(tam, ra, cong, goc, ten, may = 'dt', ma = '') {
  const lt = may === 'lt', w = lt ? 1280 : 390, h = lt ? 800 : 780, dpr = lt ? 1.5 : 3, hs = path.join(tam, 'dv-' + cong), cr = spawn(exe, ['--headless=new', '--mute-audio', '--hide-scrollbars', '--remote-debugging-port=' + cong, '--user-data-dir=' + hs, '--no-first-run', `--window-size=${w},${h}`, '--force-device-scale-factor=' + dpr, 'about:blank'], { stdio: 'ignore' }); dang.push(cr);
  let t; for (let i = 0; i < 120 && !t; i++) { try { t = (await (await fetch(`http://127.0.0.1:${cong}/json`)).json()).find(x => x.type === 'page'); } catch {} if (!t) await W(120); }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const cho = {}, thu = path.join(ra, ten), so = { may, w, h, khung: [], cham: [], moc: {} }; let quay = false, n = 0;
  const g = (method, params = {}) => new Promise(r => { cho[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { cho[d.id](d.result || d); delete cho[d.id]; } else if (d.method === 'Page.screencastFrame') { const p = d.params; g('Page.screencastFrameAck', { sessionId: p.sessionId }); if (quay) { fs.writeFile(path.join(thu, String(n).padStart(5, '0') + '.jpg'), Buffer.from(p.data, 'base64'), () => {}); so.khung.push(Math.round(p.metadata.timestamp * 1000)); n++; } } };
  const js = async e => { const r = await g('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(ten + ': ' + e.slice(0, 90) + ': ' + r.exceptionDetails.exception?.description); return r.result?.value; };
  await g('Runtime.enable'); await g('Page.enable'); await g('Emulation.setFocusEmulationEnabled', { enabled: true }); await g('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: !lt });
  await g('Page.navigate', { url: `${goc}/${ma ? '#' + ma : ''}` }); await doi(() => js('document.readyState==="complete"&&!!document.getElementById("tenToi")'), 'mở trang');
  const diem = s => js(`(()=>{const e=${s.startsWith('(') ? s : `document.querySelector(${JSON.stringify(s)})`};if(!e||e.disabled)return null;const r0=e.getBoundingClientRect();if(r0.top<0||r0.bottom>innerHeight)e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`), chuot = (type, [x, y]) => g('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  const c = { ten, so, js, g, moc: k => { so.moc[k] ??= Date.now(); }, co: s => js(`!!document.querySelector(${JSON.stringify(s)})`), pha: () => js('document.body.dataset.pha'), chu: s => js(`document.querySelector(${JSON.stringify(s)})?.textContent||''`),
    async bam(s, giu = 70) { const p = await diem(s); if (!p) return false; so.cham.push([Date.now(), Math.round(p[0]), Math.round(p[1]), giu]); await chuot('mousePressed', p); await W(giu); await chuot('mouseReleased', p); return true; },
    async go(s, x, cham = 0) { await js(`document.querySelector('${s}').value=''`); await js(`document.querySelector('${s}').focus()`); if (cham) for (const k of x) { await g('Input.insertText', { text: k }); await W(cham); } else await g('Input.insertText', { text: x }); },
    nguoi: (t, lop = '.mng') => `([...document.querySelectorAll('${lop}.duoc')].find(e=>e.textContent.includes(${JSON.stringify(t)})))`,
    // Phòng chờ có ba bước: 1 Phòng, 2 Bộ vai, 3 Chia bài.
    async buoc(n) { await doi(async () => { await c.bam(`.mbuoc [data-x="${n}"]`); await W(90); return c.co(`.mbuoc [data-x="${n}"][aria-current]`); }, 'sang bước ' + n, 6000); },
    // Nhận vai trước cả bàn: nhãn hiện cạnh tên trong khung chat.
    async nhan(v) { await c.bam('[data-l=mothe]'); await W(150); await c.bam(`.phu [data-l=the][data-x="${v}"]`); await W(150); },
    async noi(x, cham = 0) { await c.go('#chu', x, cham); await c.bam('#gui button:not(#mic)'); await js("document.activeElement?.blur()"); },
    async chup(f) { fs.writeFileSync(f, Buffer.from((await g('Page.captureScreenshot')).data, 'base64')); },
    async bat() { if (process.env.CHI && !process.env.CHI.split(',').includes(ten)) return; fs.rmSync(thu, { recursive: true, force: true }); fs.mkdirSync(thu, { recursive: true }); quay = true; await g('Page.startScreencast', { format: 'jpeg', quality: 86, maxWidth: Math.round(w * dpr), maxHeight: Math.round(h * dpr), everyNthFrame: 1 }); },
    async tat() { if (!quay) return; quay = false; await g('Page.stopScreencast'); fs.writeFileSync(path.join(thu, 'so.json'), JSON.stringify(so)); } };
  MAY.push(c); return c;
}

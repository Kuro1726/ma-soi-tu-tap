// Mở Chrome ẩn làm nhiều điện thoại giả, bấm như người thật. Dùng chung cho manhinh.mjs và manhinh-hq.mjs.
// Tham số: <thư mục ảnh> [số người máy] [cao]; biến môi trường RONG, GOC (thử bản trên mạng), NGOI=1 (cả nhóm ngồi chung bàn).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ra = process.argv[2], soMay = +(process.argv[3] ?? 1), CAO = +(process.argv[4] ?? 780), RONG = +(process.env.RONG || 390), LECH = soMay + (process.env.NGOI ? 50 : 0) + (+process.env.LECH || 0), PORT = 8300 + LECH, CDP = 9400 + LECH, W = ms => new Promise(r => setTimeout(r, process.env.GOC && ms >= 150 ? ms + 700 : ms)); // qua mạng thật thì chờ thêm cho câu trả lời kịp về
fs.mkdirSync(ra, { recursive: true });
const GOC = process.env.GOC || `http://localhost:${PORT}`; // GOC=https://... để thử bản đã đưa lên mạng, chạy đúng tốc độ thật
const sv = process.env.GOC ? null : spawn(process.execPath, [fileURLToPath(new URL('../server.mjs', import.meta.url))], { env: { ...process.env, PORT, NHANH: process.env.NHANH || '4' }, stdio: ['ignore', 'pipe', 'inherit'] });
if (sv) await new Promise(r => sv.stdout.once('data', r));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const cr = spawn(exe, ['--headless=new', '--mute-audio', ...(process.env.MIC ? ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] : []), '--remote-debugging-port=' + CDP, '--user-data-dir=' + path.join(ra, 'ho-so-' + LECH), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const loi = [], t0 = Date.now();
// MAU=1: thử kiểu màn mới, tên lớp khác và phòng chờ có ba bước.
const MAU = !!process.env.MAU, DOI = [[/\.ng\b/g, '.mng'], [/\.ghe\b/g, '.mng'], [/\.phu \[data-l=(ndtin|hqtin)\]/g, ':is(.phu,.mcanh) [data-l=$1]'], [/'\.phu'/g, "'.phu,.mcanh'"], [/\.soghi/g, '.mnhac'], [/\[data-k=(hqnut|nutban)\]/g, '[data-k=ndnut]'],
  [/\.nhacluot/g, '.mnhac'], [/\.mui\b/g, '[data-l=ketke]'], [/\.tinden \.lon/g, '.mnhac'], [/\.nho2/g, '#dau [data-giu]'], [/\.cho\b/g, '.mng>b']];
const buoc = async (c, n) => { if (MAU) await doi(async () => { await c.bam(`.mbuoc [data-x="${n}"]`); await W(80); return c.co(`.mbuoc [data-x="${n}"][aria-current]`); }, 'sang bước ' + n, 5000); };
async function trang(k, hash = '') {
  const t = await (await fetch(`http://127.0.0.1:${CDP}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0, lopMoi = []; const cho = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) cho[d.id](d.result || d); else if (d.method === 'LayerTree.layerTreeDidChange') { if (d.params.layers?.length) lopMoi = d.params.layers; } else if (d.method === 'Runtime.exceptionThrown') loi.push(`máy ${k}: ` + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text)); };
  const g = (method, params = {}) => new Promise(r => { cho[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const dich = e => MAU ? DOI.reduce((s, [a, b]) => s.replace(a, b), e) : e;
  const js = async e => { const r = await g('Runtime.evaluate', { expression: dich(e), awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(e + ': ' + r.exceptionDetails.exception?.description); return r.result?.value; };
  await g('Runtime.enable'); await g('Page.enable'); await g('Emulation.setFocusEmulationEnabled', { enabled: true });
  await g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: 1, mobile: true });
  await g('Page.addScriptToEvaluateOnNewDocument', { source: `window.__t=[];{const p=HTMLMediaElement.prototype,o=p.play;p.play=function(){const f=this.dataset.f&&!this.muted?this.dataset.f+'.mp3':this.src.split('/').pop(),m=this.muted;const r=o.call(this);r.then(()=>m||__t.push(f),e=>e.name==='AbortError'||f.startsWith('nen-')||__t.push('LỖI '+f+' '+e.name));return r}}` });
  await g('Page.navigate', { url: `${GOC}/?may=${k}${process.env.MAU ? '&mau=1' : ''}${hash}` }); for (let i = 0; i < 80 && !(await js(`document.readyState==="complete"&&!!document.getElementById("tenToi")`)); i++) await W(100);
  const diem = s => js(`(()=>{const e=${s};if(!e||e.disabled)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
  const chuot = (type, [x, y]) => g('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  const c = { k, js, g, // Số lớp trình duyệt phải ghép mỗi khung hình và bộ nhớ hình ước chừng
    async lop() { await g('DOM.enable'); await g('LayerTree.enable'); await js("scrollBy(0,1)"); for (let i = 0; i < 20 && !lopMoi.length; i++) await W(150); const v = lopMoi.filter(l => l.drawsContent), mb = v.reduce((s, l) => s + l.width * l.height, 0) * (await js('devicePixelRatio')) ** 2 * 4 / 1048576; await g('LayerTree.disable'); const to = v.map(l => `${Math.round(l.width)}x${Math.round(l.height)}`).join(' '); return `${v.length} lớp, khoảng ${mb.toFixed(0)} MB hình (${to})`; },
    async bam(s) { const e = s.startsWith('(') ? s : `document.querySelector(${JSON.stringify(s)})`, p = await diem(e); if (!p) return false; await chuot('mousePressed', p); await chuot('mouseReleased', p); return true; },
    async giu(s, lam) {
      const p = await diem(`document.querySelector(${JSON.stringify(s)})`); if (!p) return;
      const mat = async (can, luc) => { if (s !== '.la') return; let m; for (let i = 0; i < 40 && m !== can; i++) { if (i) await W(100); m = await js(`document.elementFromPoint(${p[0]},${p[1]})?.closest('.mat1,.mat2')?.className`); } /* thẻ nền lật chậm nên chờ */ if (m !== can && luc === 'sau khi thả tay' && !(await c.co('.la'))) return; /* hết giờ đúng lúc đang giữ, màn đã sang đoạn khác */ if (m !== can) throw new Error(`lá vai ${luc} hiện ${m === 'mat1' ? 'mặt trước, lộ vai' : m === 'mat2' ? 'lưng bài' : m}`); };
      await mat('mat2', 'lúc chưa giữ tay'); await chuot('mousePressed', p); await W(650); await mat('mat1', 'lúc đang giữ'); await lam?.(); await chuot('mouseReleased', p); await mat('mat2', 'sau khi thả tay');
    },
    async go(s, t) { await js(`document.querySelector('${s}').value=''`); await c.bam(s); await g('Input.insertText', { text: t }); },
    // Tải lại trang giữa ván (có cuộc gọi, lỡ tay vuốt): phải tự vào lại đúng chỗ cũ, không về màn đầu.
    async taiLai(cho) { await js('window.__cu=1'); await g('Page.reload'); let r;
      for (let i = 0; i < 80; i++) { await W(100); try { r = await js('window.__cu?null:document.body.dataset.pha||null'); if (r && r !== 'vao') break; } catch {} }
      if (!cho.includes(r)) throw new Error('tải lại trang giữa ván thì về màn: ' + r); await W(200); if (await c.co('#tenToi')) throw new Error('tải lại trang giữa ván bị hỏi tên lại'); },
    async chup(n) { fs.writeFileSync(path.join(ra, `${LECH}-${n.replace(/[<>:"/\\|?*]/g, '')}.png`), Buffer.from((await g('Page.captureScreenshot', { captureBeyondViewport: false })).data, 'base64')); },
    // Màn kết quả: mở ảnh tổng kết, lưu lại để xem, rồi đóng.
    async anhKet() { await c.bam('[data-l=anhket]'); await doi(() => c.co('.anhket'), 'ảnh tổng kết', 9000); const b = await js("fetch(document.querySelector('.anhket').src).then(r=>r.blob()).then(b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)}))"); if (b.length < 1e5) throw new Error('ảnh tổng kết trống'); fs.writeFileSync(path.join(ra, 'tong-ket.png'), Buffer.from(b, 'base64')); await c.bam('#xemla>button:last-child'); },
    canh: () => js(`document.getElementById('canh').dataset.canh`), co: s => js(`!!document.querySelector(${JSON.stringify(s)})`), chu: () => js(`document.getElementById('man').innerText`), rong: () => js('document.documentElement.scrollWidth') };
  return c;
}
const doi = async (f, ten, ms = 45000) => { const t = Date.now(); while (!(await f())) { if (Date.now() - t > ms) throw new Error('chờ quá lâu: ' + ten); await W(120); } };
for (let i = 0; i < 60; i++) { try { await fetch(`http://127.0.0.1:${CDP}/json`); break; } catch { await W(150); } }
const dong = () => { cr.kill(); sv?.kill(); };
export { MAU, buoc, ra, soMay, CAO, RONG, LECH, W, GOC, sv, loi, t0, trang, doi, dong };

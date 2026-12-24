// Ba điện thoại giả cùng chơi trọn một ván bằng cách bấm thật trên màn hình, thêm người máy cho đủ bàn.
// node test/manhinh.mjs <thư mục ảnh> [số người máy]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ra = process.argv[2], soMay = +(process.argv[3] ?? 1), CAO = +(process.argv[4] ?? 780), RONG = +(process.env.RONG || 390), LECH = soMay + (process.env.NGOI ? 50 : 0), PORT = 8300 + LECH, CDP = 9400 + LECH, W = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(ra, { recursive: true });
const GOC = process.env.GOC || `http://localhost:${PORT}`; // GOC=https://... để thử bản đã đưa lên mạng, chạy đúng tốc độ thật
const sv = process.env.GOC ? null : spawn(process.execPath, [fileURLToPath(new URL('../server.mjs', import.meta.url))], { env: { ...process.env, PORT, NHANH: '4' }, stdio: ['ignore', 'pipe', 'inherit'] });
if (sv) await new Promise(r => sv.stdout.once('data', r));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const cr = spawn(exe, ['--headless=new', '--mute-audio', '--remote-debugging-port=' + CDP, '--user-data-dir=' + path.join(ra, 'ho-so-' + LECH), '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const loi = [], t0 = Date.now(); let hong = null;
async function trang(k, hash = '') {
  const t = await (await fetch(`http://127.0.0.1:${CDP}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const cho = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) cho[d.id](d.result || d); else if (d.method === 'Runtime.exceptionThrown') loi.push(`máy ${k}: ` + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text)); };
  const g = (method, params = {}) => new Promise(r => { cho[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const js = async e => { const r = await g('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(e + ': ' + r.exceptionDetails.exception?.description); return r.result?.value; };
  await g('Runtime.enable'); await g('Page.enable'); await g('Emulation.setFocusEmulationEnabled', { enabled: true });
  await g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: 1, mobile: true });
  await g('Page.addScriptToEvaluateOnNewDocument', { source: `window.__t=[];{const p=HTMLMediaElement.prototype,o=p.play;p.play=function(){const f=this.src.split('/').pop(),m=this.muted;const r=o.call(this);r.then(()=>m||__t.push(f),e=>e.name==='AbortError'||f==='nen-dem.mp3'||__t.push('LỖI '+f+' '+e.name));return r}}` });
  await g('Page.navigate', { url: `${GOC}/?may=${k}${hash}` }); for (let i = 0; i < 80 && !(await js(`document.readyState==="complete"&&!!document.getElementById("tenToi")`)); i++) await W(100);
  const diem = s => js(`(()=>{const e=${s};if(!e||e.disabled)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
  const chuot = (type, [x, y]) => g('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  const c = { k, js, g, async bam(s) { const e = s.startsWith('(') ? s : `document.querySelector(${JSON.stringify(s)})`, p = await diem(e); if (!p) return false; await chuot('mousePressed', p); await chuot('mouseReleased', p); return true; },
    async giu(s, lam) { const p = await diem(`document.querySelector(${JSON.stringify(s)})`); await chuot('mousePressed', p); await W(650); await lam?.(); await chuot('mouseReleased', p); },
    async go(s, t) { await js(`document.querySelector('${s}').value=''`); await c.bam(s); await g('Input.insertText', { text: t }); },
    async chup(n) { fs.writeFileSync(path.join(ra, `${LECH}-${n}.png`), Buffer.from((await g('Page.captureScreenshot', { captureBeyondViewport: false })).data, 'base64')); },
    canh: () => js(`document.getElementById('canh').dataset.canh`), co: s => js(`!!document.querySelector(${JSON.stringify(s)})`), chu: () => js(`document.getElementById('man').innerText`), rong: () => js('document.documentElement.scrollWidth') };
  return c;
}
const doi = async (f, ten, ms = 45000) => { const t = Date.now(); while (!(await f())) { if (Date.now() - t > ms) throw new Error('chờ quá lâu: ' + ten); await W(120); } };
try {
  await (async () => { for (let i = 0; i < 60; i++) { try { await fetch(`http://127.0.0.1:${CDP}/json`); return; } catch { await W(150); } } })();
  const a = await trang(1); await a.go('#tenToi', 'An'); await a.chup('01-vao'); await a.bam('[data-l=tao]'); await doi(() => a.co('.maLon'), 'tạo phòng');
  const ma = await a.js(`document.querySelector('.maLon').textContent`), ds = [a];
  for (const [k, t] of [[2, 'Bình'], [3, '<b>Chi</b>']]) { const c = await trang(k, '#' + ma); await c.go('#tenToi', t); await c.bam('[data-l=vao]'); await doi(() => c.co('.maLon'), 'vào phòng'); ds.push(c); }
  const NGOI = !!process.env.NGOI; // NGOI=1: cả nhóm ngồi cùng bàn, không có chat
  if (!NGOI) await ds[2].bam('[data-l=xa][data-x="1"]'); for (let i = 0; i < soMay; i++) { await a.bam('[data-l=may]'); await W(100); }
  await W(200); await a.js('scrollTo(0,0)'); await a.chup('02-phong'); {
    const dem = () => a.js("document.getElementById('boDem').textContent"), bat = () => a.js("document.querySelector('[data-l=batdau]').disabled"), day = 6 + soMay;
    const o = (v, k = 0) => `.luoi [data-x=${v}][data-thu="${k}"]`, sang = async (v, k, m = a) => await m.js(`document.querySelector(${JSON.stringify(o(v, k))}).getAttribute('aria-pressed')`) === 'true';
    await a.js("document.querySelector('.bobai').scrollIntoView();window.__o=document.querySelector('.luoi .o')"); await a.chup('03-bo');
    const tran = await a.js("[...document.querySelectorAll('.luoi span')].filter(s=>{const r=document.createRange();r.selectNodeContents(s);const c=r.getBoundingClientRect(),o=s.parentNode.getBoundingClientRect();return c.width>o.width+.5||c.top<o.top}).map(s=>s.textContent)"); if (tran.length) throw new Error('tên vai tràn ô: ' + tran);
    if (await dem() !== `${day}/${day} lá` || await bat()) throw new Error('bộ gợi ý không đủ lá: ' + await dem());
    await a.bam(o('trom')); await W(200); if (await sang('trom', 0) || !(await bat()) || await dem() !== `${day - 1}/${day} lá`) throw new Error('bỏ lá không ăn');
    if (await sang('trom', 0, ds[1])) throw new Error('máy khác không thấy đổi bài');
    const kin = await sang('hoikin', 0); await a.bam(o('hoikin', 1)); await W(200); if (await sang('hoikin', 0) === kin || await sang('hoikin', 1) === kin) throw new Error('Hội Kín phải bật tắt cả đôi'); await a.chup('03b-bo');
    await ds[1].bam(o('say')); await W(200); if (!(await ds[1].js("document.getElementById('boNoi').textContent")).startsWith('Kẻ Say')) throw new Error('khách không đọc được vai'); await ds[1].chup('03c-khach');
    if (!(await a.js("window.__o===document.querySelector('.luoi .o')"))) throw new Error('lưới bị vẽ lại');
    await a.bam('#boGoiY'); await W(200); if (await bat()) throw new Error('bộ gợi ý không trả lại đủ lá');
  } await a.bam('[data-l=batdau]');
  await doi(() => ds[2].co('.la'), 'chia bài'); await a.chup('04-up');
  for (const c of ds) { await c.giu('.la', () => c === a ? c.chup('05-xem') : null); await W(80); if (!(await c.bam('[data-l=san]'))) throw new Error('không bấm được "đã nhớ bài"'); }
  await doi(async () => /nhắm mắt/.test(await a.chu()), 'vào đêm'); await W(800); await a.chup('06-dem'); if (!(await a.js(`getComputedStyle(document.querySelector('#man .dem')).opacity`) > .9)) throw new Error('chữ ban đêm bị ẩn');
  let viec = 0; const daChup = new Set(), bang = new Set();
  await doi(async () => {
    for (const c of ds) {
      const x = await c.co('[data-l=lam]'); if (!x) continue;
      const hoi = await c.js(`document.querySelector('.tinden .lon').textContent`), hai = /hai người/.test(hoi);
      const duoi = await c.js(`document.querySelector('[data-l=lam]').getBoundingClientRect().bottom`); if (duoi > CAO) throw new Error('nút xác nhận nằm ngoài màn hình');
      if (!daChup.has(hoi)) { daChup.add(hoi); await c.chup('07-viec-' + daChup.size); }
      await c.bam(/hai lá giữa/.test(hoi) ? '.ghe.duoc[data-x^=n]' : '.ghe.duoc'); if (hai) await c.bam('.ghe.duoc:not(.dachon)');
      await W(60); if (!(await c.bam('[data-l=lam]')) && await c.co('[data-l=lam]')) throw new Error('chọn rồi mà không xác nhận được: ' + hoi); { viec++; await W(150); if (daChup.size < 4) await c.chup('08-xong-' + viec); }
    }
    bang.add(await a.canh()); return ds[2].co('#gio');
  }, 'hết đêm', sv ? 90000 : 300000);
  await W(700); await a.chup('09-ban');
  if (NGOI) { if (await a.js(`!document.getElementById('chat').hidden`)) throw new Error('không ai ở xa mà vẫn có chat'); await a.bam('[data-l=mothe]'); await W(150); await a.bam('[data-l=the]'); await W(250); await a.chup('09-ngoi'); const n = await a.js(`[...document.querySelectorAll('.ghe,[data-k=nutban] button')].filter(e=>{const r=e.getBoundingClientRect();return r.top<0||r.bottom>innerHeight}).length`); if (n) throw new Error('bàn không vừa màn hình'); }
  else { await ds[2].go('#chu', 'Tôi <i>không</i> phải Sói'); await ds[2].bam('#gui button'); await a.bam('[data-l=mothe]'); await W(150); await a.chup('10-nhanla'); await a.bam('[data-l=the]'); await W(250);
  for (const c of ds) { const h = await c.js(`(()=>{const v=[...document.querySelectorAll('.cho,#chu,#gui button,[data-k=nutban] button,#dau button')].filter(e=>{const r=e.getBoundingClientRect();return r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth}).map(e=>e.className||e.id||e.textContent);const t=document.getElementById('tin').clientHeight;return {v,t,n:document.querySelectorAll('.cho').length}})()`); if (h.v.length || h.n !== 3 + soMay) throw new Error('ban ngày có phần nằm ngoài màn hình: ' + JSON.stringify(h)); if (c === a) console.log(`Khung tin nhắn cao ${h.t}px trên màn hình cao ${CAO}`); }
  for (let i = 0; i < 22; i++) { await ds[1 + i % 2].go('#chu', ['Tôi là Tiên Tri, thật đấy', 'Thế xem lá ai?', 'Xem An, là Dân'][i % 3]); await ds[1 + i % 2].bam('#gui button'); }
  await W(250); await a.chup('09b-chat'); await ds[2].bam('#chu'); await ds[2].g('Emulation.setDeviceMetricsOverride', { width: RONG, height: Math.round(CAO * .55), deviceScaleFactor: 1, mobile: true }); await W(250); await ds[2].chup('09c-banphim');
  { const r = await ds[2].js(`[document.getElementById('chu').getBoundingClientRect().bottom<=innerHeight,document.getElementById('tin').clientHeight,document.body.classList.contains('dango')]`); if (!r[0] || r[1] < 90 || !r[2]) throw new Error('bàn phím che chat: ' + r); }
  await ds[2].g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: 1, mobile: true });
  if (!(await a.js(`document.getElementById('tin').innerText`)).includes('Tôi <i>không</i> phải Sói')) throw new Error('chat không tới');
    await a.go('#chu', 'Tôi nhận là Sói đấy'); await a.bam('#gui button'); await W(300); if (!(await ds[2].co('#tin p:last-child .nhanla'))) throw new Error('chat thiếu thẻ nhận vai');
    for (const c of ds) if (await c.js(`(()=>{const t=document.getElementById('tin');return t.scrollHeight-t.scrollTop-t.clientHeight})()`) > 3) throw new Error('chat không đứng ở tin cuối, máy ' + c.k);
    await ds[2].js(`document.getElementById('tin').scrollTop=0`); await W(150); await a.go('#chu', 'Tin mới'); await a.bam('#gui button'); await W(300); await ds[2].chup('09d-tinmoi'); if (!(await ds[2].js(`!document.getElementById('tinmoi').hidden&&document.getElementById('tin').scrollTop<30`))) throw new Error('đang đọc tin cũ bị giật xuống');
  }
  await a.giu('.nho2', () => a.chup('10-nho')); await a.bam('[data-l=bophieu]'); await W(200); if (await a.js('document.body.dataset.pha') !== 'ban') throw new Error('một lần bấm đã bỏ phiếu'); await a.bam('[data-l=bophieu]'); await W(700); await a.chup('12-321'); await doi(() => a.co('.ghe.duoc'), 'mở phiếu'); await a.chup('13-phieu');
  for (const c of ds) await c.bam('.ghe.duoc'); await doi(() => a.co('.mui'), 'kết quả'); await W(900); await a.js('scrollTo(0,0)'); await a.chup('14-ket'); await a.js('scrollTo(0,700)'); await a.chup('15-ke');
  for (const c of ds) if (await c.rong() > RONG) throw new Error('tràn ngang máy ' + c.k);
  const t = await a.js('__t'), tc = await ds[1].js('__t'); if (tc.length) throw new Error('máy không làm loa mà phát tiếng: ' + tc);
  console.log('Tiếng đã phát:', t.join(' '));
  const cu = await a.chu(); await a.js('window.__cu=1'); await a.g('Page.reload'); await doi(() => a.js("!window.__cu&&!!document.querySelector('.mui')").catch(() => false), 'tải lại trang vào đúng chỗ cũ'); if ((await a.chu()) !== cu) throw new Error('tải lại thấy khác');
  await a.js("window.__c=[];addEventListener('click',e=>__c.push([e.clientX|0,e.clientY|0,e.target.outerHTML.slice(0,80)]),true)"); const dr = await a.js("JSON.stringify(document.querySelector('[data-l=vanmoi]').getBoundingClientRect())");
  await a.bam('[data-l=vanmoi]'); try { await doi(() => ds[1].co('.maLon'), 'ván mới', 6000); } catch (e) { await a.chup('loi-vanmoi'); console.log('chẩn đoán', dr, JSON.stringify(await a.js('__c')), await a.js("document.body.dataset.pha+' '+document.querySelector('[data-l=vanmoi]')?.getBoundingClientRect().top"), 'máy 2:', await ds[1].js("document.body.dataset.pha+' '+document.getElementById('man').innerText.slice(0,60)")); throw e; }
  console.log(`Đạt: trọn ván ${3 + soMay} người, ${viec} lượt bấm ban đêm, ${Math.round((Date.now() - t0) / 1000)} giây`);
} catch (e) { hong = e; console.log('HỎNG:', e.message); }
if (loi.length) { console.log('Lỗi trang:', [...new Set(loi)].join('\n')); hong ||= 1; }
cr.kill(); sv?.kill(); process.exit(hong ? 1 : 0);

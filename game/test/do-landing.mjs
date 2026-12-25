// Đo độ mượt khi cuộn landing page: node test/do-landing.mjs <thư mục tạm> 0 [cao] (RONG=1536, CSS='...' để thử thêm kiểu). Số trên Chrome ẩn chỉ để so trước và sau.
import { W, trang, doi, dong, CAO, RONG } from './dienthoai.mjs';
const c = await trang(1), goc = await c.js('location.origin');
await c.g('Emulation.setDeviceMetricsOverride', { width: RONG, height: CAO, deviceScaleFactor: +(process.env.NET || 1.25), mobile: false });
await c.g('Page.navigate', { url: goc + '/gioi-thieu' }); await doi(() => c.js("document.readyState==='complete'&&!!document.getElementById('day')?.children.length"), 'mở'); 
if (process.env.CSS) await c.js(`{const s=document.createElement('style');s.textContent=${JSON.stringify(process.env.CSS)};document.head.append(s)}`);
await W(300); const dai = await c.js("new Promise(r=>{const o=new PerformanceObserver(l=>{});const p=performance.getEntriesByType('longtask');new PerformanceObserver(l=>window.__l=(window.__l||[]).concat(l.getEntries().map(e=>Math.round(e.duration)))).observe({type:'longtask',buffered:true});setTimeout(()=>r(window.__l||[]),1500)})");
const lop = await c.lop(); await c.g('Performance.enable'); const so = async () => Object.fromEntries((await c.g('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
const dung = await c.js("new Promise(r=>{const a=[];let t=performance.now(),k=t;const f=n=>{a.push(n-t);t=n;n-k<3000?requestAnimationFrame(f):r(a)};requestAnimationFrame(f)})");
const m0 = await so(), a = await c.js("new Promise(r=>{document.documentElement.style.scrollBehavior='auto';const h=document.documentElement.scrollHeight-innerHeight,a=[];let k=performance.now(),t=k;const f=n=>{a.push(n-t);t=n;scrollTo(0,h*Math.min(1,(n-k)/9000));n-k<9000?requestAnimationFrame(f):r(a)};requestAnimationFrame(f)})"), m1 = await so();
const kq = (ten, x) => { const s = x.slice(1).sort((p, q) => p - q); return `${ten}: ${(1000 * s.length / s.reduce((p, q) => p + q, 0)).toFixed(0)} hình/giây, chậm nhất 5% ${s[Math.floor(s.length * .95)].toFixed(0)} ms`; };
console.log(kq('đứng yên', dung), '|', kq('cuộn', a), '| script', ((m1.ScriptDuration - m0.ScriptDuration) * 1000).toFixed(0), 'ms, layout', ((m1.LayoutDuration - m0.LayoutDuration) * 1000).toFixed(0), 'ms, style', ((m1.RecalcStyleDuration - m0.RecalcStyleDuration) * 1000).toFixed(0), 'ms');
console.log('  khựng lúc mở (ms):', dai.join(' ') || 'không', '|', lop);
dong(); process.exit();

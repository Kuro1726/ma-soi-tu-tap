// Vẽ các lá bài thành ảnh webp 600x900 bằng Chrome ẩn. node tools/xuat-la.mjs [vai,vai...]; không ghi tên thì xuất hết.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), tam = fs.mkdtempSync(path.join(os.tmpdir(), 'xuat-la-')), ra = path.join(goc, 'public/la'); fs.mkdirSync(ra, { recursive: true });
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const trang = path.join(tam, 'xuat.html'), js = f => `<script src="${pathToFileURL(path.join(goc, f))}"></script>`;
fs.writeFileSync(trang, `<meta charset="utf-8"><body>${js('public/ve.js')}${js('tools/ve-vai.js')}<script>
const L = { soi: Ve.baiSoi, tientri: Ve.baiTien, lung: Ve.lung, ...VeVai }, chi = ${JSON.stringify(process.argv[2]?.split(',') || null)};
(async () => { for (const [k, f] of Object.entries(L)) { if (chi && !chi.includes(k)) continue; const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(f()); try { await i.decode(); } catch { const p = document.createElement('pre'); p.textContent = '!!' + k + '!!'; document.body.append(p); continue; } const c = document.createElement('canvas'); const w = k.startsWith('hq-') ? 440 : 600; c.width = w; c.height = w * 1.5; c.getContext('2d').drawImage(i, 0, 0, w, w * 1.5); const p = document.createElement('pre'); p.textContent = '@@' + k + '|' + c.toDataURL('image/webp', .86) + '@@'; document.body.append(p); } })();
</script>`);
const dom = execFileSync(exe, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=60000', '--user-data-dir=' + path.join(tam, 'ho-so'), '--dump-dom', pathToFileURL(trang).href], { maxBuffer: 2 ** 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
let n = 0, nang = 0; for (const [, k, d] of dom.matchAll(/@@([\w-]+)\|data:image\/webp;base64,([^@]+)@@/g)) { const b = Buffer.from(d, 'base64'); fs.writeFileSync(path.join(ra, k + '.webp'), b); n++; nang += b.length; }
const hong = [...dom.matchAll(/!!([\w-]+)!!/g)].map(x => x[1]).filter(k => k !== 'k'); if (hong.length) console.log('Hình hỏng: ' + hong.join(', '));
console.log(`Đã xuất ${n} lá, ${Math.round(nang / 1024)} KB`);

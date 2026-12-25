// Tách nhân vật khỏi lá bài (bỏ khung, trời, trăng, đất) thành ảnh webp nền trong, để vai được gọi hiện lên sau rừng lúc ban đêm.
// node tools/xuat-nhanvat.mjs [vai,vai...]; không ghi tên thì xuất hết vào public/nv.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), tam = fs.mkdtempSync(path.join(os.tmpdir(), 'xuat-nv-')), ra = path.join(goc, 'public/nv'); fs.mkdirSync(ra, { recursive: true });
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const DS = process.argv[2]?.split(',') || 'tientri trom gayroi say matngu hoikin theosoi nhanban linhgac tapsu thamtu phuthuy gakho vachmat gackho cupid baove giangho thayte badong phapsusoi phapsucam giaochu thiensu phanboi'.split(' ');
const trang = path.join(tam, 'xuat.html'), js = f => `<script src="${pathToFileURL(path.join(goc, f))}"></script>`;
fs.writeFileSync(trang, `<meta charset="utf-8"><body>${js('public/ve.js')}${js('tools/ve-vai.js')}<script>
const X0 = -60, Y0 = 40, W = 720, H = 780;
function tach(s) {
  const defs = s.match(/<defs>([\\s\\S]*?)<\\/defs>/)[1], a = s.indexOf('<g transform="translate(300 420)">');
  let b = s.indexOf('<g filter="url(#bong)"><path d="M0 726Q150', a); if (b < 0) b = s.indexOf('<path d="M70 742.5', a); if (b < 0) b = s.indexOf('<path d="M70 742', a);
  // Vệt đỏ sau Kẻ Nhân Bản, bóng tối sau Kẻ Theo Sói, kệ hàng của Người Gác Kho là nền, không phải nhân vật.
  const than = s.slice(a, b).replace(/<rect x="0" y="-400" width="320" height="800"[^>]*\\/>/, '').replace(/<rect x="-300" y="-60" width="600" height="300"[^>]*\\/>/, '').replace(/<g opacity=".9">.*?fill="#c9803c" *\\/><\\/g>/, '');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [X0, Y0, W, H].join(' ') + '" width="' + W + '" height="' + H + '"><defs>' + defs + '<linearGradient id="mo1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="mo2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".1" stop-color="#000" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="tan" maskUnits="userSpaceOnUse" x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '"><rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="url(#mo1)"/><rect x="' + X0 + '" y="' + Y0 + '" width="' + W + '" height="' + H + '" fill="url(#mo2)"/></mask></defs><g mask="url(#tan)">' + than + '</g></svg>';
}
const L = { tientri: Ve.baiTien, ...VeVai, phapsucam: VeVai['hq-phapsucam'] };
(async () => { for (const k of ${JSON.stringify(DS)}) { const p = document.createElement('pre'); try { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(tach(L[k]())); await i.decode(); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(i, 0, 0); p.textContent = '@@' + k + '|' + c.toDataURL('image/webp', .84) + '@@'; } catch (e) { p.textContent = '!!' + k + '!!'; } document.body.append(p); } })();
</script>`);
const dom = execFileSync(exe, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--virtual-time-budget=60000', '--user-data-dir=' + path.join(tam, 'ho-so'), '--dump-dom', pathToFileURL(trang).href], { maxBuffer: 2 ** 28, stdio: ['ignore', 'pipe', 'ignore'] }).toString().replace(/<script[\s\S]*?<\/script>/g, '');
let n = 0, nang = 0; for (const [, k, d] of dom.matchAll(/@@([\w-]+)\|data:image\/webp;base64,([^@]+)@@/g)) { const b = Buffer.from(d, 'base64'); fs.writeFileSync(path.join(ra, k + '.webp'), b); n++; nang += b.length; }
const hong = [...dom.matchAll(/!!([\w-]+)!!/g)].map(x => x[1]); if (hong.length) console.log('Hình hỏng: ' + hong.join(', '));
console.log(`Đã xuất ${n}/${DS.length} nhân vật, ${Math.round(nang / 1024)} KB`);

// Đọc góp ý người chơi gửi. npm run gopy: từ link thật (dùng đăng nhập Cloudflare trên máy này). npm run gopy -- may: bản chạy thử trên máy.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const goc = fileURLToPath(new URL('..', import.meta.url)), w = fileURLToPath(new URL('../../../ben-nhau/node_modules/wrangler/bin/wrangler.js', import.meta.url)), may = process.argv.includes('may');
const lenh = ['d1', 'execute', 'GOPY', may ? '--local' : '--remote', '--json', '--command', 'SELECT * FROM gopy ORDER BY luc DESC LIMIT 100'];
if (process.env.LUU) lenh.push('--persist-to', process.env.LUU);
const co = fs.existsSync(w), r = spawnSync(co ? process.execPath : 'npx', co ? [w, ...lenh] : ['wrangler', ...lenh.map(x => x.includes(' ') ? `"${x}"` : x)], { cwd: goc, encoding: 'utf8', shell: !co, env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' } });
const ra = (r.stdout || '') + (r.stderr || '');
if (/no such table/.test(ra)) { console.log('Chưa có góp ý nào.'); process.exit(0); }
let ds; try { ds = JSON.parse(r.stdout.slice(r.stdout.indexOf('['))).at(-1).results; } catch { console.error('Không đọc được:\n' + ra.trim().slice(0, 800)); process.exit(1); }
const TEN = { loi: 'BÁO LỖI', y: 'Ý TƯỞNG', khac: 'KHÁC' };
for (const g of ds) console.log(`\n[${g.id}] ${TEN[g.loai]} · ${new Date(g.luc).toLocaleString('vi-VN')}\n${g.chu}${g.ky ? '\n' + g.ky.split('\n').map(x => '    ' + x).join('\n') : ''}`);
console.log(ds.length ? `\n${ds.length} góp ý, mới nhất ở trên.` : 'Chưa có góp ý nào.');

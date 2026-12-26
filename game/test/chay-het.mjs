// Chạy hết các bài thử không cần trình duyệt. Vài bài cùng lúc cho nhanh; bài nối mạng thật chạy riêng sau cùng vì nó canh giờ.
import { spawn } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
const CHUNG = ['hanhquyet', 'nhieudem', 'khoidonglai', 'daybreak', 'chutro', 'tinbay', 'goi', 'loi', 'visao', 'gopy', 'cong', 'doan', 'qr'], RIENG = ['mang'];
const SO = Math.max(1, Math.min(4, os.availableParallelism() >> 1)), t0 = Date.now(), giay = t => ((Date.now() - t) / 1000).toFixed(1), hong = [];
const chay = ten => new Promise(xong => {
  const t = Date.now(), c = spawn(process.execPath, [fileURLToPath(new URL(ten + '.mjs', import.meta.url))], { stdio: ['ignore', 'pipe', 'pipe'] }); let ra = '';
  c.stdout.on('data', d => { ra += d; }); c.stderr.on('data', d => { ra += d; });
  c.on('close', ma => { if (ma !== 0) hong.push(ten); console.log(`\n[${ma === 0 ? 'đạt' : 'HỎNG'}] ${ten}, ${giay(t)} giây\n${ra.trim()}`); xong(); });
});
const doi = [...CHUNG]; await Promise.all(Array.from({ length: SO }, async () => { while (doi.length) await chay(doi.shift()); }));
for (const ten of RIENG) await chay(ten);
console.log(hong.length ? `\nHỎNG: ${hong.join(', ')} (${giay(t0)} giây)` : `\nĐạt cả ${CHUNG.length + RIENG.length} bài trong ${giay(t0)} giây`);
process.exit(hong.length ? 1 : 0);

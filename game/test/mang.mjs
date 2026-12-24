// Chạy máy chủ thật, bốn máy nối vào thật, chơi hết phần chia bài và thử rớt mạng.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { BAN, GIO } from '../phong.mjs';
assert.equal(fs.readFileSync(new URL('../public/game.js', import.meta.url), 'utf8').match(/const BAN = '(.+?)'/)[1], BAN, 'số bản ở game.js và phong.mjs phải giống nhau');
const PORT = 8196, goc = process.argv[2] || `http://localhost:${PORT}`;
const sv = process.argv[2] ? null : spawn(process.execPath, [fileURLToPath(new URL('../server.mjs', import.meta.url))], { env: { ...process.env, PORT, NHANH: '' }, stdio: ['ignore', 'pipe', 'inherit'] });
if (sv) await new Promise(r => sv.stdout.once('data', r));
const W = ms => new Promise(r => setTimeout(r, process.argv[2] ? ms + 900 : ms)); // qua mạng thật thì chờ thêm
const ma = Array.from({ length: 4 }, () => 'ABCDEFGHKLMN'[Math.random() * 12 | 0]).join('');
function may(k, them = {}) {
  const c = { tin: [], v: null, ma: null, dong: null }, ws = new WebSocket(goc.replace('http', 'ws') + '/ws?p=' + (them.phong || ma), { headers: { Origin: goc } });
  ws.onmessage = e => { if (e.data === 'pong') { c.pong = true; return; } const m = JSON.parse(e.data); c.tin.push(m); if (m.t === 'xem') c.v = m; else c.ma = m.ma || m.t; };
  ws.onclose = e => { c.dong = e.code; }; c.gui = m => ws.send(JSON.stringify(m)); c.ws = ws; c.tk = String(k).repeat(32).slice(0, 32);
  c.mo = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }).then(() => { c.gui({ t: 'vao', tk: c.tk, ten: 'Máy ' + k, xa: true, ...them }); }).then(async () => { for (let i = 0; i < 160 && !c.tin.length; i++) await new Promise(r => setTimeout(r, 50)); return W(60); }); return c;
}
try {
  const x = may(9, { phong: 'ZZZZ' }); await x.mo; assert.equal(x.ma, 'khongco');
  const m = [may(1, { tao: true })]; await m[0].mo;
  for (const k of [2, 3, 4]) { m.push(may(k)); await m.at(-1).mo; }
  assert.equal(m[0].v.nguoi.length, 4); assert.equal(m[0].v.cau.bo.length, 7); assert.deepEqual(m.map(c => c.v.toi), [0, 1, 2, 3]);
  m[0].ws.send('ping'); m[2].ws.send('rác {'); m[2].ws.send('null'); m[2].gui({ t: 'batdau' }); await W(80); assert(m[0].pong); assert.equal(m[0].v.pha, 'cho');
  m[0].gui({ t: 'batdau' }); await W(80); assert.equal(m[3].v.pha, 'xem'); assert(m[3].v.lucDau); assert(!JSON.stringify(m[3].tin).includes('giua'));
  const muon = may(5); await muon.mo; assert.equal(muon.ma, 'dangchoi');
  const lai = may(2); await lai.mo; assert.equal(m[1].dong, 4002); assert.equal(lai.v.toi, 1); assert.equal(lai.v.lucDau, m[1].v.lucDau); m[1] = lai;
  m.forEach(c => c.gui({ t: 'san' })); await W(100); assert.equal(m[0].v.pha, 'dem'); assert.equal(m[0].v.buoc.vai, 'mo');
  m[3].ws.close(); await W(GIO.matMang + 400); assert.equal(m[0].v.dung, true); assert.equal(m[0].v.han, null);
  m[3] = may(4); await m[3].mo; await W(60); assert.equal(m[0].v.dung, false); assert(m[0].v.han - m[0].v.now > 9000);
  await W(GIO.mo + 600); assert.equal(m[0].v.buoc.vai, 'soi');
  for (const c of m) assert.equal(!!c.v.viec, c.v.lucDau === 'soi', 'việc của Sói gửi nhầm người');
  console.log('Đạt: nối mạng, vào lại, dừng khi rớt mạng, không gửi nhầm bài');
  m.forEach(c => c.ws.close()); x.ws.close(); muon.ws.close();
} finally { sv?.kill(); }
process.exit(process.exitCode || 0);

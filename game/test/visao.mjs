// Người bị làm mờ lúc chọn thì màn hình luôn phải nói được vì sao. Cho máy đánh nhiều ván, ở mọi bước chọn đều hỏi lý do của từng người mờ.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as P from '../phong.mjs';
import * as H from '../hanhquyet.mjs';
const may = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const doc = f => fs.readFileSync(new URL('../public/' + f, import.meta.url), 'utf8'), ctx = vm.createContext({ console, setTimeout, clearTimeout, TRANH: {}, taoBay: () => ({}) });
vm.runInContext(['ve.js', 'bai.js', 'bai-hq.js', 'hq.js'].map(doc).join('\n;\n').replace(/^const TRANH\b/m, 'var TRANH') + '\n;this.tao=taoHQ;', ctx);
let V = null; const { thu } = ctx.tao({ xemV: () => V, esc: x => x, $: () => null, nut: () => '', gui() {}, ve() {}, bao() {}, laLon: () => false, dangGiu: () => false, daGiu: () => false, laChu: () => false, keu() {} });
const gap = {}, thieu = new Set(); let lan = 0;
function hoi(l, c) {
  thu.dat(l, c); const v = thu.viec(); if (!v || !v.ds.length || !v.ke || c.length > 3) return;
  if (v.ke === 'a' || v.ke === 'b') for (let j = 0; j < V.nguoi.length; j++) if (V.hq.ai[j].song && !v.duoc.has(j) && !c.includes(j)) {
    const [ngan, dai] = thu.viSao(v, j); lan++; if (!dai || /undefined|null|NaN/.test(dai)) thieu.add(`${v.loai} bước ${v.ke}: ${JSON.stringify(V.hq.ai[j])} ${dai}`); else gap[`${v.loai}/${v.ke}/${ngan || dai.replace(/N\d|Máy|[Bb]ạn/g, '·').slice(0, 30)}`] = 1;
  }
  for (const x of v.duoc) hoi(l, [...c, x]);
}
for (let van = 0; van < 260; van++) {
  const q = may(9e6 + van), n = 5 + van % 5, p = P.tao('TEST', 0); p.mode = 'hq'; for (let i = 0; i < n; i++) P.vao(p, { tk: i.toString(16).repeat(32), ten: 'N' + i, xa: true }, 0); if (van % 2) P.nhan(p, 0, { t: 'cau', hq: 'tpMinh' }, 0, q); P.nhan(p, 0, { t: 'batdau' }, 0, q); let now = 1;
  for (let b = 0; p.pha !== 'ket' && b < 700; b++) {
    for (let i = 0; i < n && p.pha !== 'ket'; i++) {
      V = P.xem(p, i, now); const h = V.hq; if (!h) continue;
      if (p.pha === 'xem') { P.nhan(p, i, { t: 'san' }, now, q); continue; }
      if (h.hoi?.length) { hoi(null, []); P.nhan(p, i, { t: 'chon', m: h.hoi[q() * h.hoi.length | 0] }, now, q); }
      else if (h.nuoc) { const ls = Object.keys(h.nuoc); for (const l of ls) hoi(+l, []); const l = ls[q() * ls.length | 0]; P.nhan(p, i, l === undefined ? { t: 'danh' } : { t: 'danh', l: +l, m: h.nuoc[l][q() * h.nuoc[l].length | 0] }, now, q); }
    }
    now = Math.max(now + 100, P.hen(p)); P.tick(p, now, q);
  }
}
assert.equal(thieu.size, 0, 'chưa có lý do:\n' + [...thieu].slice(0, 8).join('\n'));
assert(gap['diembao/b/Cupid'] && gap['vote/a/Cupid'] && gap['vote/a/Trục Xuất'] && gap['vote/a/Tu Sĩ'], 'chưa gặp đủ trường hợp: ' + Object.keys(gap).join(' | '));
{ // Đúng cảnh user gặp: mình và người kia bị ghép Cupid, chuyển Vote của người khác sang người kia.
  const g = H.taoVan(5, may(3)), l = H.LA.indexOf('diembao'), vote = H.LA.indexOf('vote'); g.luot = 0; g.tay[0] = [l]; g.truoc = g.truoc.map(() => []); g.truoc[2] = [vote]; g.yeu = [0, 1];
  assert(!H.nuoc(g, 0, 'diembao').some(m => m.b === 1), 'Cupid phải chặn'); assert(H.nuoc(g, 0, 'diembao').some(m => m.a === 2 && m.b === 3));
}
console.log(`Đạt: ${lan} lần người bị mờ, lần nào cũng có lý do; ${Object.keys(gap).length} trường hợp khác nhau`);

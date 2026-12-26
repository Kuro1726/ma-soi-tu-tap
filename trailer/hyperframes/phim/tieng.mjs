// Ghép nhạc, tiếng động của game và lời dẫn thành tiếng của cả phim.
// node tieng.mjs <file wav ra>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SR } from '../../../game/tools/nhac-cu.mjs';
import './assets/moc.js';
// Mặc định là bản thu dàn nhạc; NHAC=hop: hộp nhạc tự viết
const nhac = (await import(process.env.NHAC === 'hop' ? './nhac-hop.mjs' : './nhac-grieg.mjs')).default;
const ra = path.resolve(process.argv[2]), { DAU, HET, mo, v1, v2, v3 } = globalThis.MOC;
process.chdir(fileURLToPath(new URL('../../..', import.meta.url)));

// ---------- Nhạc ----------
// Hai lượt với hạt ngẫu nhiên khác nhau làm hai bên tai, nên nghe rộng.
const [T, P] = [17, 41].map((h, i) => nhac(h, i)), xen = new Float32Array(T.length * 2), TO = +(process.env.TO || .8); for (let i = 0; i < T.length; i++) { xen[2 * i] = Math.tanh(T[i] * TO) * .95; xen[2 * i + 1] = Math.tanh(P[i] * TO) * .95; }
fs.writeFileSync(ra + '.f32', Buffer.from(xen.buffer));

// ---------- Tiếng động của game và lời dẫn ----------
const K = 'game/public/tieng/nho/', G = 'trailer/giong/', a = DAU, D = [];
const d = (f, t, to) => D.push([K + f + '.mp3', t, to]);
d('chia', .2, 1); d('lat', mo.no, 1.2); d('chia', mo.no + .05, 1.1); mo.may.forEach(t => d('tin', t, .55)); d('lat', mo.linh, 1);
d('lat', a.v1 + v1.ha, 1); d('chon', a.v1 + 2.1, 1); d('chon', a.v1 + v1.trom, 1); d('chia', a.v1 + v1.trao, 1.2); d('lat', a.v1 + v1.lat, 1.6); d('tin', a.v1 + v1.noi, 1.1); d('lat', a.v1 + v1.noi + .5, 1); v1.chi.forEach(t => d('danh', a.v1 + t, 1.1)); d('lat', a.v1 + v1.khoa, 1.4); d('lat', a.v1 + v1.lo, 1.5); d('hu', a.v1 + v1.lo, .8);
d('lat', a.v2 + v2.ha, 1); d('lat', a.v2 + 1.35, 1.1); d('chon', a.v2 + v2.chon, 1); d('chon', a.v2 + v2.chon + .7, 1); d('do', a.v2 + v2.thay, 1.2); d('chet', a.v2 + v2.sang + .3, .8); d('tin', a.v2 + v2.noi, 1.1); v2.cai.forEach(t => { d('tin', a.v2 + t, .9); d('danh', a.v2 + t, .6); }); d('chet', a.v2 + v2.treo, .7); d('lat', a.v2 + v2.roi, .8);
d('lat', a.v3 + 1.2, 1); v3.lu.forEach(t => { d('danh', a.v3 + t - .05, 1); d('do', a.v3 + t + .2, .9); }); d('chon', a.v3 + 6, 1); d('chon', a.v3 + 6.75, 1); d('danh', a.v3 + v3.no - .02, 1.8); d('hu', a.v3 + v3.no, 2); d('lat', a.v3 + v3.vo, 1.6); d('danh', a.v3 + v3.vo, 1.3);
const LOI = [['may', .15, 2.7, 5.2, 1.35], ['may', 2.05, 0, 2, 1.6], ['ke2', mo.linh + .1, 0, 1.2, 1.35], ['v1', a.v1 + .1, 0, 1.4, 1.6], ['ke2', a.v1 + v1.lat + .2, 2.05, 4, 1.6], ['ke', a.v1 + v1.noi + .3, 0, 1.2, 1.3], ['ke2', a.v1 + v1.lo + .3, 4.83, 6.2, 1.9],
  ['v2', a.v2 + .4, 0, 1.4, 2.5], ['ke2', a.v2 + 1.55, 7.02, 9.35, 1.7], ['sang', a.v2 + v2.sang + .1, 2.02, 4.15, 1.4], ['ke', a.v2 + v2.noi + .25, 2.05, 3.2, 1.6], ['ke', a.v2 + v2.cai[0] + .15, 4.05, 5.6, 1.6], ['ke', a.v3 + .1, 6.42, 7.4, 1.6], ['ke', a.v3 + 1.95, 8.22, 9.6, 1.6], ['tin', a.v3 + v3.ten + .6, 0, 3.1, 2.1]].map(([f, ...x]) => [f === 'sang' ? 'game/public/tieng/nd-sang-chet.mp3' : G + f + '.mp3', ...x]);
const vao = ['-f', 'f32le', '-ar', SR, '-ac', 2, '-i', ra + '.f32'], f = [], ten = { d: [], l: [] }; let k = 1;
const them = (loai, file, t, to, x, z) => { vao.push('-i', file); const o = `${loai}${k}`; f.push(`[${k}]${x !== undefined ? `atrim=${x}:${z},asetpts=PTS-STARTPTS,afade=t=out:st=${(z - x - .12).toFixed(2)}:d=0.12,` : ''}aresample=${SR},aformat=channel_layouts=stereo,volume=${to},adelay=${Math.round(t * 1000)}:all=1[${o}]`); ten[loai].push(`[${o}]`); k++; };
for (const [file, t, to] of D) them('d', file, t, to); for (const [file, t, x, z, to] of LOI) them('l', file, t, to, x, z);
f.push(`${ten.d.join('')}amix=inputs=${ten.d.length}:normalize=0,apad=whole_dur=${HET}[dong]`, `${ten.l.join('')}amix=inputs=${ten.l.length}:normalize=0,apad=whole_dur=${HET},asplit[loi][khoa]`, `[0][khoa]sidechaincompress=threshold=0.05:ratio=2:attack=60:release=450[nhe]`, `[nhe][dong][loi]amix=inputs=3:normalize=0,atrim=0:${HET},afade=t=out:st=${HET - .6}:d=0.6,alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000[ra]`);
const r = spawnSync('ffmpeg', ['-y', '-v', 'error', ...vao, '-filter_complex', f.join(';'), '-map', '[ra]', ra], { maxBuffer: 1e8 }); fs.rmSync(ra + '.f32'); if (r.status) throw new Error(String(r.stderr)); console.log('Xong tiếng', ra);

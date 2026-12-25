// Luật Hành Quyết: thử từng lá, rồi cho máy tự chơi. Chạy: node test/hanhquyet.mjs [số ván mỗi cỡ bàn]
import assert from 'node:assert/strict';
import * as H from '../hanhquyet.mjs';
import * as May from '../nguoimay.mjs';
import * as P from '../phong.mjs';
const { LA, HU, SO_LA } = H, SO = +(process.argv[2] || 1500);
const may = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const lay = (a, r) => a[Math.floor(r() * a.length)];

assert.equal(LA.length, 57); assert.equal(Object.keys(SO_LA).length, 25);

// ---------- Từng lá ----------
const r = may(7);
// Bàn sạch: người 0 tới lượt, cầm lá cần thử. vai mặc định: 0,1 là Sói, còn lại Dân.
function ban(la, n = 6) {
  const g = H.taoVan(n, r, ['soi', 'soi', ...Array(n - 2).fill('dan')]);
  g.bai = LA.map((_, l) => l).filter(l => l !== HU); g.bai.push(HU); g.tay = Array.from({ length: n }, () => []); g.truoc = Array.from({ length: n }, () => []); g.luot = 0;
  g.lay = (loai) => { const k = g.bai.findIndex(l => LA[l] === loai); assert(k >= 0, 'hết lá ' + loai); return g.bai.splice(k, 1)[0]; };
  g.dat = (i, ...ds) => ds.forEach(x => g.truoc[i].push(g.lay(x))); g.cam = (i, ...ds) => ds.map(x => { const l = g.lay(x); g.tay[i].push(l); return l; });
  g.l = g.cam(0, la)[0]; return g;
}
const o = (g, i) => g.truoc[i].map(l => LA[l]).sort().join(), thu = {
  vote() { const g = ban('vote'); assert(H.danh(g, 0, g.l, { a: 3 }, r)); assert.equal(H.soVote(g, 3), 1); assert.equal(g.luot, 1); assert.equal(g.tay[0].length, 1); },
  'đủ 7 vote'() { const g = ban('vote'); g.dat(3, ...Array(6).fill('vote')); H.danh(g, 0, g.l, { a: 3 }, r); assert(!g.song[3]); assert.equal(g.pha, 'dem'); },
  thitruong() { const g = ban('thitruong'); H.danh(g, 0, g.l, { a: 0 }, r); assert.equal(H.soVote(g, 0), 2); },
  daobac() { const g = ban('daobac'); assert(!H.danh(g, 0, g.l, { a: 1 }, r)); assert(H.danh(g, 0, g.l, { a: 2 }, r)); assert.equal(H.soVote(g, 2), 1); },
  nhansoi() { const g = ban('nhansoi'); H.danh(g, 0, g.l, { a: 2 }, r); assert.equal(H.soVote(g, 2), 2); assert.equal(g.tay[2].length, 1); for (const la of ['tieuphu', 'kepharoi']) assert.equal(H.nuoc(g, 1, la).length, 0); }, // thẻ thật: không thể bị hủy hay chuyển đi
  trucxuat() { const g = ban('trucxuat'); g.dat(3, 'vote'); assert(!H.danh(g, 0, g.l, { a: 3 }, r)); H.danh(g, 0, g.l, { a: 1 }, r); assert.deepEqual(H.nuoc(g, 1, 'vote'), []); assert(!H.nuoc(g, 2, 'vote').some(m => m.a === 1)); },
  cam() { const g = ban('cam'); H.danh(g, 0, g.l, { a: 1 }, r); assert.equal(g.luot, 2); assert.equal(o(g, 1), ''); },
  baove() { const g = ban('baove'); H.danh(g, 0, g.l, { a: 4 }, r); g.pha = 'dem'; g.dem = { vuot: 4 }; g.sau = 0; H.hetDem(g, r); assert(g.song[4]); },
  hiepuoc() { const g = ban('hiepuoc'); H.danh(g, 0, g.l, {}, r); assert.equal(g.cho.loai, 'hiepuoc'); assert.equal(g.tay[0].length, 2); H.chon(g, 0, { l: g.tay[0][0], a: 3 }, r); assert.equal(g.tay[0].length, 1); assert.equal(g.tay[3].length, 1); assert.equal(g.luot, 1); },
  tientri() { const g = ban('tientri'); H.danh(g, 0, g.l, { a: 2 }, r); assert.equal(g.cho.ai, 2); assert(H.chon(g, 2, 1, r)); assert.equal(g.trang[1], 1); assert.equal(g.trang[2], 2); assert.equal(g.nk.find(x => x.t === 'soira').ra, 'soi'); assert(g.loai.includes(g.l)); assert(!H.nuoc(g, 3, 'tientri').some(m => m.a === 2)); },
  cupid() { const g = ban('cupid'); H.danh(g, 0, g.l, { a: 1, b: 2 }, r); assert(!H.nuoc(g, 1, 'vote').some(m => m.a === 2)); assert(H.nuoc(g, 1, 'vote').some(m => m.a === 1)); },
  tieuphu() { const g = ban('tieuphu'); g.dat(2, 'vote', 'baove'); g.dat(0, 'cam'); assert.equal(H.nuoc(g, 0, 'tieuphu').length, 1); H.danh(g, 0, g.l, { a: 2, l: g.truoc[2][1] }, r); assert.equal(o(g, 2), 'vote'); },
  cobe() { const g = ban('cobe'); H.danh(g, 0, g.l, { a: 0 }, r); g.pha = 'dem'; g.dem = { vuot: 1 }; g.sau = 5; H.hetDem(g, r); assert.equal(g.cho.loai, 'cobe'); assert(!H.chon(g, 0, 1, r)); H.chon(g, 0, { a: 1, b: 3 }, r); const x = g.nk.find(x => x.t === 'tihira'); assert.equal(x.vuot, 1); assert.deepEqual(x.rieng, [0]); assert.equal(g.ngay, 2); },
  phuthuy() { const g = ban('phuthuy'); g.cursed[3] = 2; H.danh(g, 0, g.l, { a: 3, d: 1 }, r); assert(!g.song[3]); assert.equal(g.pha, 'dem'); const h = ban('phuthuy'); h.cursed[2] = 1; H.danh(h, 0, h.l, { a: 2, d: -1 }, r); assert.equal(h.cursed[2], 0); },
  anxa() { const g = ban('anxa'); g.dat(2, 'vote', 'thitruong'); H.danh(g, 0, g.l, { a: 2 }, r); assert.equal(o(g, 2), 'thitruong'); },
  diembao() { const g = ban('diembao'); g.dat(0, 'vote'); g.dat(2, 'vote'); assert(H.nuoc(g, 0, 'diembao').every(m => m.a !== 0)); assert(H.nuoc(g, 0, 'diembao').some(m => m.b === 0)); H.danh(g, 0, g.l, { a: 2, b: 4 }, r); assert.equal(o(g, 4), 'vote'); assert.equal(o(g, 2), ''); },
  phapsucam() { const g = ban('phapsucam'); H.danh(g, 0, g.l, { a: 3 }, r); assert.equal(o(g, 3), 'phapsucam'); },
  lamquyen() { const g = ban('lamquyen'); g.cam(2, 'vote'); H.danh(g, 0, g.l, { a: 2 }, r); assert.equal(g.cho.ai, 0); H.chon(g, 0, 4, r); assert.equal(H.soVote(g, 4), 1); assert.equal(g.tay[2].length, 0); const h = ban('lamquyen'); h.cam(2, 'cam'); H.danh(h, 0, h.l, { a: 2 }, r); assert.deepEqual(h.nk.find(x => x.t === 'xemtay').bai, ['cam']); },
  thosan() { const g = ban('thosan'); g.dat(0, 'vote', 'thitruong', 'vote', 'vote'); g.dat(3, 'vote', 'vote', 'vote', 'vote'); g.dat(4, 'tusi'); assert(H.danh(g, 0, g.l, { a: 0 }, r)); assert.equal(g.cho.ai, 0); assert(!H.chon(g, 0, 0, r)); assert(!H.chon(g, 0, 4, r)); assert(!H.chon(g, 3, 1, r)); assert(H.chon(g, 0, 3, r)); assert.deepEqual(H.phieuCuoi(g).slice(0, 4), [5, 0, 0, 6]); assert.equal(g.luot, 1);
    const u = ban('thosan'); u.dat(2, 'vote', 'vote'); H.danh(u, 0, u.l, { a: 2 }, r); assert.equal(o(u, 2), 'thosan,vote,vote'); assert.equal(u.cho.ai, 2); H.chon(u, 2, 0, r); assert.deepEqual(H.phieuCuoi(u).slice(0, 3), [1, 0, 2]); },
  bachia() { const g = ban('bachia'); g.cam(2, 'cam', 'vote'); H.danh(g, 0, g.l, { a: 2 }, r); const con = g.tay[0].filter(l => l !== g.l).slice(); assert.equal(g.tay[2].length, 1); const m = g.nk.filter(x => x.t === 'matlagi'); assert.equal(m.length, 1); assert.equal(m[0].rieng.join(), '2,0'); assert(['cam', 'vote'].includes(m[0].la)); // lá về tay người đánh, chỉ hai người biết
    assert(con.some(l => LA[l] === m[0].la)); assert(g.nk.filter(x => !x.rieng).every(x => x.t !== 'matla' || !x.la)); assert(!g.bo.some(l => LA[l] === m[0].la)); },
  soitrang() { const g = ban('soitrang', 7); g.vai[2] = 'soi'; H.danh(g, 0, g.l, { a: 1, b: 2 }, r); g.pha = 'dem'; g.dem = { vuot: 1 }; g.sau = 0; H.hetDem(g, r); assert(!g.song[1]); },
  tusi() { const g = ban('tusi'); H.danh(g, 0, g.l, { a: 3 }, r); assert(!H.nuoc(g, 1, 'vote').some(m => m.a === 3)); g.cam(1, 'vote'); g.cam(2, 'vote'); H.tuDong(g, r); H.tuDong(g, r); if (g.luot === 3) assert.equal(o(g, 3).includes('tusi'), false); },
  quantoa() { const g = ban('vote'); g.dat(5, 'quantoa'); g.dat(2, 'vote', 'vote'); g.dat(3, 'vote'); g.bai = [HU]; H.danh(g, 0, g.l, { a: 3 }, r); assert.equal(g.cho.loai, 'quantoa'); assert.equal(g.cho.ai, 5); H.chon(g, 5, 3, r); assert(!g.song[3]); },
  'hòa không Quan Tòa'() { const g = ban('vote'); g.dat(2, 'vote'); g.bai = [HU]; H.danh(g, 0, g.l, { a: 3 }, r); assert.equal(H.conSong(g).length, 6); assert.equal(g.pha, 'dem'); },
  cuoptrang() { const g = ban('cuoptrang'); H.danh(g, 0, g.l, { a: 4 }, r); g.dat(4, 'tusi'); g.dat(3, 'vote'); g.dat(3, 'vote'); const [v] = g.cam(4, 'thitruong'), [x] = g.cam(1, 'daobac'); g.truoc[3].pop(); g.bai = [HU]; H.danh(g, 1, x, { a: 3 }, r);
    assert(g.them && g.pha === 'ngay'); assert.equal(g.luot, 4); assert.equal(o(g, 4), ''); H.danh(g, 4, v, { a: 2 }, r); assert.equal(g.cho, null); assert(g.pha === 'dem' && !g.them); assert(g.song[2] && g.song[3]); // 2 vote đều nhau: hòa
    const u = ban('vote'); u.dat(5, 'cuoptrang', 'cam'); u.bai = [HU]; H.danh(u, 0, u.l, { a: 3 }, r); assert(!u.song[3]); assert(u.nk.some(x => x.t === 'matluot' && x.i === 5)); // Cấm ăn mất lượt thêm
    const e = ban('vote'); e.dat(0, 'cuoptrang'); const [h] = e.cam(0, 'hiepuoc'); e.bai = [HU]; H.danh(e, 0, e.l, { a: 3 }, r); assert.equal(e.luot, 0); H.danh(e, 0, h, {}, r); assert.equal(e.pha, 'dem'); assert(!e.song[3]); }, // hết bài rút vẫn không kẹt
  kepharoi() { const g = ban('kepharoi'); g.dat(2, 'vote', 'baove'); assert(H.nuoc(g, 0, 'kepharoi').every(m => LA[m.l] !== 'vote')); H.danh(g, 0, g.l, { a: 2, l: g.truoc[2][1], b: 4 }, r); assert.equal(o(g, 4), 'baove'); },
  'lá không đánh được thì hủy'() { const g = ban('anxa'); assert(H.danh(g, 0, g.l, undefined, r)); assert(g.nk.some(x => x.t === 'huy')); },
  'sói không chết vì Vuốt Sói'() { const g = ban('vote'); g.pha = 'dem'; g.dem = { vuot: 0 }; g.sau = 5; H.hetDem(g, r); assert(g.song[0]); assert.equal(g.ngay, 2); assert.equal(g.luot, 0); }
};
// Vai nâng cao: 0,1 là Sói, 2 Kẻ Phản Bội, 3 Thiên Sứ, còn lại Dân.
const nc = (la, luat, n = 8) => { const g = ban(la, n); g.vai = ['soi', 'soi', 'phanboi', 'thiensu', ...Array(n - 4).fill('dan')]; Object.assign(g.luat, luat); return g; };
Object.assign(thu, {
  'bộ vai nâng cao'() { const b = (n, thiensu, phanboi) => H.boVai(n, { thiensu, phanboi }).join(); assert.equal(b(7, 1, 1), 'soi,soi,thiensu,phanboi,dan,dan,dan'); assert.equal(b(8, 1, 1), 'soi,soi,thiensu,phanboi,dan,dan,dan,dan'); assert.equal(b(9, 1, 1), 'soi,soi,thiensu,phanboi,dan,dan,dan,dan,dan'); assert.equal(b(8, 1, 0), 'soi,soi,soi,thiensu,dan,dan,dan,dan'); assert.equal(b(8, 0, 1), 'soi,soi,phanboi,dan,dan,dan,dan,dan'); assert.equal(b(6, 1, 1), 'soi,soi,dan,dan,dan,dan'); },
  'soi Thiên Sứ ra Sói, soi Kẻ Phản Bội ra Dân'() { for (const [a, ra] of [[3, 'soi'], [2, 'dan']]) { const g = nc('tientri'); H.danh(g, 0, g.l, { a: 4 }, r); H.chon(g, 4, a, r); assert.equal(g.nk.find(x => x.t === 'soira').ra, ra); } },
  'Dao Bạc không làm lộ Kẻ Phản Bội cho Sói'() { const g = nc('daobac'); assert(H.nuoc(g, 0, 'daobac').some(m => m.a === 2)); assert(!H.nuoc(g, 0, 'daobac').some(m => m.a === 1)); assert(!H.nuoc(g, 2, 'daobac').some(m => m.a === 0)); g.luat.haiPhia = true; assert(!H.nuoc(g, 0, 'daobac').some(m => m.a === 2)); },
  'Kẻ Phản Bội không chết vì Vuốt Sói'() { const g = nc('vote'); g.pha = 'dem'; g.dem = { vuot: 2 }; g.sau = 5; H.hetDem(g, r); assert(g.song[2]); },
  'Thiên Sứ chết ban ngày'() { for (const tsThua of [true, false]) { const g = nc('vote', { tsThua }); g.dat(3, ...Array(6).fill('vote')); H.danh(g, 0, g.l, { a: 3 }, r); assert.equal(g.thang, tsThua ? 'soi' : null); } const g = nc('vote'); g.pha = 'dem'; g.dem = { vuot: 3 }; g.sau = 5; H.hetDem(g, r); assert(!g.song[3]); assert.equal(g.thang, null); },
  'cách đếm để xét thắng'() { // còn 2 Sói, Phản Bội, Thiên Sứ và 2 Dân; đêm xuống một Dân chết
    for (const [luat, k] of [[{}, 'soi'], [{ tinhTS: false }, 'soi']]) { const g = nc('vote', luat); g.song = [true, true, true, true, true, true, false, false]; g.pha = 'dem'; g.dem = { vuot: 4 }; g.sau = 5; H.hetDem(g, r); assert.equal(g.thang, k); }
    for (const [luat, k] of [[{}, null], [{ tinhTS: false }, 'soi'], [{ tinhPB: true }, 'soi']]) { const g = nc('vote', luat); g.song = [true, true, true, true, true, true, true, false]; g.pha = 'dem'; g.dem = { vuot: 4 }; g.sau = 5; H.hetDem(g, r); assert.equal(g.thang, k, JSON.stringify(luat)); } },
  'hết Sói thì Dân thắng dù Kẻ Phản Bội còn'() { const g = nc('vote'); g.song[1] = false; g.dat(0, ...Array(6).fill('vote')); H.danh(g, 0, g.l, { a: 0 }, r); assert.equal(g.thang, 'dan'); }
});
// ---------- Luật nhà ----------
// Hết ngày bằng Sói Hú: người 0 bỏ một lá Vote rồi rút trúng Sói Hú. dat: lá đặt sẵn trước mặt từng người.
const huNgay = (luat, dat, n = 7, vai = null) => { const g = ban('vote', n); if (vai) g.vai = vai; Object.assign(g.luat, luat); for (const [i, ds] of Object.entries(dat)) g.dat(+i, ...ds); g.bai.unshift(g.bai.pop()); assert(H.danh(g, 0, g.l, { a: 6 }, r)); return g; };
const chetAi = g => g.song.map((s, i) => s ? -1 : i).filter(i => i >= 0).join();
Object.assign(thu, {
  'luật nhà: hòa vote không có Quan Tòa'() {
    const hai = { 3: ['vote', 'vote'], 4: ['vote', 'vote'] }; assert.equal(chetAi(huNgay({}, hai)), ''); assert.equal(chetAi(huNgay({ hoaVote: 'chet' }, hai)), '3,4');
    const ra = new Set(Array.from({ length: 40 }, () => chetAi(huNgay({ hoaVote: 'boc' }, hai)))); assert.deepEqual([...ra].sort(), ['3', '4']);
    assert.equal(chetAi(huNgay({ hoaVote: 'chet' }, { 3: ['vote', 'vote'] })), '3'); // không hòa thì như thường
  },
  'luật nhà: cùng chết thì chết xong cả nhóm mới xét thắng'() {
    const V = ['dan', 'soi', 'soi', 'dan', 'dan', 'dan', 'dan'], g = huNgay({ hoaVote: 'chet' }, { 1: ['vote', 'vote'], 2: ['vote', 'vote'], 3: ['vote', 'vote'] }, 7, V); assert.equal(chetAi(g), '1,2,3'); assert.equal(g.thang, 'dan'); assert.equal(g.nk.filter(x => x.t === 'ket').length, 1);
    const g2 = huNgay({ hoaVote: 'chet' }, { 3: ['vote', 'vote'], 4: ['vote', 'vote'] }, 7, V); assert.equal(g2.thang, null); assert.equal(g2.pha, 'dem'); g2.dem.vuot = 1; H.hetDem(g2, r); assert.equal(g2.luot, 5); // ngày sau bắt đầu từ bên trái những người vừa chết
  },
  'luật nhà: người giữ Quan Tòa cũng hòa vote'() {
    const D = { 3: ['vote', 'vote', 'quantoa'], 4: ['vote', 'vote'] }, g = huNgay({}, D); assert.equal(g.cho.loai, 'quantoa'); assert.equal(g.cho.ai, 3);
    const g2 = huNgay({ qtHoa: false }, D); assert.equal(g2.cho, null); assert.equal(chetAi(g2), ''); assert.equal(chetAi(huNgay({ qtHoa: false, hoaVote: 'chet' }, D)), '3,4');
    assert.equal(huNgay({ qtHoa: false }, { 3: ['vote', 'vote'], 4: ['vote', 'vote'], 5: ['quantoa'] }).cho.ai, 5); // không nằm trong nhóm hòa thì vẫn được chọn
  },
  'luật nhà: Ba Chĩa, Lạm Quyền rút bù'() {
    for (const bu of [false, true]) {
      const g = ban('bachia'); g.luat.bcBu = bu; g.cam(3, 'cam', 'cam'); assert(H.danh(g, 0, g.l, { a: 3 }, r)); assert.equal(g.tay[3].length, bu ? 2 : 1); assert.equal(g.tay[0].length, 2);
      const h = ban('lamquyen'); h.luat.lqBu = bu; h.cam(3, 'vote', 'cam'); assert(H.danh(h, 0, h.l, { a: 3 }, r)); assert(H.chon(h, 0, 4, r)); assert.equal(h.tay[3].length, bu ? 2 : 1); assert.equal(h.luot, 1);
    }
    const g = ban('bachia'); g.luat.bcBu = true; g.cam(3, 'cam'); g.bai.unshift(g.bai.pop()); H.danh(g, 0, g.l, { a: 3 }, r); assert.equal(g.pha, 'dem'); // rút bù trúng Sói Hú thì hết ngày
  },
  'luật nhà: Tiều Phu lên mình'() { for (const tpMinh of [false, true]) { const g = ban('tieuphu'); g.luat.tpMinh = tpMinh; g.dat(0, 'thitruong', 'vote'); g.dat(3, 'baove'); const m = H.nuoc(g, 0, 'tieuphu').filter(x => x.a === 0); assert.equal(m.length, tpMinh ? 1 : 0); if (tpMinh) { assert(H.danh(g, 0, g.l, m[0], r)); assert.equal(H.soVote(g, 0), 1); } } },
  'luật nhà: hết giờ thì mất lượt'() {
    const g = ban('vote'); assert(!H.boLuot(g, r)); g.luat.danhHo = false; const tay = [...g.tay[0]]; for (let k = 0; k < 6; k++) { assert.equal(g.luot, k); assert(H.boLuot(g, r)); } assert.deepEqual(g.tay[0], tay); assert.equal(g.luot, 0); assert(!H.matLuot(g)); // cả vòng bỏ lượt thì app đánh hộ
  }
});
let hong = 0; for (const [t, f] of Object.entries(thu)) try { f(); } catch (e) { hong++; console.log(`HỎNG ${t}: ${String(e.message).split('\n').slice(0, 6).join(' ')}`); }
console.log(`Từng lá: ${Object.keys(thu).length - hong}/${Object.keys(thu).length} đạt`);

// ---------- Máy tự chơi ----------
// Dùng đúng người máy sẽ ngồi trong game.
function kiem(g) {
  const all = [...g.bai, ...g.bo, ...g.loai, ...g.tay.flat(), ...g.truoc.flat()].sort((a, b) => a - b);
  assert.equal(all.length, LA.length, 'mất hoặc thừa lá'); assert(all.every((l, k) => l === k), 'lá trùng');
  if (g.pha === 'ngay' && !g.cho) { assert(g.song[g.luot], 'tới lượt người chết'); assert(H.conSong(g).every(i => H.soVote(g, i) < H.DU), 'đủ 7 vote mà còn sống'); }
}
const cot = [], huyTong = {}, danhTong = {};
const KIEU = [['', null], ['Phản Bội', { phanboi: true }], ['Thiên Sứ', { thiensu: true }], ['cả hai', { thiensu: true, phanboi: true }], ['cả hai, không luật TS chết', { thiensu: true, phanboi: true, tsThua: false }]];
for (let n = H.IT; n <= H.NHIEU; n++) for (const [ten, them] of KIEU) {
  if (them && n < H.NANG_CAO) continue; const k = { soi: 0, dan: 0 }, vi = {}; let ngay = 0, luot = 0, dai = 0, maxNgay = 0;
  for (let v = 0; v < SO; v++) {
    const q = may(n * 1e6 + v); const vai = them && H.boVai(n, them).map(x => [q(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); let g = H.taoVan(n, q, vai, them?.tsThua === false ? { tsThua: false } : {}), b = 0; const nghi = May.taoNghi(n, q, H.soSoi(n, them)); let doc = 0;
    while (!g.thang) {
      if (++b > 5000) throw new Error('ván không kết thúc');
      if (v % 50 === 0) g = JSON.parse(JSON.stringify(g)); // ván phải sống sót khi lưu và nạp lại
      if (g.pha === 'ngay' && !g.cho && g.tay[g.luot].length) {
        const i = g.luot, { l, m } = May.danh(g, i, nghi, q); danhTong[LA[l]] = (danhTong[LA[l]] || 0) + 1; if (!m) huyTong[LA[l]] = (huyTong[LA[l]] || 0) + 1;
        assert(H.danh(g, i, l, m, q), 'nước hợp lệ bị từ chối ' + LA[l]); luot++;
      } else if (g.cho) assert(H.chon(g, g.cho.ai, May.chon(g, nghi, q), q), 'người máy chọn sai ' + g.cho?.loai);
      else assert(H.tuDong(g, q), 'kẹt ở ' + g.pha + ' ' + g.cho?.loai);
      for (; doc < g.nk.length; doc++) { const x = g.nk[doc]; May.hoc(g, nghi, x); if (x.t === 'soira') g.nk.push(May.noi(g, x, q)); }
      kiem(g);
    }
    k[g.thang]++; ngay += g.ngay; maxNgay = Math.max(maxNgay, g.ngay); for (const c of g.chet) vi[c.vi] = (vi[c.vi] || 0) + 1;
  }
  const chet = Object.values(vi).reduce((a, b) => a + b, 0);
  cot.push({ 'số người': n, thêm: ten, 'Sói thắng %': Math.round(k.soi / SO * 100), 'ngày/ván': +(ngay / SO).toFixed(1), 'lượt/ngày': +(luot / ngay).toFixed(1), 'nhiều ngày nhất': maxNgay, 'chết vì': Object.entries(vi).sort((a, b) => b[1] - a[1]).map(([a, b]) => `${a} ${Math.round(b / chet * 100)}%`).join(', ') });
}
console.table(cot);
console.log('Lá bị hủy vì không đánh được:', Object.entries(huyTong).map(([a, b]) => `${a} ${(b / danhTong[a] * 100).toFixed(1)}%`).join(', ') || 'không có');

// ---------- Cả phòng ----------
// Người thật bấm bừa, người máy tự chơi, có người rớt mạng. Đổi thứ người xem không được biết thì màn hình phải y nguyên.
const tk = i => String(i).repeat(32).slice(0, 32); let van = 0, lanThu = 0;
function doiBiMat(p, i, q) {
  const s = JSON.parse(JSON.stringify(p)), g = s.g, kh = g.vai.map((_, j) => j).filter(j => j !== i);
  if (!g.cho) { // xào bài trên tay người khác với phần rút còn lại, giữ chỗ của Sói Hú
    const hu = g.bai.indexOf(HU), kho = [...g.bai.filter(l => l !== HU), ...kh.flatMap(j => g.tay[j])].sort(() => q() - .5);
    for (const j of kh) g.tay[j] = g.tay[j].map(() => kho.pop()); if (hu >= 0) kho.splice(hu, 0, HU); g.bai = kho;
  }
  const nhin = P.xem(p, i, 1).hq, biet = new Set([...nhin.dong, ...nhin.nk.filter(x => x.t === 'tsxem').map(x => x.a)]), doi = kh.filter(j => !biet.has(j)); // ai i chưa biết vai thì đổi được
  { const v = doi.map(j => g.vai[j]).sort(() => q() - .5); if (g.vai[i] !== 'soi' || nhin.dong.length || p.pha !== 'xem') doi.forEach((j, k) => { g.vai[j] = v[k]; }); }
  if (g.dem && g.dem.vuot !== i) g.dem.vuot = kh.filter(j => g.song[j] && j !== i)[0];
  const A = JSON.stringify(P.xem(s, i, 1)), B = JSON.stringify(P.xem(p, i, 1)); let k = 0; while (A[k] === B[k] && k < A.length) k++;
  assert(A === B, `…${A.slice(k - 60, k + 40)}… khác …${B.slice(k - 60, k + 40)}… lộ bài cho người ${i} ở pha ${p.pha}`); lanThu++;
}
for (let v = 0; v < SO / 3; v++) {
  const q = may(5e7 + v), n = 5 + v % 5, that = 1 + v % 4; let now = 1000; const p = P.tao('TEST', now);
  for (let i = 0; i < that; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: true }, now); P.nhan(p, 0, { t: 'mode', mode: 'hq' }, now, q); assert(P.xem(p, 0, now).loi);
  while (p.nguoi.length < n) P.nhan(p, 0, { t: 'may' }, now, q); for (const k of ['thiensu', 'phanboi', 'haiPhia', 'tsThua', 'tinhTS', 'tinhPB', 'qtHoa', 'bcBu', 'lqBu', 'tpMinh', 'danhHo', 'hoaVote:' + lay(H.HOAVOTE, q)]) if (q() < .5) assert.equal(P.nhan(p, 0, { t: 'cau', hq: k }, now, q), 'all'); for (const k of ['hoaVote', 'hoaVote:x', 'hoaVote:']) assert.equal(P.nhan(p, 0, { t: 'cau', hq: k }, now, q), null); assert.equal(P.nhan(p, 0, { t: 'cau', hq: 'constructor' }, now, q), null); assert.equal(P.nhan(p, 0, { t: 'batdau' }, now, q), 'all'); for (const k of Object.keys(H.LUAT)) assert.equal(p.g.luat[k], p.cau.hq[k], 'ván không theo luật đã chọn: ' + k);
  for (let b = 0; p.pha !== 'ket'; b++) {
    if (b > 6000) throw new Error('phòng kẹt ở ' + p.pha);
    const i = Math.floor(q() * that), h = P.xem(p, i, now).hq; if (q() < .2) doiBiMat(p, i, q);
    if (p.pha === 'xem') P.nhan(p, i, { t: 'san' }, now, q);
    else if (q() < .05) { P.matMang(p, tk(i), now); } else if (p.nguoi[i].mat && q() < .3) P.vao(p, { tk: tk(i) }, now);
    else if (h.nuoc && q() < .8) { const l = +lay(Object.keys(h.nuoc), q); if (l >= 0) assert.equal(P.nhan(p, i, { t: 'danh', l, m: lay(h.nuoc[l], q) }, now, q), 'all', 'nước gửi xuống máy bị từ chối'); }
    else if (h.hoi) assert.equal(P.nhan(p, i, { t: 'chon', m: lay(h.hoi, q) }, now, q), 'all');
    else if (p.pha === 'hnhan' && h.thuc && h.buoc === 'thiensu') { const da = h.nk.some(x => x.t === 'tsxem'); assert.equal(P.nhan(p, i, { t: 'chon', m: { a: (i + 1) % n } }, now, q), da ? null : 'toi'); }
    else { if (!h.nuoc) for (const x of [{ t: 'danh', l: 3, m: { a: 1 } }, { t: 'chon', m: { a: 0 } }, { t: 'danh' }, { t: 'chon', m: null }]) assert.equal(P.nhan(p, i, x, now, q), null, 'đánh khi không tới lượt'); P.nhan(p, i, { t: 'san' }, now, q); }
    if (p.pha === 'ngay') { const truoc = p.chat.length, song = p.g.song[i], r = P.nhan(p, i, { t: 'chat', chu: 'a' }, now, q); if (r && !song) { assert(p.chat.at(-1).ma); for (let j = 0; j < that; j++) if (p.g.song[j]) assert(!P.xem(p, j, now).chat.some(x => x.ma), 'người sống đọc được lời người chết'); } else if (r) assert(!p.chat.at(-1).ma); else assert.equal(p.chat.length, truoc); }
    const k = P.hen(p); assert(Number.isFinite(k)); now = Math.max(now + 200, Math.min(k, now + 15000)); assert.notEqual(P.tick(p, now, q), 'xoa');
  }
  const k = P.xem(p, 0, now); assert(/thắng/.test(k.kq.ketQua)); assert.equal(k.hq.vaiHet.length, n); van++;
  for (let i = 0; i < that; i++) P.vao(p, { tk: tk(i) }, now); P.nhan(p, p.nguoi.findIndex(x => x.id === p.chu), { t: 'vanmoi' }, now, q); assert.equal(p.pha, 'cho'); assert(!p.g);
}
{ // Đầu ván: xem lá thì Sói chưa biết đồng bọn, tới đoạn nhận mặt mới biết; Dân không thấy gì.
  const q = may(77), p = P.tao('TEST', 0); p.mode = 'hq'; for (let i = 0; i < 8; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: true }, 0); assert.equal(P.nhan(p, 0, { t: 'batdau' }, 0, q), 'all');
  const soi = p.g.vai.map((x, i) => x === 'soi' ? i : -1).filter(i => i >= 0), xem = i => P.xem(p, i, 1); assert.equal(soi.length, 3); assert.equal(xem(0).hq.soSoi, 3);
  for (let i = 0; i < 8; i++) assert.deepEqual(xem(i).hq.dong, []); for (let i = 0; i < 8; i++) P.nhan(p, i, { t: 'san' }, 10, q);
  assert.equal(p.pha, 'hnhan'); assert.equal(xem(0).tieng.f, 'hq-nhan'); for (let i = 0; i < 8; i++) { assert.deepEqual(xem(i).hq.dong, soi.includes(i) ? soi.filter(j => j !== i) : []); assert.equal(P.nhan(p, i, { t: 'danh', l: p.g.tay[i][0], m: {} }, 20, q), null); }
  P.tick(p, P.hen(p), q); assert.equal(p.pha, 'ngay'); assert.equal(xem(0).tieng.f, 'hq-bd'); assert.equal(xem(0).tieng.k, 2);
}
{ // Kẻ Phản Bội và Thiên Sứ được gọi riêng, sau khi Sói đã nhắm mắt.
  for (const haiPhia of [false, true]) {
    const q = may(78), p = P.tao('TEST', 0); p.mode = 'hq'; for (let i = 0; i < 8; i++) P.vao(p, { tk: tk(i), ten: 'N' + i, xa: true }, 0); for (const k of ['thiensu', 'phanboi', ...(haiPhia ? ['haiPhia'] : [])]) P.nhan(p, 0, { t: 'cau', hq: k }, 0, q); P.nhan(p, 0, { t: 'batdau' }, 0, q);
    const o = v => p.g.vai.map((x, i) => x === v ? i : -1).filter(i => i >= 0), soi = o('soi'), [pb] = o('phanboi'), [ts] = o('thiensu'), xem = i => P.xem(p, i, 1).hq, tiep = () => P.tick(p, P.hen(p), q); for (let i = 0; i < 8; i++) P.nhan(p, i, { t: 'san' }, 10, q);
    assert.equal(p.tieng.f, haiPhia ? 'hq-nhan2' : 'hq-nhan'); assert(xem(soi[0]).thuc && !xem(ts).thuc); assert.equal(xem(pb).thuc, haiPhia); assert.deepEqual(xem(pb).dong, haiPhia ? soi : []); assert.equal(xem(soi[0]).dong.includes(pb), haiPhia); assert.equal(xem(soi[0]).dongPB, haiPhia ? pb : -1);
    if (!haiPhia) { tiep(); assert.equal(p.tieng.f, 'hq-phanboi'); assert.deepEqual(xem(pb).dong, soi); assert(xem(pb).thuc && !xem(soi[0]).thuc); assert.equal(P.nhan(p, ts, { t: 'chon', m: { a: 0 } }, 20, q), null); }
    tiep(); assert.equal(p.tieng.f, 'hq-thiensu'); assert.equal(P.nhan(p, pb, { t: 'chon', m: { a: 0 } }, 20, q), null); assert.equal(P.nhan(p, ts, { t: 'chon', m: { a: ts } }, 20, q), null); if (haiPhia) assert.equal(P.nhan(p, ts, { t: 'chon', m: { a: pb } }, 20, q), 'toi'); assert.equal(P.nhan(p, ts, { t: 'chon', m: { a: soi[0] } }, 20, q), haiPhia ? null : 'toi');
    assert.equal(xem(ts).nk.find(x => x.t === 'tsxem').vai, haiPhia ? 'phanboi' : 'soi'); assert(!xem(pb).nk.some(x => x.t === 'tsxem')); tiep(); assert.equal(p.pha, 'ngay'); assert.equal(p.tieng.f, 'hq-bd2'); assert.deepEqual(xem(0).co, ['thiensu', 'phanboi']);
  }
}
console.log(`Cả phòng: ${van} ván, ${lanThu} lần thử lộ bài`);
if (hong) process.exit(1); console.log(`Đạt: ${SO * cot.length} ván máy tự chơi, không mất lá, không kẹt`);

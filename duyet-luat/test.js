// Chạy: node test.js
const assert = require('node:assert/strict'), O = require('./one-night.js');
const tam = seed => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
const TEN = 'An Bình Chi Dũng Giang Hà Khôi Linh Minh Nga Oanh Phúc Quân'.split(' ');
const X = (vai, phieu) => { const r = O.xetThang(vai, phieu); return [r.ketQua, r.chet.sort().join(), r.thang.sort().join()]; };

// Từng trường hợp thắng thua, viết tay theo bảng luật.
const ca = [
  ['Sói chết', ['soi', 'dan', 'dan'], [1, 0, 0], ['Dân thắng', '0', '1,2']],
  ['Dân chết, Sói sống', ['soi', 'dan', 'theosoi'], [1, 0, 1], ['Sói thắng', '1', '0,2']],
  ['Kẻ Theo Sói chết thay', ['soi', 'dan', 'theosoi'], [2, 2, 0], ['Sói thắng', '2', '0,2']],
  ['Vòng tròn, có Sói', ['soi', 'dan', 'dan'], [1, 2, 0], ['Sói thắng', '', '0']],
  ['Vòng tròn, không Sói', ['tientri', 'dan', 'dan'], [1, 2, 0], ['Dân thắng', '', '0,1,2']],
  ['Hòa phiếu, có Sói', ['soi', 'dan', 'dan', 'trom'], [1, 0, 0, 1], ['Dân thắng', '0,1', '1,2,3']],
  ['Chán Đời chết một mình', ['soi', 'chandoi', 'dan'], [1, 0, 1], ['Kẻ Chán Đời thắng', '1', '1']],
  ['Chán Đời và Sói cùng chết', ['soi', 'chandoi', 'dan', 'dan'], [1, 0, 0, 1], ['Dân và Kẻ Chán Đời cùng thắng', '0,1', '1,2,3']],
  ['Thợ Săn kéo Sói', ['soi', 'thosan', 'dan'], [1, 0, 1], ['Dân thắng', '0,1', '1,2']],
  ['Thợ Săn kéo Thợ Săn kéo Sói', ['thosan', 'thosan', 'soi', 'dan'], [1, 2, 0, 0], ['Dân thắng', '0,1,2', '0,1,3']],
  ['Không Sói, giết nhầm', ['tientri', 'dan', 'dan'], [1, 0, 1], ['Không ai thắng', '1', '']],
  ['Không Sói, Theo Sói thoát', ['theosoi', 'dan', 'dan'], [1, 0, 1], ['Kẻ Theo Sói thắng', '1', '0']],
  ['Không Sói, chỉ Theo Sói chết', ['theosoi', 'dan', 'dan'], [1, 0, 0], ['Không ai thắng', '0', '']],
  ['Không Sói, Chán Đời chết', ['chandoi', 'dan', 'dan'], [1, 0, 0], ['Kẻ Chán Đời thắng', '0', '0']],
  ['Không Sói, Chán Đời chết, có Theo Sói', ['chandoi', 'theosoi', 'dan'], [1, 0, 0], ['Kẻ Theo Sói và Kẻ Chán Đời cùng thắng', '0', '0,1']],
  ['Phiếu trống', ['soi', 'dan', 'dan'], [null, null, null], ['Sói thắng', '', '0']]
];
for (const [t, v, p, mong] of ca) assert.deepEqual(X(v, p), mong, t);

// 40.000 đêm ngẫu nhiên: không mất lá, đúng việc từng vai.
let dem = 0, soBuoc = 0;
for (let n = 3; n <= 10; n++) for (let s = 0; s < 5000; s++) {
  const rng = tam(n * 100003 + s * 7919), vai = O.boVai(n, s % 2 === 1);
  assert.equal(vai.length, n + 3);
  assert.equal(vai.filter(v => v === 'soi').length, 2);
  assert.equal(vai.filter(v => v === 'nhanban').length, s % 2);
  const ban = O.chia(vai, n, rng), { ban: b, buoc } = O.chayDem(ban, TEN, rng);
  const id = [...b.nguoi, ...b.giua].map(l => l.id).sort((x, y) => x - y);
  assert.deepEqual(id, [...Array(n + 3).keys()], 'mất hoặc trùng lá');
  assert.deepEqual([...b.nguoi, ...b.giua].map(l => l.vai).sort(), [...vai].sort());
  assert.deepEqual(ban.nguoi.map(l => l.vai), ban.goc, 'bàn gốc bị sửa');
  // Lá chỉ được đổi ở bước của vai có quyền đổi.
  for (let i = 1; i < buoc.length; i++) {
    const a = buoc[i - 1], c = buoc[i], khacNhau = c.nguoi.filter((l, k) => l.id !== a.nguoi[k].id).length;
    if (!['trom', 'gayroi', 'say', 'nhanban'].includes(c.vai)) assert.equal(khacNhau, 0, c.vai);
    if (['trom', 'gayroi'].includes(c.vai) && c.ai.length) assert.equal(khacNhau, 2);
    if (c.vai === 'say' && c.ai.length) assert.equal(khacNhau, 1);
    if (c.vai === 'gayroi' && c.ai.length) assert.ok(!c.dung.includes(c.ai[0]), 'Gây Rối đụng lá mình');
  }
  // Mỗi vai trong bộ có việc đêm đều được gọi, kể cả khi nằm giữa bàn.
  for (const v of new Set(vai)) if (!['dan', 'thosan', 'chandoi'].includes(v)) assert.ok(buoc.some(x => x.vai === v), 'thiếu lượt gọi ' + v);
  const phieu = b.nguoi.map((_, i) => { let p; do p = Math.floor(rng() * n); while (p === i); return p; });
  const cuoi = b.nguoi.map(O.vaiLa), r = O.xetThang(cuoi, phieu);
  if (r.thang.some(i => cuoi[i] === 'soi')) assert.ok(!r.thang.some(i => O.VAI[cuoi[i]].phe === 'dan'), 'Dân và Sói cùng thắng');
  assert.ok(!r.chet.some(i => cuoi[i] === 'soi') || !r.thang.some(i => cuoi[i] === 'soi'));
  dem++; soBuoc += buoc.length;
}
assert.throws(() => O.boVai(11));
console.log(`Đạt: ${ca.length} tình huống, ${dem} đêm ngẫu nhiên, ${soBuoc} bước.`);

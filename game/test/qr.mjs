// Kiểm tra mã QR: so với ví dụ trong chuẩn ISO 18004, rồi đọc ngược lại bằng bộ giải mã viết riêng (không dùng lại hàm xếp ô của qr.js).
import fs from 'node:fs'; import assert from 'node:assert';
const QR = new Function(fs.readFileSync(new URL('../public/qr.js', import.meta.url), 'utf8') + ';return QR')();
const hex = s => s.split(' ').map(x => parseInt(x, 16));
assert.deepEqual(QR.suaLoi(hex('10 20 0C 56 61 80 EC 11 EC 11 EC 11 EC 11 EC 11'), 10), hex('A5 24 D4 C1 ED 36 C7 87 2C 55'), 'sửa lỗi khác ví dụ của chuẩn');
const DD = ['101010000010010', '101000100100101', '101111001111100', '101101101001011', '100010111111001', '100000011001110', '100111110010111', '100101010100000']; // bảng định dạng mức M của chuẩn
DD.forEach((x, i) => assert.equal(QR.dinhDang(i).toString(2).padStart(15, '0'), x, 'định dạng mặt nạ ' + i));
const KH = { 21: [1, 16, 10], 25: [1, 28, 16], 29: [1, 44, 26], 33: [2, 32, 18], 37: [2, 43, 24], 41: [4, 27, 16] };
function doc(b) {
  const n = b.length, [k, d, e] = KH[n];
  const f1 = [...[0, 1, 2, 3, 4, 5, 7, 8].map(c => b[8][c]), ...[7, 5, 4, 3, 2, 1, 0].map(r => b[r][8])].join(''); // góc trên trái
  const f2 = [...[1, 2, 3, 4, 5, 6, 7].map(i => b[n - i][8]), ...[8, 7, 6, 5, 4, 3, 2, 1].map(i => b[8][n - i])].join('');
  assert.equal(f1, f2, 'hai bản định dạng khác nhau'); const m = DD.indexOf(f1); assert(m >= 0, 'định dạng lạ'); assert.equal(b[n - 8][8], 1);
  const ham = (r, c) => r === 6 || c === 6 || r < 9 && c < 9 || r < 9 && c >= n - 8 || r >= n - 8 && c < 9 || n > 21 && r >= n - 9 && r <= n - 5 && c >= n - 9 && c <= n - 5;
  const nen = (r, c) => [(r + c) % 2 === 0, r % 2 === 0, c % 3 === 0, (r + c) % 3 === 0, (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r * c) % 2 + (r * c) % 3 === 0, ((r * c) % 2 + (r * c) % 3) % 2 === 0, ((r + c) % 2 + (r * c) % 3) % 2 === 0][m];
  const bit = []; let r = n - 1, huong = -1;
  for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c = 5; for (; r >= 0 && r < n; r += huong) for (const x of [c, c - 1]) if (!ham(r, x)) bit.push(b[r][x] ^ nen(r, x)); huong = -huong; r += huong; }
  const w = []; for (let i = 0; i + 8 <= bit.length; i += 8) w.push(parseInt(bit.slice(i, i + 8).join(''), 2)); assert.equal(w.length, k * (d + e), 'thiếu hoặc thừa byte');
  const D = Array.from({ length: k }, (_, i) => Array.from({ length: d }, (_, j) => w[j * k + i])); D.forEach((x, i) => assert.deepEqual(QR.suaLoi(x, e), Array.from({ length: e }, (_, j) => w[k * d + j * k + i])));
  const t = D.flat().map(x => x.toString(2).padStart(8, '0')).join(''); assert.equal(t.slice(0, 4), '0100'); const dai = parseInt(t.slice(4, 12), 2);
  return Buffer.from(Array.from({ length: dai }, (_, i) => parseInt(t.slice(12 + i * 8, 20 + i * 8), 2))).toString();
}
let so = 0; for (let n = 1; n <= 106; n++) for (const g of ['https://wolf-hour.example/?p=ABCD&x=', 'qZ7/']) { const s = g.repeat(30).slice(0, n); assert.equal(doc(QR.bang(s)), s); so++; }
assert.equal(QR.bang('x'.repeat(107)), null); console.log(`Đạt: ${so} mã QR đọc ngược đúng, khớp ví dụ của chuẩn`);

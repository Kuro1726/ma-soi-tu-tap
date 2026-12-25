// Nạp trước server khi quay phim (node --import): bài được chia theo ý đạo diễn thay vì ngẫu nhiên. Chỉ dùng để quay, game thật không đụng tới.
// GOC_BO: bộ vai lúc chưa xáo. VAI: thứ tự muốn có, theo ghế. LA_HQ: chồng lá chức năng muốn rút lần lượt (Hành Quyết).
const ds = k => (process.env[k] || '').split(',').filter(Boolean), goc = crypto.getRandomValues.bind(crypto); let con = null;
// Đảo ngược phép xáo: phải trả về dãy số nào để từ `tu` ra `den`.
const nguoc = (tu, den) => { const a = [...tu], r = []; for (let i = a.length - 1; i > 0; i--) { const j = a.findIndex((v, k) => k <= i && v === den[i]); if (j < 0) throw new Error('bộ bài không có đủ ' + den[i]); r.push((j + .5) / (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return r; };
async function dung() {
  const r = nguoc(ds('GOC_BO'), ds('VAI')), muon = ds('LA_HQ'); if (!muon.length) return r;
  const { LA } = await import('../game/hanhquyet.mjs'), bo = LA.filter(l => l !== 'soihu'), thua = [...bo]; for (const l of muon) thua.splice(thua.indexOf(l), 1);
  return [...r, 0, ...nguoc(bo, [...thua.splice(0, 9), ...muon, ...thua])]; // số 0: người ngồi ghế đầu đi trước; 9 lá đầu bị game đưa xuống đáy
}
if (ds('VAI').length) { con = await dung(); Object.defineProperty(crypto, 'getRandomValues', { value: a => {
  if (!con.length || a.length !== 1 || !(a instanceof Uint32Array) || !/batDau/.test(new Error().stack)) return goc(a);
  a[0] = Math.floor(con.shift() * 2 ** 32); return a;
} }); }

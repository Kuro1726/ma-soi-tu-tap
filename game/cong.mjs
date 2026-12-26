// Cửa vào phòng trên Cloudflare: ai được nối, ai phải nhường chỗ khi phòng đầy. Chỉ là hàm, để thử được mà không cần mạng.
export const TOI_DA_NOI = 24;
// Khóa đếm số lần nối của một địa chỉ mạng. IPv6: một nhà có cả tỉ địa chỉ cùng bốn nhóm đầu, nên tính chung làm một.
export function khoaMang(ip) {
  ip = ip || ''; if (!ip.includes(':') || ip.includes('.')) return ip;
  const [dau, cuoi] = ip.split('::').map(x => x ? x.split(':') : []); const du = cuoi ? Array(Math.max(0, 8 - dau.length - cuoi.length)).fill('0') : [];
  return [...dau, ...du, ...(cuoi || [])].slice(0, 4).map(x => x.toLowerCase().replace(/^0+(?=.)/, '')).join(':');
}
// Phòng đã đầy kết nối thì ai phải nhường: máy nối vào rồi im trước, tới máy đang chờ ván sau; cùng loại thì ai vào trước đi trước.
// Người đang có chỗ trong phòng không bao giờ bị đuổi. ds: [{ tk, luc }]. Trả về vị trí, hoặc -1 nếu không ai nhường được.
export function nhuongCho(ds) {
  const hang = x => !x.tk ? 0 : x.tk === 'cho' ? 1 : 2; let k = -1;
  ds.forEach((x, i) => { if (hang(x) < 2 && (k < 0 || hang(x) < hang(ds[k]) || hang(x) === hang(ds[k]) && (x.luc || 0) < (ds[k].luc || 0))) k = i; });
  return k;
}

// Tên, lời nhắc và tranh của từng vai. Hình vẽ nằm ở ve.js và tools/ve-vai.js.
const VAI = {
  soi: { ten: 'Ma Sói', anh: 'Werewolf', phe: 'soi', viec: 'Tìm đồng bọn. Nếu chỉ có một mình, được xem một lá giữa bàn.' },
  theosoi: { ten: 'Kẻ Theo Sói', anh: 'Minion', phe: 'soi', viec: 'Biết ai là Sói, Sói không biết bạn. Bạn chết mà Sói sống thì phe Sói vẫn thắng.' },
  tientri: { ten: 'Tiên Tri', anh: 'Seer', phe: 'dan', viec: 'Xem lá một người, hoặc hai lá giữa bàn.' },
  trom: { ten: 'Kẻ Trộm', anh: 'Robber', phe: 'dan', viec: 'Có thể đổi lá với một người rồi xem lá mới. Phe tính theo lá cuối cùng trước mặt bạn.' },
  gayroi: { ten: 'Kẻ Gây Rối', anh: 'Troublemaker', phe: 'dan', viec: 'Có thể tráo lá của hai người khác, không được xem.' },
  say: { ten: 'Kẻ Say', anh: 'Drunk', phe: 'dan', viec: 'Phải đổi lá với một lá giữa bàn, không được xem.' },
  matngu: { ten: 'Người Mất Ngủ', anh: 'Insomniac', phe: 'dan', viec: 'Cuối đêm được xem lại lá của mình.' },
  hoikin: { ten: 'Hội Kín', anh: 'Mason', phe: 'dan', viec: 'Hai người nhận ra nhau. Không thấy ai thì lá kia ở giữa bàn.' },
  dan: { ten: 'Dân Làng', anh: 'Villager', phe: 'dan', viec: 'Không thức dậy. Dùng cái miệng để tìm ra Sói.' },
  thosan: { ten: 'Thợ Săn', anh: 'Hunter', phe: 'dan', viec: 'Nếu bạn chết, người bạn chỉ cũng chết theo.' },
  chandoi: { ten: 'Kẻ Chán Đời', anh: 'Tanner', phe: 'rieng', viec: 'Bạn chỉ thắng khi chính bạn chết.' },
  baove: { ten: 'Bảo Vệ', anh: 'Bodyguard', phe: 'dan', viec: 'Mỗi đêm che chở một người khỏi Sói.' },
  phuthuy: { ten: 'Phù Thủy', anh: 'Witch', phe: 'dan', viec: 'Có một bình cứu và một bình độc.' },
  cupid: { ten: 'Cupid', anh: 'Cupid', phe: 'dan', viec: 'Đêm đầu ghép hai người thành cặp đôi.' },
  tapsu: { ten: 'Tiên Tri Tập Sự', anh: 'Apprentice Seer', phe: 'dan', viec: 'Tiên Tri chết thì bạn thay.' },
  truonglang: { ten: 'Trưởng Làng', anh: 'Mayor', phe: 'dan', viec: 'Phiếu của bạn tính hai.' },
  hoangtu: { ten: 'Hoàng Tử', anh: 'Prince', phe: 'dan', viec: 'Bị treo cổ thì lộ mặt và sống.' },
  gali: { ten: 'Gã Lì', anh: 'Tough Guy', phe: 'dan', viec: 'Bị cắn thì sống thêm một ngày.' },
  kebenh: { ten: 'Kẻ Bệnh', anh: 'Diseased', phe: 'dan', viec: 'Sói ăn bạn thì đêm sau phải nhịn.' },
  lycan: { ten: 'Người Máu Sói', anh: 'Lycan', phe: 'dan', viec: 'Bị soi ra Sói dù là Dân.' },
  bansoi: { ten: 'Bán Sói', anh: 'Cursed', phe: 'dan', viec: 'Bị Sói cắn thì thành Sói.' },
  soicon: { ten: 'Sói Con', anh: 'Wolf Cub', phe: 'soi', viec: 'Chết thì đêm sau bầy Sói cắn hai người.' },
  thayte: { ten: 'Thầy Tế', anh: 'Priest', phe: 'dan', viec: '' }, thamtu: { ten: 'Thám Tử', anh: 'P.I.', phe: 'dan', viec: '' }, badong: { ten: 'Bà Đồng', anh: 'Medium', phe: 'dan', viec: '' },
  phapsucam: { ten: 'Pháp Sư Câm', anh: 'Spellcaster', phe: 'dan', viec: '' }, gakho: { ten: 'Kẻ Khờ', anh: 'Village Idiot', phe: 'dan', viec: '' }, chuhoa: { ten: 'Người Nhân Từ', anh: 'Pacifist', phe: 'dan', viec: '' },
  soidon: { ten: 'Sói Đơn Độc', anh: 'Lone Wolf', phe: 'soi', viec: '' }, phapsusoi: { ten: 'Pháp Sư Sói', anh: 'Sorceress', phe: 'soi', viec: '' }, giaochu: { ten: 'Giáo Chủ', anh: 'Cult Leader', phe: 'rieng', viec: '' }, giangho: { ten: 'Giang Hồ', anh: 'Hoodlum', phe: 'rieng', viec: '' },
  thiensu: { ten: 'Thiên Sứ', phe: 'dan', viec: '' }, phanboi: { ten: 'Kẻ Phản Bội', phe: 'soi', viec: '' },
  nhanban: { ten: 'Kẻ Nhân Bản', anh: 'Doppelganger', phe: 'dan', viec: 'Xem lá một người và trở thành vai đó.' },
  // One Night Daybreak
  linhgac: { ten: 'Lính Gác', anh: 'Sentinel', phe: 'dan', viec: 'Có thể đặt khiên lên lá người khác. Lá có khiên không ai xem hay đổi được, kể cả chủ lá.' },
  soidau: { ten: 'Sói Đầu Đàn', anh: 'Alpha Wolf', phe: 'soi', viec: 'Thức cùng Sói, rồi phải đổi lá Sói thứ tư giữa bàn cho một người không phải Sói.' },
  soitri: { ten: 'Sói Tiên Tri', anh: 'Mystic Wolf', phe: 'soi', viec: 'Thức cùng Sói, rồi được xem lá của một người.' },
  soingu: { ten: 'Sói Ngủ', anh: 'Dream Wolf', phe: 'soi', viec: 'Không thức dậy. Sói khác biết bạn, bạn không biết họ.' },
  trituc: { ten: 'Tiên Tri Tập Sự', anh: 'Apprentice Seer', phe: 'dan', viec: 'Được xem một lá giữa bàn.' },
  dieutra: { ten: 'Thám Tử', anh: 'P.I.', phe: 'dan', viec: 'Được xem lá hai người. Thấy Sói hoặc Kẻ Chán Đời thì phải dừng và thành vai đó.' },
  phepdoi: { ten: 'Phù Thủy', anh: 'Witch', phe: 'dan', viec: 'Được xem một lá giữa bàn. Xem rồi thì phải đổi lá đó cho một người, kể cả mình.' },
  khokhao: { ten: 'Kẻ Khờ', anh: 'Village Idiot', phe: 'dan', viec: 'Có thể dịch lá của mọi người khác sang trái hoặc phải một chỗ.' },
  vachmat: { ten: 'Người Vạch Mặt', anh: 'Revealer', phe: 'dan', viec: 'Có thể lật ngửa lá một người. Nếu là Sói hoặc Kẻ Chán Đời thì úp lại, chỉ mình bạn biết.' },
  gackho: { ten: 'Người Gác Kho', anh: 'Curator', phe: 'dan', viec: 'Có thể đặt một bùa úp lên lá một người. Sáng ra người đó xem trộm bùa, bùa có thể đổi vai họ.' },
  vesi: { ten: 'Vệ Sĩ', anh: 'Bodyguard', phe: 'dan', viec: 'Người bạn chỉ sẽ không chết. Người nhiều phiếu kế tiếp chết thay.' }
};
const TENBUA = { soi: 'Bùa Sói', dan: 'Bùa Dân', chandoi: 'Bùa Chán Đời', khong: 'Bùa Rỗng', cam: 'Bùa Câm', quay: 'Bùa Quay Mặt' };
const PHE = { soi: ['Phe Sói', '#ff7a62'], dan: ['Phe Dân', '#9fe0bd'], rieng: ['Phe riêng', '#efc56a'] };
// Ảnh lá đã xuất sẵn (public/la/*.webp) để điện thoại không phải tự vẽ. Sửa hình ở tools/ve-vai.js rồi chạy: node tools/xuat-la.mjs
const anhSvg = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const TRANH = Object.fromEntries([...Object.keys(VAI), 'vuot', 'an', 'lung'].map(v => [v, `la/${{ trituc: 'tapsu', dieutra: 'thamtu', phepdoi: 'phuthuy', khokhao: 'gakho', vesi: 'baove' }[v] || v}.webp`])); // vai Daybreak trùng nghề thì dùng chung hình
// Mục "Luật nhà" ở phòng chờ của Hành Quyết và Nhiều Đêm: đóng sẵn, chỉ báo đã đổi mấy luật. ds: [tên, chữ, mặc định]; l là lệnh khi bấm một công tắc.
const LUATNHA = ({ nut, mo, ds, c, l, khoa, doi = 0, them = '' }) => { const n = doi + ds.filter(([k, , m]) => (c[k] ?? m) !== m).length; return `<div class="tam luatnha"><button class="dauNha" data-l="${nut}" aria-expanded="${mo}"><b>Luật nhà</b><span>${n ? `Đã đổi ${n} luật` : 'Theo mặc định'}</span></button>${mo ? `<div class="congtac">${ds.map(([k, t, m]) => `<button role="switch" aria-checked="${c[k] ?? m}" data-l="${l}" data-x="${k}" ${khoa}><span>${t}</span><i></i></button>`).join('')}</div>${them}` : ''}</div>`; };

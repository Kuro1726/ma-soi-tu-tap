// 25 loại lá Hành Quyết: tên, lời ngắn trên lá, lời đầy đủ, nhóm màu, lúc có tác dụng (ngay: mặt trời, toi: mặt trăng; không ghi: đánh là dùng ngay). LATO: tranh cả lá; TRANHHQ: dấu nhỏ đặt trước mặt người chơi.
const LAHQ = {
  vote: ['Vote', '+1 vote', 'Đặt trước một người: người đó thêm 1 vote. Đủ 7 vote là chết.', 'do', 'ngay'],
  thitruong: ['Thị Trưởng', '+2 vote', 'Đặt trước một người: người đó thêm 2 vote.', 'do', 'ngay'],
  daobac: ['Dao Bạc', '+1 vote', 'Đặt trước một người: thêm 1 vote. Sói không được đánh lá này lên Sói.', 'do', 'ngay'],
  nhansoi: ['Nhẫn Sói', '+2 vote, họ rút 1', 'Đặt trước một người: thêm 2 vote, người đó rút ngay 1 lá. Không ai hủy hay chuyển được lá này.', 'do', 'ngay'],
  trucxuat: ['Trục Xuất', 'Khỏi vote hôm nay', 'Đánh lên người đang 0 vote. Hôm nay họ không vote ai và không bị ai vote.', 'xanh', 'ngay'],
  cam: ['Cấm', 'Mất lượt tới', 'Tới lượt mình, người đó bỏ lá này và mất lượt.', 'tim', 'ngay'],
  baove: ['Bảo Vệ', 'Đêm nay không chết', 'Đêm nay người đó không chết vì Vuốt Sói.', 'dem', 'toi'],
  hiepuoc: ['Hiệp Ước', 'Rút 2, cho 1', 'Rút 2 lá, đưa người khác 1 lá, giữ 1 lá.', 'vang'],
  tientri: ['Tiên Tri', 'Được soi 1 người', 'Đánh lên một người, kể cả mình. Người đó soi phe của một người chưa có dấu Trăng.', 'dem'],
  cupid: ['Cupid', 'Hai người khỏi vote nhau', 'Chọn hai người. Hôm nay họ không tăng vote cho nhau được.', 'xanh'],
  soihu: ['Sói Hú', 'Hết ngày', 'Rút trúng lá này thì hết ngày. Người nhiều vote nhất chết.', 'tim'],
  tieuphu: ['Tiều Phu', 'Bỏ 1 lá, trừ Vote', 'Bỏ một lá trước mặt người khác, trừ lá Vote và Nhẫn Sói.', 'xanh'],
  cobe: ['Cô Bé Ti Hí', 'Xem lén 2 lá đêm', 'Nếu đêm nay không ai chết, người đó xem lén lá đêm của hai người.', 'dem', 'toi'],
  phuthuy: ['Phù Thủy', '±1 dấu nguyền', 'Đặt hoặc gỡ 1 dấu nguyền của một người. Đủ 3 dấu là chết và hết ngày.', 'tim'],
  anxa: ['Ân Xá', 'Bỏ 1 lá Vote', 'Bỏ 1 lá Vote trước mặt một người, kể cả mình.', 'xanh'],
  diembao: ['Điềm Báo', 'Chuyển 1 lá Vote', 'Chuyển 1 lá Vote của người khác sang một người. Không chuyển được Vote của mình.', 'xanh'],
  phapsucam: ['Pháp Sư Câm', 'Cấm nói hôm nay', 'Người đó không được nói hết hôm nay.', 'tim', 'ngay'],
  lamquyen: ['Lạm Quyền', 'Ép họ đánh Vote', 'Người có lá Vote phải đánh theo ý bạn. Không có thì bạn được xem bài trên tay họ.', 'tim'],
  thosan: ['Thợ Săn', 'Họ ngắm 1 người', 'Đặt trước một người: họ thành Thợ Săn và ngắm một người khác. Lúc Sói Hú, người bị ngắm thêm nửa số vote của Thợ Săn, làm tròn xuống.', 'do', 'ngay'],
  bachia: ['Ba Chĩa', 'Lấy 1 lá của họ', 'Lấy ngẫu nhiên 1 lá trên tay một người về tay mình.', 'tim'],
  soitrang: ['Sói Trắng', 'Đặt giữa 2 người', 'Đặt giữa hai người ngồi cạnh nhau. Đêm nay ai trong hai người nhận Vuốt Sói thì chết, kể cả Sói.', 'dem', 'toi'],
  tusi: ['Tu Sĩ', 'Không ai động vào', 'Không ai tác động lên người đó cho tới lượt của họ.', 'xanh', 'ngay'],
  quantoa: ['Quan Tòa', 'Xử khi hòa vote', 'Lúc Sói Hú mà hòa vote, người giữ lá này chọn ai chết.', 'vang', 'ngay'],
  kepharoi: ['Kẻ Phá Rối', 'Chuyển 1 lá, trừ Vote', 'Chuyển một lá đang ngửa trước mặt một người, trừ lá Vote và Nhẫn Sói, sang người khác.', 'tim'],
  cuoptrang: ['Cướp Trăng', 'Thêm lượt cuối', 'Đặt trước một người. Khi Sói Hú hiện ra, người đó chơi thêm một lượt rồi mới Hành Quyết.', 'vang', 'ngay']
};
const LATO = k => `la/${{ baove: 'baove', tientri: 'tientri', cupid: 'cupid', phuthuy: 'phuthuy', thosan: 'thosan', kepharoi: 'gayroi' }[k] || 'hq-' + k}.webp`;
const VAIHQ = { soi: ['Ma Sói', 'soi', 'Biết đồng bọn. Thắng khi số Sói bằng số Dân. Nhận Vuốt Sói không chết.'], dan: ['Dân Làng', 'dan', 'Tìm và treo cổ hết Sói. Đêm nhận Vuốt Sói là chết.'],
  thiensu: ['Thiên Sứ', 'dan', 'Phe Dân, đầu ván được xem vai của một người. Bị soi thì ra Sói.'], phanboi: ['Kẻ Phản Bội', 'soi', 'Phe Sói, biết ai là Sói. Bị soi thì ra Dân. Nhận Vuốt Sói không chết. Hết Sói là thua.'] };
const TRANHHQ = (() => {
  const S = '#e6efd6', D = '#0b1c1a', R = '#e8513a', V = '#f3b765', G = '#9fe0bd', X = '#6fa49a';
  const NEN = { do: ['#7d2a22', '#3a1714'], xanh: ['#2f7a62', '#123a34'], tim: ['#5d4a78', '#251d38'], dem: ['#2a5f7c', '#10283a'], vang: ['#8a6a2c', '#3a2b14'] };
  const n = (d, w = 7, c = S) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, p = (d, c = S) => `<path d="${d}" fill="${c}"/>`, o = (x, y, r, c = S) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const soi = (c, m) => p('M50 86L34 68L20 62L25 42L18 12L38 28Q50 23 62 28L82 12L75 42L80 62L66 68Z', c) + p('M32 46L45 53L34 55ZM68 46L55 53L66 55Z', m) + p('M44 74L56 74L50 81Z', D);
  const giay = p('M26 14H66L78 26V86H26Z') + p('M66 14V26H78Z', X);
  const H = {
    vote: p('M50 8L58 8L58 26L50 26Z', X) + n('M54 26Q28 40 30 60A22 24 0 1 0 74 60Q76 40 54 26', 8) + n('M54 8V38', 8) + p('M43 28H65V42H43Z', V),
    thitruong: p('M28 18H72L68 62H32Z') + p('M14 60H86Q84 74 50 74Q16 74 14 60Z') + p('M31 48H69L68 60H32Z', R) + o(50, 86, 6, V),
    daobac: p('M50 6L62 24V60H38V24Z') + n('M50 14V58', 3, X) + p('M26 58H74V68H26Z', V) + p('M44 68H56V92H44Z', D),
    nhansoi: `<circle cx="50" cy="64" r="24" fill="none" stroke="${V}" stroke-width="9"/>` + `<g transform="translate(27 4) scale(.46)">${soi(S, R)}</g>`,
    trucxuat: p('M18 12H56V88H18Z', D) + p('M24 18H50V82H24Z', X) + n('M44 50H86M72 34L88 50L72 66', 9),
    cam: `<circle cx="50" cy="50" r="34" fill="none" stroke="${S}" stroke-width="11"/>` + n('M27 27L73 73', 11),
    baove: p('M50 8L84 20V48Q82 78 50 92Q18 78 16 48V20Z') + p('M50 18V82Q26 70 25 47V27Z', X),
    hiepuoc: giay + n('M36 38H66M36 50H66M36 62H54', 5, D) + o(64, 76, 11, R),
    tientri: p('M6 50Q50 8 94 50Q50 92 6 50Z') + o(50, 50, 20, '#2a5f7c') + o(50, 50, 10, D) + o(56, 44, 4),
    cupid: p('M50 84Q12 56 14 34Q18 14 36 18Q46 20 50 32Q54 20 64 18Q82 14 86 34Q88 56 50 84Z') + n('M10 74L88 24M88 24L72 24M88 24L80 38', 6, D),
    soihu: o(56, 40, 32) + p('M12 92Q18 58 38 50L30 30L46 14L50 26L60 30L52 42Q58 60 70 92Z', D),
    tieuphu: n('M30 90L62 18', 9, V) + p('M48 14Q74 4 88 24Q92 44 80 56Q70 44 50 44Z'),
    cobe: p('M50 10A26 26 0 0 1 64 58L72 92H28L36 58A26 26 0 0 1 50 10Z') + p('M32 37Q50 22 68 37Q50 52 32 37Z', D) + o(50, 37, 6, V),
    phuthuy: p('M12 78Q50 62 88 78Q80 90 50 90Q20 90 12 78Z') + p('M28 72L44 22L68 8L60 28L72 72Q50 64 28 72Z') + n('M31 64Q50 56 69 64', 7, G),
    anxa: giay + n('M36 54L48 68L70 38', 9, '#2f7a62'),
    diembao: giay + n('M36 34L48 46M48 34L36 46', 6, R) + n('M32 68H72M60 58L72 68L60 78', 7, '#2f7a62'),
    phapsucam: p('M10 50Q30 28 50 38Q70 28 90 50Q70 76 50 76Q30 76 10 50Z') + n('M16 51H84', 5, D) + n('M32 40V63M50 42V65M68 40V63', 6, D),
    lamquyen: p('M12 78L10 28L32 48L50 14L68 48L90 28L88 78Z', V) + p('M12 82H88V92H12Z', V) + o(50, 62, 8, R),
    thosan: `<circle cx="50" cy="50" r="28" fill="none" stroke="${S}" stroke-width="8"/>` + n('M50 6V32M50 68V94M6 50H32M68 50H94', 8) + o(50, 50, 6, V),
    bachia: n('M50 92V22M24 22V40Q24 56 50 56Q76 56 76 40V22', 9) + p('M50 6L59 24H41ZM24 8L33 26H15ZM76 8L85 26H67Z'),
    soitrang: soi('#f6fbef', '#2a5f7c'),
    tusi: p('M50 8Q74 12 72 40Q88 60 88 92H12Q12 60 28 40Q26 12 50 8Z') + p('M50 20Q64 22 62 42Q56 54 50 56Q44 54 38 42Q36 22 50 20Z', D) + n('M50 64V86M41 72H59', 6, V),
    quantoa: `<g transform="rotate(-38 46 40)">${p('M22 26H70V54H22Z')}${p('M16 22H26V58H16ZM66 22H76V58H66Z', V)}${p('M41 54H51V96H41Z', V)}</g>` + p('M46 82H92V92H46Z'),
    kepharoi: p('M50 62Q40 24 14 26Q30 40 26 70Q50 60 74 70Q70 40 86 26Q60 24 50 62Z') + p('M50 62Q40 24 50 10Q60 24 50 62Z', V) + p('M24 72H76V84H24Z', R) + o(12, 26, 7, V) + o(88, 26, 7, V) + o(50, 9, 6, R),
    cuoptrang: o(50, 34, 26, V) + n('M16 92Q14 60 26 44M30 92Q28 70 38 58M84 92Q86 60 74 44M70 92Q72 70 62 58', 9),
    nguyen: p('M50 8Q86 10 84 46Q84 62 70 68V84H30V68Q16 62 16 46Q14 10 50 8Z', '#d9b8ff') + o(35, 46, 10, D) + o(65, 46, 10, D) + n('M43 72V84M57 72V84', 5, D),
    khuyet: p('M62 10A42 42 0 1 0 62 90A50 50 0 0 1 62 10Z', V), tron: o(50, 50, 40, V) + o(38, 40, 8, '#d99c4c') + o(62, 62, 11, '#d99c4c'),
    ngam: `<circle cx="50" cy="50" r="28" fill="none" stroke="${R}" stroke-width="9"/>` + n('M50 6V32M50 68V94M6 50H32M68 50H94', 9, R)
  };
  const o1 = (k, than) => { const [a, b] = NEN[LAHQ[k]?.[3] || 'tim']; return anhSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>${LAHQ[k] ? '<rect width="120" height="120" rx="20" fill="url(#g)"/>' : ''}<g transform="translate(10 10)">${than}</g></svg>`); };
  return Object.fromEntries(Object.entries(H).map(([k, x]) => [k, o1(k, x)]));
})();
// Dấu ở góc lá đặt trước mặt người chơi: mặt trời là có tác dụng ban ngày, mặt trăng là ban đêm.
const DAULUC = k => { const l = LAHQ[k]?.[4]; return l ? `<svg class="luc ${l}" viewBox="0 0 24 24" role="img" aria-label="${l === 'ngay' ? 'Tác dụng ban ngày' : 'Tác dụng ban đêm'}">${l === 'ngay' ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4.2 4.2l2.9 2.9M16.9 16.9l2.9 2.9M4.2 19.8l2.9-2.9M16.9 7.1l2.9-2.9"/>' : '<path d="M20 14.5A9 9 0 1 1 9.5 4a7.2 7.2 0 0 0 10.5 10.5Z"/>'}</svg>` : ''; };

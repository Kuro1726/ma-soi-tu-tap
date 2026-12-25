// Mốc thời gian (giây) của trailer. Phần hình (index.html) và phần tiếng (tieng.mjs) cùng đọc file này nên luôn khớp nhau.
// Một nhịp 0,5 giây. Mỗi ván dừng ngay trước lúc xử; cả ba dồn lại ở `don`, lặng ở `lang`, bùng nổ ở `no`.
export const DAI = 70, FPS = 30, NHIP = .5;
export const M = { lap: 2.5, bai: 5, lat: 5.5, v1: 7, soi1: 8.5, trom: 10.5, tromLam: 12.5, noi1: 14, chi1: 17.5, v2: 19.5, can: 21, soi2: 22.5, sang: 25, noi2: 26.5, cai: 29.5, khong: 32, v3: 34, danh: 35.5, don: 41.5, ba: 49.5, lang: 50.5, treo: 51.8, no: 54.5, kq1: 56.5, kq3: 58.5, lua: 59.5, dan: 61, ten: 64, chot: 67.5 };
// Sáu lá Hành Quyết: [lúc đánh, số vote của Khoa sau đó]
export const DANH = [[35.75, 1], [36.75, 2], [37.75, 2], [38.75, 2], [39.5, 3], [40.25, 5]];
// Các nhát cắt trong đoạn dồn, nhanh dần
export const DON = [41.5, 42.5, 43.5, 44.5, 45.25, 46, 46.5, 47, 47.5, 48, 48.25, 48.5, 48.75, 49, 49.25];
export const NHAT = Array.from({ length: 12 }, (_, i) => M.dan + i * .25); // mười hai cảnh chớp sau khi nổ
const T = 'game/public/tieng/', G = 'trailer/giong/';
// Lời dẫn: [file, lúc phát, cắt từ, cắt tới]
export const LOI = [
  [G + 'may.mp3', .5, 0, 2], [G + 'may.mp3', 2.9, 2.7, 5.2], [G + 'v1.mp3', M.v1 + .1, 0, 1.4], [G + 'ke.mp3', 14.9, 0, 1.2],
  [G + 'v2.mp3', M.v2 + .1, 0, 1.4], [G + 'ke.mp3', 27.1, 2.05, 3.2], [G + 'ke.mp3', 30.7, 4.05, 5.6], [G + 'ke.mp3', M.v3 + .1, 6.42, 7.4], [G + 'ke.mp3', 36.9, 8.22, 9.6],
  [T + 'phieu.mp3', 41.6, 1.72, 2.6], [T + 'phieu.mp3', 43.6, 3.22, 4.1], [T + 'phieu.mp3', 45.3, 4.85, 5.7], [T + 'phieu.mp3', 46.05, 6.33, 8.3],
  [T + 'ket-soi.mp3', M.no + .45, 0, 2.4], [G + 'tin.mp3', M.ten + 1, 0, 3.1]
];
// Chữ trên màn: [từ, tới, chữ]
export const PHU = [
  [.5, 2.4, 'Mỗi người một điện thoại'], [2.9, 4.9, 'Không cần bộ bài'], [M.soi1 + .2, M.trom - .05, 'Khoa soi trúng Sói'], [M.trom + .1, M.tromLam, 'Linh trộm lá của Hà'], [M.tromLam + .1, M.noi1 - .05, 'Giờ Linh là Sói'],
  [14.9, M.chi1 - .1, 'Linh nói dối.'], [M.can + .1, M.soi2 - .05, 'Hà là Sói'], [M.soi2 + .2, M.sang - .05, 'Linh là Tiên Tri'], [27.1, M.cai - .05, 'Linh nói thật.'], [30.7, M.khong + 1.9, 'Nhưng không ai tin.'], [36.9, 39, 'Linh trả đũa.'], [39.2, 41.4, 'Đủ 7 vote là chết'],
  [M.treo + .1, 52.95, 'Linh bị treo cổ.'], [53.05, M.no - .12, 'Linh đã nói thật.'], [M.kq1 + .2, M.kq3 - .05, 'Linh đã nói dối.'], [M.lua + .15, M.dan - .05, 'Khoa đúng là Sói.']
];

// Mốc thời gian (giây) của trailer. Phần hình (index.html) và phần tiếng (tieng.mjs) cùng đọc file này nên luôn khớp nhau.
export const DAI = 41.2, FPS = 30;
export const NHIP = .42;
export const M = {
  den: [.9, 1.25, 1.6, 1.95, 2.3], nham: 2.95, mat: 5.25, soi: 6.3, vai: 8.6, sang: 12.6, chet: 15.35,
  nhan: 16.3, phieu: 22.3, chi: 24.9, lat1: 26.2, dan: 26.9, ha: 29.2, lat2: 29.75, lo: 30.15, may: 32, ten: 35.6, chot: 38.9
};
export const VAI = ['tientri', 'phuthuy', 'trom', 'thosan', 'cupid', 'gayroi', 'bansoi', 'soi'];
// [lúc nào, ai, nói gì]
export const NHAN = [[16.3, 'Nam', 'Tối qua tui ngủ say như chết'], [17.4, 'Hà', 'Tui là Tiên Tri. Nam là Sói.'], [18.6, 'Nam', 'Ủa???'], [19.3, 'Linh', 'Nãy giờ Nam im re, nghi lắm'], [20.4, 'Nam', 'Im cũng bị nghi nữa hả trời'], [21.4, 'Khoa', 'Treo!'], [21.75, 'Vy', 'Treo luôn!']];
// Lời dẫn: [file, lúc phát, cắt từ, cắt tới, chữ hiện trên màn]
export const LOI = [
  ['game/public/tieng/mo.mp3', .5, 0, 1.6, 'Đêm xuống rồi.'], ['game/public/tieng/mo.mp3', 2, 2.12, 5.4, 'Cả làng, nhắm mắt lại.'],
  ['game/public/tieng/nd-soi.mp3', 4.3, 0, 2.7, 'Ma Sói, mở mắt ra.'],
  ['game/public/tieng/nd-sang-chet.mp3', 12.8, 0, 1.5, 'Trời sáng rồi.'], ['game/public/tieng/nd-sang-chet.mp3', 14, 2.02, 5.4, 'Đêm qua, có người đã chết.'],
  ['game/public/tieng/phieu.mp3', 22.5, 1.72, 2.6, 'Ba.'], ['game/public/tieng/phieu.mp3', 23.3, 3.22, 4.1, 'Hai.'], ['game/public/tieng/phieu.mp3', 24.1, 4.85, 5.7, 'Một.'], ['game/public/tieng/phieu.mp3', 24.85, 6.33, 8.3, 'Chỉ tay!'],
  ['game/public/tieng/ket-soi.mp3', 30.7, 0, 2.4, 'Phe Sói thắng.'],
  ['trailer/giong/may.mp3', 32.35, 0, 2, 'Mỗi người một điện thoại.'], ['trailer/giong/may.mp3', 34.05, 2.7, 5.2, 'Không cần bộ bài.'],
  ['trailer/giong/tin.mp3', 36.5, 0, 3.1, '']
];

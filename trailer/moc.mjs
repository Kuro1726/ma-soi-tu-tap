// Mốc thời gian (giây) của trailer. Phần hình (index.html) và phần tiếng (tieng.mjs) cùng đọc file này nên luôn khớp nhau.
// Một chuyện chạy thẳng: Linh nói dối mà thắng, nên lần nói thật không ai tin, rồi trả đũa. Mỗi ván xong hẳn mới sang ván sau.
export const DAI = 51, FPS = 30;
export const M = { lap: 2.5, linh: 4.5, lat: 5.2, v1: 7, trom: 8.5, lam: 10.5, noi1: 12, thang: 15.5, v2: 18.5, soi: 20, chon: 21.5, ra: 22.5, sang: 24, noi2: 26, cai: 29, xu: 32.4, lang: 33.5, chet: 34, v3: 36.5, danh: 38, kho: 42.5, nin: 43.5, no: 44, lat3: 45, ten: 46.5, chot: 49.2 };
// Các lá đánh lên Hà ở ván ba: [lúc đánh, số vote của Hà sau đó]
export const DANH = [[38.2, 1], [39.3, 2], [40.4, 3], [41.4, 5]];
const T = 'game/public/tieng/', G = 'trailer/giong/';
// Lời dẫn: [file, lúc phát, cắt từ, cắt tới]
export const LOI = [
  [G + 'may.mp3', .5, 0, 2], [G + 'may.mp3', 2.7, 2.7, 5.2], [G + 'ke2.mp3', M.linh + .25, 0, 1.2], [G + 'v1.mp3', M.v1 + .1, 0, 1.4], [G + 'ke2.mp3', M.trom + .25, 2.05, 4], [G + 'ke.mp3', M.noi1 + .5, 0, 1.2], [G + 'ke2.mp3', M.thang + .3, 4.83, 6.2],
  [G + 'v2.mp3', M.v2 + .1, 0, 1.4], [G + 'ke2.mp3', M.soi + .15, 7.02, 9.35], [T + 'nd-sang-chet.mp3', M.sang + .1, 2.02, 4.15], [G + 'ke.mp3', M.noi2 + .4, 2.05, 3.2], [G + 'ke.mp3', M.cai + .35, 4.05, 5.6], [G + 'ke.mp3', M.v3 + .1, 6.42, 7.4], [G + 'ke.mp3', M.danh + .35, 8.22, 9.6], [G + 'tin.mp3', M.ten + .9, 0, 3.1]
];
// Chữ trên màn: [từ, tới, chữ]. Câu nào cũng đứng yên ít nhất hai giây, trừ hai câu mở đầu.
export const PHU = [
  [.5, 2.4, 'Mỗi người một điện thoại'], [2.7, 4.4, 'Không cần bộ bài'], [M.linh + .15, M.v1 - .05, 'Đây là Linh.'], [M.trom + .15, M.noi1 - .05, 'Linh trộm trúng lá Sói'], [M.noi1 + .4, M.thang - .05, 'Linh nói dối.'], [M.thang + .25, M.v2 - .05, 'Và Linh thắng.'],
  [M.soi + .15, M.ra - .05, 'Lần này, Linh là Tiên Tri'], [M.sang + .1, M.noi2 - .05, 'Đêm qua có người chết'], [M.noi2 + .3, M.cai - .05, 'Linh nói thật.'], [M.cai + .3, M.xu - .05, 'Nhưng không ai tin.'], [M.chet + .1, M.v3 - .15, 'Linh bị treo cổ.'],
  [M.no + .08, M.lat3 - .02, 'Hà chết.'], [M.danh + .25, 40.3, 'Linh trả đũa.'], [40.4, M.kho - .02, 'Đủ 7 vote là chết'], [M.lat3 + .3, M.ten - .05, 'Hà đúng là Sói.']
];

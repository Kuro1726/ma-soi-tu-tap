# Luật One Night

Trạng thái: **user đã duyệt bộ cơ bản và 7 câu hỏi ngày 24/12/2026.** Các gói khác chưa duyệt từng vai. **Duyệt bằng cách bấm ở [trang Duyệt luật Ma Sói](https://claude.ai/artifact/EvDHrqKLVhtwZwTLok8QQD).** File này là bản tra cứu khi viết code. Phần tính luật bộ cơ bản đã viết ở `duyet-luat/one-night.js`, kiểm tra bằng `node duyet-luat/test.js`.

Đã đối chiếu từng vai với [One Night Wiki](https://one-night.fandom.com/wiki/One_Night_Wiki) ngày 24/12/2026. Wiki do người chơi viết, nên chỗ nào khác luật của nhà phát hành thì theo nhà phát hành.

Nguồn: [luật bản gốc](https://www.ultraboardgames.com/one-night-ultimate-werewolf/game-rules.php), [các vai bản gốc](https://www.ultraboardgames.com/one-night-ultimate-werewolf/roles.php), [bản mở rộng Daybreak](https://ultraboardgames.com/one-night-ultimate-werewolf/daybreak-game-rules.php), [thứ tự gọi đêm](https://www.rulespal.com/one-night-ultimate-werewolf-daybreak/rulebook). Chỗ nào ghi **(tự chọn)** là luật gốc không nói rõ, cần user duyệt. Tên vai tiếng Việt là tên tạm.

## Số người: 3-10 (user chốt)

- Luật gốc ghi 3-10. Trên 10 người họ khuyên tách hai bàn, hoặc nhờ một người đứng cạnh bàn đổi bài hộ, vì bàn lớn thì không với tới lá bài.
- Chơi bằng điện thoại không vướng chuyện đó, nên sau này muốn nới thì vẫn được. Đừng viết cứng số 10 rải rác trong code.
- Số lá luôn bằng số người cộng 3. Ba lá thừa úp giữa bàn.

## Bốn quy tắc gốc

1. **Ban đêm làm theo lá được chia lúc đầu**, kể cả khi lá đó đã bị tráo.
2. **Tráo là tráo lá bài, không tráo người.** Người bị tráo không được báo.
3. **Thắng thua tính theo lá đang nằm trước mặt bạn lúc cuối ván.** Bạn có thể đã thành Sói mà không biết.
4. **Hết đêm không ai được xem lại lá của mình** cho tới khi bỏ phiếu xong.

## Vai bộ cơ bản (theo thứ tự gọi)

| Thứ tự | Vai | Phe | Ban đêm |
|---|---|---|---|
| 1 | Kẻ Nhân Bản | Theo lá đã xem | Xem lá một người, trở thành vai đó. Chi tiết ở dưới |
| 2 | Ma Sói | Sói | Các Sói nhận mặt nhau. Nếu chỉ có một Sói thì được xem một lá giữa bàn |
| 3 | Kẻ Theo Sói | Sói | Biết ai là Sói. Sói không biết Kẻ Theo Sói |
| 4 | Hội Kín (luôn dùng cả 2 lá) | Dân | Nhận mặt nhau. Không thấy ai nghĩa là lá kia ở giữa bàn |
| 5 | Tiên Tri | Dân | Xem lá một người, hoặc xem 2 lá giữa bàn |
| 6 | Kẻ Trộm | Theo lá mới | Có thể đổi lá mình với một người rồi xem lá mới. Không làm việc của vai mới |
| 7 | Kẻ Gây Rối | Dân | Có thể tráo lá của hai người khác, không được xem |
| 8 | Kẻ Say | Theo lá mới | Bắt buộc đổi lá mình với một lá giữa bàn, không được xem |
| 9 | Người Mất Ngủ | Dân | Xem lại lá của mình. Chỉ dùng khi có Kẻ Trộm hoặc Kẻ Gây Rối |
| - | Dân Làng | Dân | Không thức |
| - | Thợ Săn | Dân | Không thức. Nếu chết thì người bị Thợ Săn chỉ cũng chết |
| - | Kẻ Chán Đời | Riêng | Không thức. Chỉ thắng khi chính mình chết |

**Kẻ Nhân Bản:**
- Ra Sói, Hội Kín: lát nữa thức cùng nhóm đó.
- Ra Tiên Tri, Kẻ Trộm, Kẻ Gây Rối, Kẻ Say: làm việc của vai đó ngay, sau đó không thức nữa.
- Ra Kẻ Theo Sói: biết ai là Sói ngay trong lượt mình.
- Ra Người Mất Ngủ: được gọi riêng ngay sau Người Mất Ngủ.
- Ra Dân Làng, Thợ Săn, Kẻ Chán Đời: thành vai đó, không làm gì thêm.
- Nếu lá Nhân Bản bị tráo cho người khác, người cầm nó cuối ván mang vai đã nhân bản ([wiki](https://one-night.fandom.com/wiki/Doppelg%C3%A4nger)).
- Lá Nhân Bản nằm giữa bàn từ đầu rồi về tay ai thì chỉ là Dân Làng, vì chưa chép ai.

## Vai mở rộng Daybreak (có từ bản 13)

User duyệt cả 11 vai ngày 25/12/2026. Nguồn: sách luật và 35 câu hỏi đáp trên RulesPal, đối chiếu từng trang vai ở [One Night Wiki](https://one-night.fandom.com/wiki/One_Night_Wiki). Chỗ lệch thì theo sách luật.

| Thứ tự | Vai | Phe | Tác dụng |
|---|---|---|---|
| 0 | Lính Gác | Dân | Đặt khiên lên lá người khác. Lá đó không bị xem, không bị đổi |
| 2B | Sói Đầu Đàn | Sói | Đổi một lá Sói dự phòng ở giữa với lá của một người không phải Sói |
| 2C | Sói Tiên Tri | Sói | Xem lá một người |
| 5B | Tiên Tri Tập Sự | Dân | Xem một lá giữa bàn |
| 5C | Thám Tử | Dân | Xem tối đa hai lá người khác. Gặp Sói hoặc Kẻ Chán Đời thì dừng và thành vai đó |
| 6B | Phù Thủy | Dân | Có thể xem một lá giữa bàn. Đã xem thì phải đổi lá đó cho một người, kể cả mình |
| 7B | Kẻ Khờ | Dân | Dịch lá của mọi người khác sang trái hoặc phải một chỗ. Lá có khiên đứng yên |
| 10 | Người Vạch Mặt | Dân | Lật ngửa lá một người. Nếu là Sói hoặc Kẻ Chán Đời thì úp lại |
| 11 | Người Gác Kho | Dân | Đặt một bùa ngẫu nhiên lên một người, kể cả mình. Bùa đổi vai thắng cả lá lẫn dấu |
| - | Vệ Sĩ | Dân | Người bị Vệ Sĩ chỉ thì không chết. Người nhiều phiếu kế tiếp, từ 2 phiếu trở lên, chết thay |
| - | Sói Ngủ | Sói | Không thức. Các Sói biết Sói Ngủ là ai, Sói Ngủ không biết họ |

- Bùa: Sói, Dân, Chán Đời, Rỗng, Câm (khóa chat, vẫn đeo thẻ nhận vai được), Quay Mặt (chỉ có khi cả nhóm ngồi cùng bàn, user chốt).
- Thám Tử và Người Vạch Mặt chỉ kiêng Sói và Kẻ Chán Đời. Kẻ Theo Sói không tính là Sói.
- Lá Sói thứ tư chỉ có khi bộ bài có Sói Đầu Đàn. Vai nào được đụng lá giữa thì cũng đụng được lá này.
- Phù Thủy đã xem lá mà hết giờ thì app đổi hộ. Sói Đầu Đàn hết giờ cũng vậy.
- Bộ gợi ý không có Kẻ Nhân Bản (sách khuyên quen vai mới trước) và không tự thêm Kẻ Khờ khi đông (wiki khuyên bỏ khi quá 5 người). Năm bộ dựng sẵn lấy từ sách luật.

## Các gói khác

Tên và luật ngắn của từng vai nằm ở `duyet-luat/du-lieu.js`. Dưới đây là phần chung và thứ tự gọi.

| Gói | Thứ tự làm (user chốt) |
|---|---|
| Vai thêm (Bonus Roles) | Làm sau gói Mở rộng, 10 vai. Kẻ Cướp Xác cần gói Ngoài Hành Tinh |
| Ma Cà Rồng (Vampire) | Làm sau gói Vai thêm, 14 vai |
| Ngoài Hành Tinh (Alien) | Làm sau Ma Cà Rồng, 12 vai. Biến tấu và tỉ lệ theo wiki: [lệnh cho nhóm Alien](https://one-night.fandom.com/wiki/Alien), [câu hỏi cho Thầy Bói](https://one-night.fandom.com/wiki/Oracle), [biến cố](https://one-night.fandom.com/wiki/Ripples) |
| Super Villains, Super Heroes, Bonus Pack 4 | **Không làm. User quyết 24/12/2026**, vì 20/21 vai trùng hoặc gần giống vai ở gói khác. Luật nếu cần sau này: [Super Villains](https://www.rulespal.com/one-night-ultimate-super-villains/rulebook), [Bonus Roles](https://www.rulespal.com/one-night-ultimate-bonus-roles/rulebook) |

**Thứ tự gọi khi ghép gói** ([nguồn](https://www.rulespal.com/one-night-ultimate-alien/rulebook)):

- Chạng vạng: Thầy Bói, Kẻ Bắt Chước, Kẻ Nhân Bản, nhóm Ma Cà Rồng, Bá Tước, Tay Sai, Người Bệnh, Thần Tình Yêu, Kẻ Xúi Giục, Mục Sư, Sát Thủ, Sát Thủ Tập Sự. Sau đó ai cũng xem dấu của mình, rồi hai người mang dấu Yêu nhận mặt nhau.
- Đêm: Lính Gác, nhóm Ngoài Hành Tinh, Con Bò, Ục và Ịch, nhóm Sói, Sói Đầu Đàn, Sói Tiên Tri, Kẻ Theo Sói, Thủ Lĩnh, Hội Kín, Tiên Tri, Tiên Tri Tập Sự, Thám Tử, Xạ Thủ, Nhà Ngoại Cảm, Kẻ Trộm, Phù Thủy, Kẻ Móc Túi, Kẻ Gây Rối, Kẻ Khờ, Yêu Tinh, Kẻ Láu Cá, Kẻ Say, Người Mất Ngủ, Người Vạch Mặt, Kẻ Bóc Trần, Người Gác Kho, Khối Nhầy (chỉ nghe lệnh), Người Khâm Liệm.
- Gói Vai thêm chen vào: Kẻ Cướp Xác sau Ục và Ịch; Chán Đời Tập Sự sau Kẻ Theo Sói; Kẻ Vỗ Vai sau Hội Kín; Nhà Tiên Đoán sau Xạ Thủ; Kẻ Soi Hào Quang sau Kẻ Khờ; Hầu Cận Sói rồi Người Trông Nom sau Người Mất Ngủ; Người Thấu Cảm sau Kẻ Bóc Trần.
- Kẻ Nhân Bản chuyển lên chạng vạng khi có gói Ma Cà Rồng.

**Dấu:** mỗi người luôn có đúng một dấu, dấu mới thay dấu cũ. Dấu Cắn đổi phe nhưng vẫn giữ việc ban đêm. Dấu Sợ làm mất việc ban đêm. Dấu Yêu không đổi phe.

**Đại chiến (từ hai phe quái trở lên):** người nhiều phiếu nhất và nhì cùng chết, một phiếu cũng tính là nhì.

- Hòa hạng nhất: chỉ những người hòa hạng nhất chết. Hòa hạng nhì: hạng nhất và tất cả hạng nhì chết.
- Dân thắng khi quái của hai phe khác nhau cùng chết.
- Mỗi phe quái thắng khi có quái phe khác chết mà phe mình không ai chết.
- Một phe quái nằm hết giữa bàn thì bỏ phiếu theo luật thường.
- Có đủ ba phe quái thì hai phe có thể cùng thắng.

**Wiki tự mâu thuẫn hoặc khác nguồn cũ, cần chốt khi làm tới gói đó:**

- Người Khâm Liệm: một chỗ nói chỉ cần người ngồi cạnh chết, chỗ khác nói mình cũng phải sống. Đang theo cách thứ nhất, khớp nguồn cũ.
- Dấu Phản Bội: wiki nói mình chết thì không thắng, nguồn cũ không nhắc.
- Người Bệnh: wiki nói bỏ phiếu cho chính Người Bệnh cũng không thắng được, nguồn cũ chỉ nói người mang dấu. Đang theo wiki.

## Bỏ phiếu

1. Hết giờ, app đếm 3, 2, 1. Mọi người cùng chỉ một người khác, không được chỉ mình.
2. App chỉ hiện phiếu khi mọi người đã chọn xong. Ai chưa chọn sau 10 giây thì phiếu bỏ trống **(tự chọn)**.
3. Ai nhiều phiếu nhất thì chết. Bằng nhau thì cùng chết (user chốt).
4. **Không ai có quá một phiếu thì không ai chết.** Cả làng nghĩ không có Sói thì rủ nhau chỉ vòng tròn.
5. Thợ Săn chết kéo theo người mình chỉ. Người đó cũng là Thợ Săn thì kéo tiếp **(tự chọn)**.

## Ai thắng

| Lá cuối ván của người chơi | Chuyện xảy ra | Thắng |
|---|---|---|
| Có Sói | Ít nhất một Sói chết | Dân |
| Có Sói | Không Sói nào chết, Kẻ Chán Đời không chết | Sói và Kẻ Theo Sói, kể cả khi Kẻ Theo Sói chết |
| Có Sói | Chỉ Kẻ Chán Đời chết, hoặc chết cùng người không phải Sói | Chỉ Kẻ Chán Đời |
| Có Sói | Kẻ Chán Đời và Sói cùng chết | Kẻ Chán Đời và Dân |
| Không có Sói | Không ai chết | Dân |
| Không có Sói | Có người chết, người đó không phải Kẻ Theo Sói hay Kẻ Chán Đời | Kẻ Theo Sói nếu có. Không có thì không ai thắng ([wiki](https://one-night.fandom.com/wiki/Villagers)) |
| Không có Sói | Chỉ Kẻ Theo Sói chết | Không ai thắng (user chốt) |
| Không có Sói | Kẻ Chán Đời chết | Kẻ Chán Đời, và Kẻ Theo Sói nếu có |

## Bộ vai gợi ý

Mức 3-5 người lấy theo luật gốc. Từ 6 người trở lên là đề xuất của tôi, cần chơi thử để chỉnh. Chủ phòng luôn tự sửa được.

| Người | Lá | Bộ vai |
|---|---|---|
| 3 | 6 | 2 Sói, Tiên Tri, Kẻ Trộm, Kẻ Gây Rối, 1 Dân |
| 4 | 7 | Như trên, 2 Dân |
| 5 | 8 | Như trên, 3 Dân |
| 6 | 9 | 2 Sói, Kẻ Theo Sói, Tiên Tri, Kẻ Trộm, Kẻ Gây Rối, Kẻ Say, Người Mất Ngủ, 1 Dân |
| 7 | 10 | Bộ 6 người, thêm Thợ Săn |
| 8 | 11 | Bộ 7 người, bỏ Dân, thêm 2 Hội Kín |
| 9 | 12 | Bộ 8 người, thêm Kẻ Chán Đời |
| 10 | 13 | Bộ 9 người, thêm 1 Dân |

Có Kẻ Nhân Bản thì thay cho 1 Dân. Bộ không có Dân thì thay Thợ Săn. Bộ nào cũng đúng 2 lá Ma Sói như bộ gốc (user chốt); chơi thử thấy Sói yếu quá ở nhóm đông thì mới tính lại.

Thảo luận mặc định **(tự chọn)**: 5 phút cho 3-6 người, 7 phút cho 7-10. Chủ phòng thêm giờ hoặc cho bỏ phiếu sớm được.

## Ban đêm trong app

- Mỗi vai có thời gian cố định. Lá nằm giữa bàn vẫn được gọi, vì mọi người biết bộ vai nhưng không biết lá nào ở giữa.
- Hết giờ mà chưa chọn: việc "có thể" thì coi như bỏ qua, việc bắt buộc (Kẻ Nhân Bản, Kẻ Say) thì app chọn ngẫu nhiên (user chốt).
- Ai rớt mạng trong đêm thì app tạm dừng và báo chung "có người mất kết nối", không nói đang tới vai nào.
- Cuối ván app lật hết bài và kể lại từng bước trong đêm.

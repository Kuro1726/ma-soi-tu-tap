# Ma Sói tụ tập: bản thiết kế

Trạng thái: luật One Night cơ bản đã duyệt, mẫu hình đã làm ở `mau-hinh/` (xem `mau-hinh/MAU-THAM-KHAO.md`), đang chờ user duyệt. Cập nhật 24/12/2026.

**Duyệt luật bằng cách bấm ở [trang Duyệt luật Ma Sói](https://claude.ai/artifact/EvDHrqKLVhtwZwTLok8QQD)**, không cần đọc file này. Mã nguồn trang nằm ở `duyet-luat/`.

## Đã chốt với user

- Mỗi người một điện thoại, mở bằng link web. Chơi được khi ngồi cùng chỗ, khi mỗi người một nơi, và khi lẫn cả hai.
- App làm quản trò, đọc lời dẫn tiếng Việt. Ai cũng được chơi.
- Ba mode: One Night, Nhiều Night, Hành Quyết. Làm One Night trước.
- Số người không cố định, nên phòng chỉ hiện mode hợp với số người đang có.
- Hình ảnh cổ tích u ám. Hình tự vẽ, không lấy từ bộ bài có sẵn.
- Bạn bè chơi trước, phát hành tính sau.

## Làm sao cho giống ngoài đời

1. **Nói chuyện thật.** Điện thoại chỉ thay lá bài. Nói dối và cãi nhau bằng miệng, ở bàn hoặc qua cuộc gọi nhóm. Chat chữ chỉ để giúp người ở xa.
2. **Lá bài úp.** Giữ ngón tay để hé xem, thả ra là úp lại.
3. **Nhắm mắt thật.** Ban đêm mọi người cầm máy và nhắm mắt. Máy chủ phòng đọc lời gọi từng vai. Người được gọi mở mắt và chạm trên máy mình.
4. **Bỏ phiếu bằng tay.** App đếm 3, 2, 1, cả bàn cùng chỉ tay, rồi mỗi người chạm tên người mình vừa chỉ.

## Chơi online

Cùng một phòng, cùng một luật. Mỗi người tự chọn **"Tôi ngồi ở bàn"** hoặc **"Tôi ở xa"** khi vào phòng, nên nhóm lẫn cả hai vẫn chơi được.

| | Ngồi ở bàn | Ở xa |
|---|---|---|
| Giọng dẫn | Chỉ máy chủ phòng phát | Phát trên máy của từng người |
| Ban đêm | Nhắm mắt thật | Màn hình tối, chỉ người được gọi thấy nút |
| Bỏ phiếu | Chỉ tay rồi chạm | Chạm. Mọi phiếu hiện cùng lúc |
| Nói chuyện | Trực tiếp | Cuộc gọi nhóm và chat chữ |

- **Bàn chung trên màn hình:** mọi người ngồi quanh bàn tròn, theo cùng một thứ tự trên mọi máy. Phiếu hiện thành mũi tên từ người này sang người kia, thay cho chỉ tay.
- **Thẻ "Tôi nhận là...":** ai cũng đặt được một thẻ vai công khai trước mặt mình hoặc người khác để dễ theo dõi khi cãi nhau. Thẻ chỉ để nói, không ảnh hưởng luật.
- **Tiếng nói, đợt đầu:** nhóm tự gọi qua Discord, Messenger hoặc Zalo. App nhắc cả nhóm im lặng khi vào đêm. Cần thử trên iPhone xem giọng dẫn và cuộc gọi có tranh nhau loa không.
- **Tiếng nói, đợt sau:** gọi ngay trong app, tự tắt mic khi vào đêm và tắt mic người chết. Phần này tốn công nhất của kiểu online và có thể phát sinh phí máy chủ, nên chỉ làm khi cách gọi ngoài bất tiện.
- **Chat chữ (user đã duyệt):**
  - Mở khi trong phòng có người ở xa. Cả nhóm ngồi cùng bàn thì mặc định tắt.
  - Khóa vào ban đêm và lúc bỏ phiếu, trừ kênh Sói ở Nhiều Night.
  - Nhiều Night: Sói có kênh riêng ban đêm. Người chết có kênh riêng, người sống không thấy.
  - Hành Quyết: người bị Pháp Sư Câm cũng bị khóa chat hôm đó. Người chết có kênh riêng.
  - One Night không có kênh Sói, vì Sói chỉ được nhận mặt nhau, không được bàn bạc.
- App không ngăn được người ở xa nhắn riêng cho nhau. Chỗ này dựa vào tin nhau, giống như ngoài đời.

## Chống lộ vai

- Mọi máy có cùng một màn hình tối trong đêm, kể cả máy đang có việc. Không rung, không tiếng chạm.
- Mỗi vai được gọi trong thời gian cố định, kể cả khi lá đó nằm giữa bàn hoặc người giữ vai đã chết.
- Có tiếng gió, tiếng dế nền để che tiếng động.
- Máy chủ giữ toàn bộ bí mật, mỗi máy chỉ nhận phần của mình. Mở công cụ lập trình trên trình duyệt cũng không xem được vai người khác.
- Rớt mạng hoặc lỡ tắt trình duyệt thì mở lại link là về đúng chỗ cũ.

## Mode 1: One Night (3-10 người)

Luật đầy đủ ở [LUAT-ONE-NIGHT.md](LUAT-ONE-NIGHT.md): thứ tự gọi, từng vai, bảng ai thắng, bộ vai gợi ý theo số người.

## Mode 2: Nhiều Đêm (6 đến 15 người)

Chơi được từ 25/12/2026. File trong `game/`: `phong-nd.mjs` (luật và nhịp ván), `public/nd.js` (màn hình), thử bằng `node test/nhieudem.mjs` và `node test/manhinh-nd.mjs`.

Theo bộ **Ultimate Werewolf (Ted Alspach, Bézier Games), bộ Mỹ**, user chốt ngày 25/12/2026. Không tìm được cuốn luật của bản Deluxe, nên đọc hai bản cùng dòng trên RulesPal: [Ultimate Edition](https://www.rulespal.com/ultimate-werewolf-ultimate-edition/rulebook) và [bản mới nhất](https://www.rulespal.com/ultimate-werewolf/rulebook), thêm [trang vai của fandom](https://board-games.fandom.com/wiki/Ultimate_Werewolf/Roles).

Vai, ngoài Dân và Ma Sói: Tiên Tri, Tiên Tri Tập Sự, Bảo Vệ, Phù Thủy, Thợ Săn, Cupid, Hội Kín (2 lá), Trưởng Làng (phiếu tính 2), Hoàng Tử (bị treo thì lộ mặt và sống), Gã Lì (bị cắn thì tối hôm sau mới chết), Kẻ Bệnh (Sói cắn phải thì đêm sau không cắn được), Người Máu Sói (Dân, soi ra Sói), Bán Sói, Sói Con, Kẻ Theo Sói, Kẻ Chán Đời. Già Làng và Kẻ Ngốc thuộc bộ Pháp nên không thêm.

Thêm 11 vai ngày 25/12/2026, user bảo lấy từ Ultimate Werewolf (tên tiếng Việt do tôi đặt):

| Vai | Tên gốc | Tác dụng |
|---|---|---|
| Thầy Tế | Priest | Một lần: ban phước cho người khác, đỡ được lần bị giết trong đêm kế tiếp |
| Thám Tử | P.I. | Một lần: biết trong một người và hai người ngồi cạnh có Sói không |
| Bà Đồng | Medium | Mỗi đêm: một người có vai đặc biệt không |
| Pháp Sư Câm | Spellcaster | Mỗi đêm: làm một người câm cả ngày hôm sau, vẫn bỏ phiếu, không lặp lại người cũ |
| Kẻ Gây Rối | Troublemaker | Một lần: hôm sau treo cổ hai lượt |
| Kẻ Khờ | Village Idiot | Luôn phải đòi treo |
| Người Nhân Từ | Pacifist | Luôn phải tha |
| Sói Đơn Độc | Lone Wolf | Cắn cùng bầy, chỉ thắng khi là Sói cuối cùng. App không báo cho bầy biết |
| Pháp Sư Sói | Sorceress | Phe Sói, mỗi đêm dò tìm Tiên Tri, không biết Sói, soi ra Dân |
| Giáo Chủ | Cult Leader | Mỗi đêm dụ một người, mọi người còn sống đều đã theo thì thắng riêng |
| Giang Hồ | Hoodlum | Đêm đầu chọn hai người, hết ván họ chết mà mình sống thì thắng thêm |

Chưa thêm vì phức tạp hoặc bản luật ghi khác nhau: Doppelgänger, Drunk, Vampire, Old Hag, Ghost, Martyr, Elder, Insomniac, Chupacabra, Sorcerer. Không tìm được luật rõ ràng: Aura Seer, Mentalist, Old Man.

11 vai này không nằm trong bộ gợi ý. Người máy thử bàn 10 người, mỗi lần thêm một vai, 120 ván mỗi vai: Dân thắng 73 đến 90%, so với 80% khi không thêm; Giáo Chủ thắng 18%.

Mặc định theo bộ gốc: lộ vai khi chết; đêm đầu Sói chỉ nhận mặt nhau, không ai chết; Tiên Tri chỉ biết Sói hay không. Chủ phòng đổi được cả ba, và đổi được:

- Kẻ Chán Đời thắng khi bị treo cổ (mặc định, theo trí nhớ của user) hay khi chết kiểu nào cũng được (hai bản luật đọc được ghi vậy).

Phòng chờ cộng điểm từng vai để báo bộ bài đang lệch về phe nào. Bộ gợi ý 6 đến 15 người đều lệch không quá 3 điểm; người máy tự chơi thì Dân thắng 50 đến 70%.

Tôi tự chọn, chờ user xác nhận:

- Thứ tự gọi: Cupid, cặp đôi, Hội Kín, Kẻ Theo Sói, Giang Hồ (đêm đầu), Thầy Tế, Bảo Vệ, Ma Sói, Tiên Tri, Thám Tử, Bà Đồng, Pháp Sư Sói, Phù Thủy, Pháp Sư Câm, Giáo Chủ, Kẻ Gây Rối. Vai đã chết vẫn được gọi, thời gian chờ ngẫu nhiên, để không lộ.
- Sói bằng số người còn lại là thắng ngay. Cả bầy chọn khác nhau thì lấy người được chọn nhiều nhất, bằng nhau thì bốc thăm. Hết giờ mà chưa chọn thì app chọn hộ.
- Phù Thủy thấy ai bị cắn khi còn bình cứu, được tự cứu và tự đầu độc, dùng được cả hai bình trong một đêm.
- Ban ngày: cãi nhau (tự động 3 đến 5 phút), chỉ tay, người bị chỉ nhiều nhất được 45 giây biện hộ, rồi cả làng chọn treo hay tha. Hòa phiếu thì mặc định không treo ai, chủ phòng đổi được. Tắt được bước biện hộ.
- Thợ Săn chết kiểu gì cũng được bắn. Cặp đôi khác phe chỉ thắng khi còn đúng hai người họ; khi cả hai còn sống thì Sói chưa thắng.
- Người chết thấy hết vai và mọi việc ban đêm, có kênh chat riêng. Lời Sói bàn với nhau chỉ hiện ban đêm.

## Mode 3: Hành Quyết (5-9 người)

Tranh 24 lá Hành Quyết đã vẽ xong ngày 25/12/2026 (18 lá mới trong `tools/ve-vai.js`, 6 lá trùng vai dùng lại tranh vai). Lá có dấu (?) thì đổi được luật mà không phải vẽ lại.

Nguồn: lời kể của user, [luật PDF của Ludos](https://drive.google.com/file/d/1Gsln8_soTcTp-AbxT2BICBVPBKO8AwvH/view), [ảnh trên trang sản phẩm](https://ludosgames.vn/ma-soi-hanh-quyet-board-game), [video của Ludos](https://www.youtube.com/watch?v=Kjfjas8Yf6M), [video của Board Game Đây](https://www.youtube.com/watch?v=qjYaimaGV5c).

| Số người | Cơ bản | Nâng cao |
|---|---|---|
| 5 | 3 Dân, 2 Sói | - |
| 6 | 4 Dân, 2 Sói | - |
| 7 | 5 Dân, 2 Sói | 3 Dân, 1 Thiên Sứ, 2 Sói, 1 Kẻ Phản Bội |
| 8 | 5 Dân, 3 Sói | 4 Dân, 1 Thiên Sứ, 2 Sói, 1 Kẻ Phản Bội |
| 9 | 6 Dân, 3 Sói | 5 Dân, 1 Thiên Sứ, 2 Sói, 1 Kẻ Phản Bội |

- Mỗi người 2 lá trên tay. Tới lượt phải đánh 1 lá rồi rút 1 lá.
- Sói Hú nằm trong 10 lá cuối của xấp bài.
- Đủ 7 vote thì chết ngay. Khi Sói Hú lộ ra, người nhiều vote nhất chết. Hòa thì người giữ Quan Tòa chọn ai chết; không ai giữ Quan Tòa thì không ai chết.
- Ban đêm chia mỗi người còn sống 1 lá Night, trong đó đúng 1 lá Vuốt Sói. Dân nhận Vuốt Sói thì chết, Sói thì không.
- Sói thắng khi số Sói bằng số Dân. Dân thắng khi hết Sói. Kẻ Phản Bội không được tính, Thiên Sứ tính là Dân. Chủ phòng đổi được cách đếm.
- Tiên Tri soi Thiên Sứ ra Sói, soi Kẻ Phản Bội ra Dân.

Diễn biến, theo [trang luật của Ludos](https://ludosgames.vn/luat-choi-ma-soi-hanh-quyet) (đọc ngày 25/12/2026):

- Đầu ván, trước ngày 1: cả bàn nhắm mắt, Sói mở mắt nhìn nhau khoảng 5 giây rồi nhắm lại (pha `hnhan`, 13 giây kể cả lời dẫn). Chỉ một lần. Khi xem lá vai, Sói chưa biết đồng bọn.
- Số Sói ghi công khai: ở phòng chờ và trên đầu màn hình khi đang chơi.
- Đi theo chiều kim đồng hồ. Sau một đêm, bắt đầu từ người bên trái người vừa chết.
- Hết đêm thì gom hết bài Day trước mặt, trên tay và bài đã bỏ, xào lại, rồi trộn 9 lá với Sói Hú để dưới đáy. Người còn sống được chia bài mới, không giữ bài qua đêm.
- Dấu Trăng và Cursed giữ qua ngày. Các dấu khác trả về.
- Người chết không lộ vai và không được nói cho tới hết ván. Bản hộp để người chết đầu tiên làm quản trò; trong game app làm thay.
- Số lá từng loại: tìm lại ngày 25/12/2026 vẫn không có nguồn nào ghi.

### Bảng lá bài

User gửi ảnh thẻ thật và tự đếm số lá ngày 25/12/2026. Cộng lại đúng 57 lá, khớp bộ thật.

- **Đã so ảnh (15 lá):** Nhẫn Sói, Cô Bé Ti Hí, Điềm Báo, Ân Xá, Tiều Phu, Pháp Sư Câm, Trục Xuất, Cấm, Cupid, Thợ Săn, Tu Sĩ, Quan Tòa, Sói Trắng, Bảo Vệ, Cướp Trăng.
- **Đã sửa theo ảnh:** Thợ Săn (người nhận lá mới là Thợ Săn và tự ngắm người khác), Nhẫn Sói (không hủy, không chuyển được; dấu mặt trời), Tiều Phu và Kẻ Phá Rối (không động được vào Nhẫn Sói), Cupid (không có dấu mặt trời), thêm Cướp Trăng.
- **User xác nhận:** Vote, Thị Trưởng, Dao Bạc có dấu mặt trời.
- **User đọc lại chức năng và duyệt ngày 25/12/2026 (không có ảnh thẻ):** Hiệp Ước, Tiên Tri, Phù Thủy, Lạm Quyền, Ba Chĩa, Kẻ Phá Rối, Sói Hú.

| Lá | Số lá | Tác dụng | Nguồn |
|---|---|---|---|
| Vote | 13 | +1 vote | Chắc |
| Thị Trưởng | 1 | +2 vote | Chắc |
| Dao Bạc | 1 | +1 vote, Sói không được đánh lên đồng đội | Chắc |
| Nhẫn Sói | 1 | +2 vote, người đó rút ngay 1 lá. Không thể bị hủy hay chuyển đi. Dấu mặt trời | Ảnh thẻ |
| Trục Xuất | 1 | Đánh lên người đang 0 vote. Hôm đó người ấy không vote ai và không bị ai vote | Chắc |
| Cấm | 5 | Lượt tới người đó bỏ lá này và mất lượt | Chắc |
| Bảo Vệ | 1 | Đêm đó không bị Vuốt Sói | Chắc |
| Hiệp Ước | 3 | Rút 2 lá, đưa người khác 1, giữ 1, cuối lượt không rút | Chắc |
| Tiên Tri | 3 | Người được đánh lên soi một người chưa có dấu Trăng. Dùng xong bỏ khỏi ván | Chắc, cả số lượng |
| Cupid | 1 | Hai người được chọn không thể tăng vote cho nhau hết hôm đó | Chắc |
| Sói Hú | 1 | Kết thúc ngày | Chắc, cả số lượng |
| Tiều Phu | 1 | Hủy một lá trước mặt người khác, trừ lá Vote và Nhẫn Sói | Ảnh thẻ |
| Cô Bé Ti Hí | 1 | Đặt trước một người. Đêm không ai trúng Vuốt Sói thì người đó bí mật xem 2 lá Night bất kỳ. Dấu mặt trăng | Ảnh thẻ |
| Phù Thủy | 3 | Đặt hoặc bỏ 1 dấu Cursed trước một người, đủ 3 dấu thì chết và hết ngày | Chắc |
| Ân Xá | 3 | Hủy 1 lá Vote trước mặt một người bất kỳ, kể cả mình | Ảnh thẻ |
| Điềm Báo | 3 | Chuyển 1 lá Vote từ người này sang người khác, không được chuyển từ chính mình | Ảnh thẻ |
| Pháp Sư Câm | 1 | Đặt trước một người, không được nói cho tới hết sáng đó. Dấu mặt trời | Ảnh thẻ |
| Lạm Quyền | 3 | Người có lá Vote phải đánh theo ý bạn. Không có lá Vote thì phải cho bạn xem hết bài trên tay. Người bị ép đánh Vote không được rút bù | User kể, bổ sung ngày 25/12/2026 |
| Thợ Săn | 1 | Đặt trước một người. Người đó thành Thợ Săn và đưa dấu Target cho người khác. Khi Hành Quyết, Target thêm nửa số vote của Thợ Săn, làm tròn xuống. Dấu mặt trời | Ảnh thẻ |
| Ba Chĩa | 3 | Lấy ngẫu nhiên 1 lá trên tay người khác về tay mình. Lá đó không lật ra cho cả bàn thấy | User kể, sửa ngày 25/12/2026 (trước đó ghi nhầm là bỏ lá đó đi) |
| Sói Trắng | 1 | Đặt giữa hai người ngồi cạnh nhau. Đêm đó ai trong hai người nhận Vuốt Sói thì chết, kể cả Sói. Bảo Vệ vẫn cứu được | User kể |
| Tu Sĩ | 3 | Đặt trước một người. Không ai tác động được lên người đó cho tới lượt của họ | User kể |
| Quan Tòa | 1 | Đặt trước một người. Hết ban ngày mà có từ 2 người trở lên bằng vote cao nhất, người đó chọn ai trong số họ bị treo cổ | User kể. Người giữ Quan Tòa cũng nằm trong nhóm hòa thì vẫn được chọn, và được chọn người khác (user chốt) |
| Kẻ Phá Rối | 1 | Chuyển một lá đang ngửa trước mặt một người sang trước mặt người khác, trừ lá Vote và Nhẫn Sói | User kể ngày 25/12/2026. Lá màu tím hình mũ chú hề |
| Cướp Trăng | 1 | Đặt trước một người. Khi Sói Hú hiện ra, người đó chơi thêm một lượt rồi mới Hành Quyết. Dấu mặt trời | Ảnh thẻ |

### Bản chơi được (25/12/2026)

Bộ vai cơ bản (Dân, Sói), 5 đến 9 người, có người máy, tranh lá là hình tạm tự vẽ. Chủ phòng chọn One Night hay Hành Quyết ở phòng chờ. Các file trong `game/`: `hanhquyet.mjs` (luật), `phong-hq.mjs` (lượt, giờ, ai thấy gì), `nguoimay.mjs`, `public/hq.js` (màn hình), `public/bai-hq.js` (lời và tranh 24 lá). Thử bằng `node test/hanhquyet.mjs` và `node test/manhinh-hq.mjs`.

User đã chốt qua trang câu hỏi (25/12/2026): hết giờ app đánh hộ một lá; mỗi lượt 20 giây là vừa; người bị Ba Chĩa không rút bù; người có Tu Sĩ không bị soi. Phần còn lại dưới đây tôi tự chọn, chờ user xác nhận:

- Mỗi lượt có giờ (10 đến 60 giây, mặc định 20). Hết giờ app đánh hộ một lá ngẫu nhiên. Rớt mạng thì chờ 10 giây rồi đánh hộ.
- Cướp Trăng: lượt thêm cũng tính là lượt tới của người đó, nên lá Cấm làm mất lượt này và Tu Sĩ hết hạn. Đánh xong không rút bài. Đủ 7 vote trong lượt này thì chết ngay như thường.
- Ba Chĩa: người bị lấy không rút bù; chỉ họ và người lấy biết đó là lá gì. Người lấy vẫn rút 1 lá cuối lượt như thường (app chọn, thẻ thật chưa rõ).
- Hết sạch bài trên tay (vì Lạm Quyền, Ba Chĩa) thì tới lượt chỉ rút 1 lá.
- Tiều Phu, Ba Chĩa và Lạm Quyền không dùng lên chính mình. Các lá đặt khác được đặt trước mặt mình.
- Người đang có Tu Sĩ cũng không bị chọn để soi hay nhận lá Hiệp Ước.
- Ngày không ai chết: đêm vẫn diễn ra, ngày sau bắt đầu từ người bên trái người vừa đánh cuối.
- Người chết có kênh chat riêng, hết ván mới lộ ra. Pháp Sư Câm khóa chat của người đó; ngồi cùng bàn thì tự giác.

Máy tự chơi: một ngày khoảng 25 lượt, một ván 1 đến 3 ngày. Người máy Sói thắng 65 đến 90%, vì người máy phe Dân suy luận kém; chưa dùng để chỉnh số lá được.

### Thiên Sứ và Kẻ Phản Bội (25/12/2026)

Bật tắt từng vai ở phòng chờ, có tác dụng từ 7 người. Theo lời user:

- Kẻ Phản Bội biết ai là Sói, Sói không biết Kẻ Phản Bội. Luật Ludos thì hai bên biết nhau, có công tắc.
- Thiên Sứ chết ban ngày thì Dân thua (user sửa lại ngày 25/12/2026, trước đó nhớ nhầm là Dân thắng). Ludos không ghi luật này; bật sẵn, có công tắc.
- Công tắc đếm thắng thua: tính Thiên Sứ vào số Dân (bật), tính Kẻ Phản Bội vào số Sói (tắt).
- Chỉ có Thiên Sứ thì Kẻ Phản Bội thay bằng một Sói; chỉ có Kẻ Phản Bội thì Thiên Sứ thay bằng một Dân (theo Ludos).
- Đầu ván gọi lần lượt: Sói, Kẻ Phản Bội, Thiên Sứ (xem vai một người, hết giờ thì app chọn hộ).

Người máy tự chơi 150 ván mỗi ô (số lá theo bộ thật), tỉ lệ Sói thắng (%):

| Số người | Cơ bản | Thêm Phản Bội | Thêm Thiên Sứ | Cả hai | Cả hai, tắt luật "Thiên Sứ chết thì Dân thua" |
|---|---|---|---|---|---|
| 7 | 23 | 73 | 79 | 78 | 79 |
| 8 | 59 | 56 | 67 | 57 | 53 |
| 9 | 41 | 31 | 57 | 57 | 44 |

Bàn 7 và 8 người nghiêng về Sói, bàn 9 người cân hơn. Người máy phe Dân suy luận kém nên người thật chơi sẽ khác.

## Kỹ thuật

- Web, chơi dọc trên điện thoại. Dùng lại cách tạo phòng trên Cloudflare đã chạy ở `ben-nhau` và `di-ve-phia-nhau`. Hai game đó chỉ chuyển tin giữa hai máy; game này cần viết thêm phần máy chủ giữ luật và bí mật.
- Luật từng mode viết tách khỏi giao diện để kiểm thử tự động bằng nhiều người chơi giả.
- Cần mạng (Wi-Fi hoặc 4G). Chưa làm kiểu không mạng.
- Chơi online không cần máy chủ riêng: phòng ở xa và phòng ở bàn dùng chung một phần máy chủ.
- Giọng dẫn làm sẵn thành file âm thanh, vì giọng đọc có sẵn trên từng điện thoại không đều. Thử `edge-tts` trong danh mục trước. Nếu phát hành công khai thì đổi sang giọng có quyền sử dụng rõ ràng hoặc tự thu.

## Khi phát hành công khai

Ludos ghi Ma Sói Hành Quyết là sản phẩm độc quyền, đăng ký bản quyền năm 2020. Trước khi phát hành mode 3 cần xin phép họ, hoặc đổi tên và thiết kế lại bộ lá bài. Hai mode kia tránh dùng tên, hình và lời luật của các bộ đang bán.

## Thứ tự làm

1. ~~Duyệt luật One Night cơ bản~~ xong 24/12/2026.
2. Xem 2-3 game cùng loại làm đẹp, ghi lại vì sao đẹp.
3. Làm mẫu: lá Ma Sói, lá Tiên Tri, cảnh vào đêm có giọng dẫn. **User duyệt.**
4. One Night bộ cơ bản, chơi trọn ván cả ở bàn lẫn online, rồi nhóm chơi thử.
5. One Night: ~~Mở rộng~~ (Daybreak, xong 25/12/2026, bản 13), Vai thêm, Ma Cà Rồng, Ngoài Hành Tinh (user chốt thứ tự). Duyệt từng vai của gói trước khi làm gói đó.
6. Nhiều Night.
7. Hành Quyết, sau khi bảng lá bài đủ.
8. Gọi thoại trong app, nếu cần.

## Màn rộng (laptop, máy tính bảng nằm ngang)

Từ 900px, lúc đang chơi, chat đứng riêng bên phải và bàn chơi rộng ra. Ở phòng chờ và màn kết quả thì từ 1100px, và cột chính đứng yên khi chat hiện ra (trước đó nó bị đẩy sang trái làm bấm trượt). `game.js` đặt `data-chat` = khong, duoi, ben. Thử bằng `RONG=1280 node test/manhinh-nd.mjs <thư mục> 12 640`.

Cầm điện thoại ngang (cao từ 480px trở xuống) lúc đang chơi thì hiện lời nhắc xoay dọc. Laptop phóng chữ to còn cao 520-560px vẫn đủ chỗ cho 15 người. `test/tinbay.mjs` gửi dữ liệu bậy vào phòng đang chơi.

## Người máy (đo ngày 25/12/2026)

Người máy xét mọi khả năng ai là Sói rồi cập nhật theo lá đánh, phiếu, lời soi, người chết; chỉ dùng điều người ngồi đó biết. Tỉ lệ Sói thắng:

| Bộ | Số người | Trước | Sau |
|---|---|---|---|
| Hành Quyết (toàn máy) | 5 / 6 / 7 / 8 / 9 | 85 / 74 / 63 / 90 / 84 | 67 / 49 / 29 / 69 / 49 |
| Nhiều Đêm (có vài người bấm bừa) | 6-7 / 8-10 / 11-15 | 67 / 67 / 79 | 60 / 54 / 44 |

One Night (một người bấm bừa, còn lại là máy), tỉ lệ bắt được Sói: 4 đến 6 người từ 36-41% lên 44-50%, 7 người trở lên gần như cũ (37-45%). Trước đó người máy tin lời tố cáo bằng cách nhìn lá thật của người tố; nay chỉ dùng điều thấy trong đêm, vai mọi người nhận và lời nói (`nguoimay-on.mjs`), kể cả câu người thật gõ như "Tấm là Sói".

Số này để chỉnh người máy, chưa phải cân bằng khi toàn người thật chơi. Có số lá thật của Hành Quyết thì đo lại bằng `node test/hanhquyet.mjs 600`.

## Tiếng, lá bay, nhịp (25/12/2026, theo góp ý sau khi user chơi thật)

- Cloudflare gọi alarm trễ, đo được 50 giây, nên người máy đứng im. Trong ván, `worker.js` dùng `setTimeout`, alarm chỉ để phòng khi khởi động lại. Đo nhịp phải đo trên link thật.
- Lượt Hành Quyết: 10, 15, 20, 30, 60 giây, mặc định 20. Người máy nghĩ 1,4 đến 2,7 giây.
- Tiếng ngắn (`public/am.js`, file tạo bằng `tools/tao-tieng-nho.mjs`): bấm, rút, đánh, bỏ, chia, nhấn theo nhóm lá, Sói Hú, chết, tích tắc 5 giây cuối. Tới lượt ở Hành Quyết: chuông và rung, quá nửa giờ thì chuông lại kèm câu "Tới lượt bạn". Chuông kêu cả khi tắt tiếng nhỏ.
- Đêm ở One Night và Nhiều Đêm: không có tiếng bấm nào, kể cả người ở xa, vì tiếng lọt qua mic là lộ vai.
- Lá bay (`public/bay.js`): bộ bài về tay khi rút, từ tay ra giữa bàn rồi về người nhận hoặc chồng bỏ. User thấy 1,5 giây là vừa; nay 1,3 giây cộng 0,4 giây rút.
- Ba loại lá chức năng (user kể): dùng ngay (không dấu), đặt trước mặt có tác dụng ban ngày (mặt trời), ban đêm (mặt trăng). Mặt trời là Vote, Thị Trưởng, Dao Bạc, Cướp Trăng, Nhẫn Sói, Trục Xuất, Cấm, Pháp Sư Câm, Thợ Săn, Tu Sĩ, Quan Tòa; mặt trăng là Bảo Vệ, Cô Bé Ti Hí, Sói Trắng. Đã so với ảnh thẻ; Cupid không có dấu.
- Số lá trên tay từng người hiện ngay trên ghế.

## Giao diện mới (25/12/2026, Antigravity dựng, Claude chỉnh và thử)

- Phòng chờ: mã phòng, ba lá bài chọn chế độ, lưới người chơi gọn, nút là biểu tượng. Câu giải thích dài chuyển vào nút dấu hỏi.
- Hành Quyết: lá trên tay có tranh; mỗi ghế ghi số vote (đếm tới 7) và số lá; giữa bàn là bộ bài và chồng bỏ.
- Đã thử bằng Chrome ở 360x640, 390x700, 1280x560, 1366x700. Chưa thử trên điện thoại thật.

## Ván tập, ảnh tổng kết, báo lỗi (bản 11, 25/12/2026)

- **Ván tập** (nút "Tập một mình với máy" ở màn đầu): Hành Quyết 5 người, một người học và bốn máy. Người học luôn là Dân, đi trước, có sẵn một lá Vote. Mỗi lượt có 3 phút, máy đánh chậm (khoảng 4,5 giây). Ô chỉ dẫn nằm đúng chỗ khung chat, mỗi lúc một câu: lá vừa chọn hoặc lá máy vừa đánh làm gì (`bai()` trong `hq.js`). Không tính điểm, thoát thì người máy ra khỏi phòng. Máy chủ: tin `tap`, cờ `p.tap`.
- **Ảnh tổng kết** (màn kết quả, cả ba chế độ): vẽ 1080x1350 ngay trên máy người bấm (`anhKet` trong `game.js`), viền vàng là người thắng, người chết màu xám.
- **Báo lỗi** (phòng chờ và màn kết quả): chép bản, chế độ, pha, loại máy và 25 sự kiện kỹ thuật gần nhất. Không có tên, vai, lá bài. Người bấm tự gửi, máy chủ không giữ.
- Thử: `node test/manhinh-tap.mjs <thư mục ảnh> 0 [cao]`.

## Luật Nhiều Đêm đối chiếu luật gốc (user chốt 25/12/2026: theo luật gốc, luật gốc không có thì cho chọn)

Nguồn đọc được: [Ultra Board Games](https://ultraboardgames.com/the-werewolves-of-millers-hollow/game-rules.php), không phải trang của nhà xuất bản (PDF của Asmodee quá nặng, không mở được).

- Cặp đôi khác phe chỉ thắng khi còn đúng hai người họ. Hai người nhận mặt nhau, không biết vai. Không được bỏ phiếu treo người yêu.
- Hòa phiếu, không có Trưởng Làng: không ai chết. Tùy chọn thêm: bỏ phiếu lại một lần, cùng chết. Tùy chọn khác: người yêu biết vai của nhau.
- Luật gốc lật lá người chết; bàn này mặc định không lộ, có công tắc "Lộ vai khi chết".

### Từng vai so với luật gốc (25/12/2026)

Nguồn, đều là bản chép luật trên RulesPal: [Miller's Hollow](https://www.rulespal.com/the-werewolves-of-millers-hollow/rulebook), [New Moon](https://www.rulespal.com/the-werewolves-of-millers-hollow-new-moon/rulebook), [Ultimate Edition](https://www.rulespal.com/ultimate-werewolf-ultimate-edition/rulebook).

- Bảo Vệ (New Moon): đúng. Tự cứu được, không hai đêm liền một người, chỉ chặn Sói cắn, không chặn thuốc độc.
- Cupid: đúng. Thợ Săn: theo Ultimate, chết kiểu nào cũng được bắn, được phép không bắn (Miller's Hollow chỉ nói Sói cắn hoặc treo cổ).
- Phù Thủy: hai bình dùng cùng đêm được (Ultimate ghi rõ).
- Tiên Tri: Miller's Hollow thấy đúng lá, Ultimate chỉ thấy Sói hay không. Game theo Ultimate.
- Lật lá người chết: cả hai bộ đều lật, game cũng vậy.
- Trưởng Làng: chức danh do bầu, 2 phiếu, không được từ chối, chết thì chọn người thay. Lúc bầu thì luật không ấn định.
- Già Làng: Sói cắn hai lần mới chết; treo, độc, bắn thì chết ngay và phe Dân mất hết chức năng. Phù Thủy cứu chỉ trả lại một mạng.
- Kẻ Ngốc: treo thì lật bài, được tha, mất phiếu cả ván; cắn hoặc bắn thì chết. Đang là Trưởng Làng thì chức đó mất hẳn.
- Bán Sói, Sói Con, Kẻ Chán Đời (Ultimate): Bán Sói bị cắn thành Sói, soi trước ra Dân, sau ra Sói. Sói Con chết kiểu nào thì đêm sau cũng cắn hai. Chán Đời chết kiểu nào cũng thắng, ván đi tiếp.

## Chờ user trả lời (cập nhật 25/12/2026)

Trang bấm chọn: https://claude.ai/artifact/9CWvhDTaYuVMnTGJpRBiZF (mã nguồn `duyet-sang/`, câu hỏi ở `du-lieu.js`). Đọc câu trả lời: db_list, slug 4264bbaf-878b-4549-bee1-c2ababc95d42, collection `tl`, mỗi mục có `kq` và `ghi`. Mã không còn trong `du-lieu.js` là câu cũ, đã xong.

Đã trả lời ngày 25/12/2026: tranh và nhạc được duyệt; Ba Chĩa không rút bù; Tu Sĩ chặn soi; hết giờ app đánh hộ; 20 giây một lượt là vừa; Tiên Tri thấy gì và lật lá người chết để chủ phòng chọn; thêm Thiên Sứ, Kẻ Phản Bội; Thiên Sứ chết ban ngày thì Dân thua; vai Nhiều Đêm còn thiếu thì lấy từ Ultimate Werewolf.

Còn chờ:

- Thử trên điện thoại: giao diện, chuông tới lượt, mã QR.
- Trailer bản 3: 49 giây, khổ dọc, `trailer/trailer-mau-3.mp4` (không đưa vào git), chờ user duyệt. Bản 1 (41 giây) bị chê ít cảnh trong app, đều đều. Bản 2 (70 giây) bị chê dài, ba ván nhiều chi tiết, phải xem hai lần mới hiểu. Bản 3 kể một chuyện thẳng, gần như chỉ qua máy của Linh: One Night nói dối mà thắng; Nhiều Đêm nói thật thì không ai tin, bị treo; Hành Quyết trả đũa, dồn 7 vote lên Hà.
  - Quay ván thật: `node trailer/quay-on.mjs|quay-nd.mjs|quay-hq.mjs <thư mục tạm> <thư mục cảnh quay>` (`dien.mjs`: diễn viên; `chia-san.mjs`: chia bài định sẵn, chỉ nạp khi quay). Rồi `node trailer/tieng.mjs <wav>` và `CANH=<thư mục cảnh quay> node trailer/quay.mjs <thư mục tạm> <wav> <mp4>`. Mốc ở `trailer/moc.mjs`.
- Lá vai úp từng hiện luôn mặt trước (lật ngược) ở bản 11, từ lúc đổi giao diện 25/12: `filter` đặt trên `.trong` làm mất 3D. Đã sửa ở máy, mọi bài thử có bấm giữ `.la` giờ tự kiểm tra. Đã đưa lên link chơi tối 25/12/2026 (chỉ `game.css`, vẫn là bản 11), thử lại trên link thật ở cả ba mode.
- Landing page: bản mẫu ở `landing/`, chờ user duyệt, chưa đưa lên link chơi. Trang dùng lại `ve.js`, `canh.css`, `bai.js`, `bai-hq.js`, `la/` của `game/public`. Ảnh màn hình chụp bằng `CHE=hq|nd|on node tools/chup-landing.mjs`. Cập nhật 25/12/2026 (tối): gắn trailer bản 3 (`landing/trailer.mp4`, 720x1280, không đưa vào git, tạo lại từ `trailer/trailer-mau-3.mp4`), tên và dấu mặt trời, mặt trăng trên lá, ảnh game có chat.

## Luật nhà: chỗ luật gốc không nói thì chủ phòng chọn (bản 12, 25/12/2026)

User muốn chỗ nào luật gốc không nói thì để người chơi chọn. Đã gửi danh sách; mặc định giữ như đang chạy, gom vào một mục "Luật nhà" đóng sẵn để phòng chờ không rối.

User đã duyệt 9 luật ("Thêm 9 cái"), đã làm, mục đóng sẵn, mặc định như cũ:

- Hành Quyết: `qtHoa` Quan Tòa hòa vote vẫn được chọn, `hoaVote` hòa mà không có Quan Tòa (không ai chết, cùng chết, bốc thăm), `bcBu` và `lqBu` rút bù khi bị Ba Chĩa, Lạm Quyền, `tpMinh` Tiều Phu lên mình, `danhHo` hết giờ thì đánh hộ. Cùng chết thì cả nhóm chết xong mới xét thắng. Tắt đánh hộ mà cả vòng không ai đánh thì app lại đánh hộ, để ngày không kéo dài mãi; người rớt mạng luôn được đánh hộ.
- Nhiều Đêm: `soiNhieu` Sói chọn khác nhau vẫn cắn, `tuCuu` Phù Thủy tự cứu, `maThay` người chết thấy hết vai. Sói hết giờ chưa chọn thì theo Sói đã chọn.
- Ít gặp, để cố định trừ khi user muốn: người đánh Ba Chĩa có rút cuối lượt không, Cấm chặn lượt thêm của Cướp Trăng, hết sạch bài, Tu Sĩ chặn soi, Tu Sĩ chặn Hiệp Ước, người đi đầu sau ngày không ai chết, lá không có ai để dùng; Nhiều Đêm: Sói hết giờ; One Night: phiếu trống, Thợ Săn kéo theo Thợ Săn.

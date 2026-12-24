// Dữ liệu để duyệt luật. Mỗi mục có id cố định: đừng đổi id, câu trả lời của user gắn theo id.
// Vai: [id, tên, tên gốc, phe, việc, luật một câu, chi tiết (có thể bỏ)]
// phe: dan, soi, cam (Ma Cà Rồng), alien, rieng, doi (theo lá mới), bai (lá Hành Quyết)
// việc: xem, doi, dau, nhan, ngu, lat, khien, vote, huy, khac
const GOI = [
  { id: 'coban', ten: 'Cơ bản', chu: 'Bộ gốc, 12 vai. Làm đầu tiên, chơi từ 3 đến 10 người.', vai: [
    ['nhanban', 'Kẻ Nhân Bản', 'Doppelgänger', 'doi', 'xem', 'Gọi đầu tiên. Xem lá một người và trở thành vai đó, có việc gì thì làm ngay.', [
      'Chép Tiên Tri, Kẻ Trộm, Kẻ Gây Rối hoặc Kẻ Say: làm việc đó ngay.',
      'Chép Sói hoặc Hội Kín: lát nữa thức cùng nhóm đó.',
      'Chép Người Mất Ngủ: thức sau Người Mất Ngủ thật.',
      'Chép Kẻ Chán Đời: mỗi người một phe riêng, người kia chết thì mình không thắng.',
      'Lá này bị tráo cho ai thì người đó mang vai đã chép.',
      'Lá này nằm giữa bàn rồi mới về tay ai thì chỉ là Dân Làng.']],
    ['soi', 'Ma Sói', 'Werewolf', 'soi', 'nhan', 'Các Sói nhận mặt nhau. Chỉ có một Sói thì được xem một lá giữa bàn.'],
    ['theosoi', 'Kẻ Theo Sói', 'Minion', 'soi', 'nhan', 'Biết ai là Sói, Sói không biết mình. Mình chết thay mà không Sói nào chết thì phe Sói vẫn thắng.', [
      'Thường chỉ một người chết, nên mình chết là Sói thắng.',
      'Có hai trường hợp Sói chết cùng: hai người bằng phiếu cao nhất, hoặc Thợ Săn kéo theo. Khi đó Dân thắng.',
      'Không ai là Sói: mình thắng nếu có người khác chết. Chỉ mình chết thì không ai thắng.'
    ]],
    ['hoikin', 'Hội Kín', 'Mason', 'dan', 'nhan', 'Luôn có hai lá. Hai người nhận mặt nhau, không thấy ai là lá kia ở giữa bàn.'],
    ['tientri', 'Tiên Tri', 'Seer', 'dan', 'xem', 'Xem lá một người, hoặc xem hai lá giữa bàn.'],
    ['trom', 'Kẻ Trộm', 'Robber', 'doi', 'doi', 'Có thể đổi lá mình với một người rồi xem lá mới. Phe tính theo lá cuối cùng nằm trước mặt mình lúc trời sáng.'],
    ['gayroi', 'Kẻ Gây Rối', 'Troublemaker', 'dan', 'doi', 'Có thể tráo lá của hai người khác, không được xem.'],
    ['say', 'Kẻ Say', 'Drunk', 'doi', 'doi', 'Bắt buộc đổi lá mình với một lá giữa bàn, không được xem. Phe tính theo lá cuối cùng nằm trước mặt mình.'],
    ['matngu', 'Người Mất Ngủ', 'Insomniac', 'dan', 'xem', 'Gọi gần cuối. Xem lại lá của mình có bị đổi không.'],
    ['danlang', 'Dân Làng', 'Villager', 'dan', 'ngu', 'Không thức, không có việc gì.'],
    ['thosan', 'Thợ Săn', 'Hunter', 'dan', 'khac', 'Nếu chết thì người mình đang chỉ cũng chết.'],
    ['chandoi', 'Kẻ Chán Đời', 'Tanner', 'rieng', 'khac', 'Chỉ thắng khi chính mình chết. Khi đó Sói không thắng được nữa.']
  ] },
  { id: 'morong', ten: 'Mở rộng', chu: 'Daybreak, 11 vai. Làm thứ hai, để mỗi ván một khác.', vai: [
    ['linhgac', 'Lính Gác', 'Sentinel', 'dan', 'khien', 'Đặt khiên lên lá người khác. Lá đó không ai xem hay đổi được.'],
    ['soidau', 'Sói Đầu Đàn', 'Alpha Wolf', 'soi', 'doi', 'Có thêm một lá Sói ở giữa. Phải đổi lá đó cho một người không phải Sói.'],
    ['soitri', 'Sói Tiên Tri', 'Mystic Wolf', 'soi', 'xem', 'Thức cùng Sói, sau đó xem thêm lá một người.'],
    ['trituc', 'Tiên Tri Tập Sự', 'Apprentice Seer', 'dan', 'xem', 'Xem một lá giữa bàn.'],
    ['thamtu', 'Thám Tử', 'Paranormal Investigator', 'doi', 'xem', 'Xem tối đa hai lá người khác. Gặp Sói hoặc Kẻ Chán Đời thì dừng và thành vai đó.'],
    ['phuthuy', 'Phù Thủy', 'Witch', 'dan', 'doi', 'Có thể xem một lá giữa bàn. Đã xem thì phải đổi nó cho một người, kể cả mình.'],
    ['khokhao', 'Kẻ Khờ', 'Village Idiot', 'dan', 'doi', 'Có thể dịch lá của mọi người khác sang trái hoặc phải một chỗ. Lá có khiên đứng yên.'],
    ['vachmat', 'Người Vạch Mặt', 'Revealer', 'dan', 'lat', 'Lật ngửa lá một người. Ra Sói hoặc Kẻ Chán Đời thì úp lại, chỉ mình biết.'],
    ['gackho', 'Người Gác Kho', 'Curator', 'dan', 'dau', 'Đặt một bùa ngẫu nhiên lên lá của một người, kể cả mình. Sáng ra người đó bí mật xem bùa. Bùa đổi vai thắng cả lá lẫn dấu.', [
      'Thành Sói',
      'Thành Kẻ Chán Đời',
      'Thành Dân Làng',
      'Không được nói, chỉ ra hiệu',
      'Quay mặt đi, vẫn được nói và chỉ',
      'Không có gì',
      'Gói Vai thêm có 6 bùa nữa: Thợ Săn, Vệ Sĩ, Hoàng Tử, Ma Cà Rồng, Kẻ Phản Bội, Ngoài Hành Tinh']],
    ['vesi', 'Vệ Sĩ', 'Bodyguard', 'dan', 'khien', 'Người mình chỉ lúc bỏ phiếu không chết. Người nhiều phiếu kế tiếp chết thay.'],
    ['soingu', 'Sói Ngủ', 'Dream Wolf', 'soi', 'ngu', 'Không thức. Các Sói khác biết mình, mình không biết họ.']
  ] },
  { id: 'vaithem', ten: 'Vai thêm', chu: 'Bonus Roles, 10 vai. Chỉ Kẻ Cướp Xác cần gói Ngoài Hành Tinh, còn lại ghép được với bộ cơ bản.', vai: [
    ['haoquang', 'Kẻ Soi Hào Quang', 'Aura Seer', 'dan', 'nhan', 'Gọi sau Kẻ Gây Rối. Biết những ai đã xem hoặc đổi lá, tính tới lúc đó.'],
    ['hoangtu', 'Hoàng Tử', 'Prince', 'dan', 'khien', 'Phiếu cho Hoàng Tử không được tính. Người nhiều phiếu kế tiếp chết thay.'],
    ['binguyen', 'Kẻ Bị Nguyền', 'Cursed', 'dan', 'vote', 'Thuộc phe Dân. Nếu có Sói hoặc Ma Cà Rồng bỏ phiếu cho mình thì thành phe đó. Khi đó mình chết là Dân thắng.'],
    ['chandoitap', 'Chán Đời Tập Sự', 'Apprentice Tanner', 'rieng', 'nhan', 'Biết ai là Kẻ Chán Đời, thắng cùng khi người đó chết. Không có ai thì chính mình phải chết.'],
    ['trongnom', 'Người Trông Nom', 'Beholder', 'dan', 'xem', 'Gọi gần cuối. Biết ai là Tiên Tri và Tiên Tri Tập Sự, rồi xem lá của họ có bị đổi không.'],
    ['haucan', 'Hầu Cận Sói', 'Squire', 'soi', 'xem', 'Gọi gần cuối. Biết ai là Sói và xem lá của họ có bị đổi không. Mình chết mà Sói sống thì vẫn thắng.'],
    ['vovai', 'Kẻ Vỗ Vai', 'Thing', 'dan', 'khac', 'Vỗ vai một người ngồi cạnh. Người đó biết chắc bên cạnh mình là ai. Chơi online thì máy báo.'],
    ['thaucam', 'Người Thấu Cảm', 'Empath', 'dan', 'khac', 'App hỏi vài người một câu vui, như ai đáng ngờ nhất. Họ nhắm mắt chỉ tay, và Người Thấu Cảm thấy hết.'],
    ['doansao', 'Nhà Tiên Đoán', 'Nostradamus', 'doi', 'xem', 'Xem từ 1 đến 3 lá. Gặp lá không phải phe Dân thì dừng và theo phe đó. App báo phe này cho cả làng. Mình phải sống mới thắng.'],
    ['cuopxac', 'Kẻ Cướp Xác', 'Body Snatcher', 'alien', 'doi', 'Cần gói Ngoài Hành Tinh. Thức cùng họ, rồi đổi lá với một người theo lệnh app. Lá lấy về cũng thành Ngoài Hành Tinh.']
  ] },
  { id: 'macarong', ten: 'Ma Cà Rồng', chu: 'Vampire, 14 vai và 2 luật riêng. Điểm mới là dấu úp trước mặt mỗi người.', vai: [
    ['l-changvang', 'Luật: Chạng vạng', 'Dusk', 'luat', 'dau', 'Trước ban đêm có một lượt đặt dấu. Xong, ai cũng mở mắt xem dấu của mình rồi mới vào đêm.'],
    ['l-daichien', 'Luật: Đại chiến', 'Epic Battle', 'luat', 'vote', 'Khi có cả Sói và Ma Cà Rồng: người nhiều phiếu nhất và nhì cùng chết. Dân phải giết được cả hai phe.', [
      'Một phiếu cũng tính là nhì.',
      'Hòa hạng nhất: chỉ những người hòa hạng nhất chết.',
      'Hòa hạng nhì: hạng nhất và mọi người hạng nhì chết.',
      'Phe quái thắng khi quái phe khác chết mà phe mình không ai chết.',
      'Một phe quái nằm hết giữa bàn thì bỏ phiếu như ván thường.']],
    ['batchuoc', 'Kẻ Bắt Chước', 'Copycat', 'doi', 'xem', 'Gọi trước Kẻ Nhân Bản. Xem một lá giữa bàn và trở thành vai đó. Tới lượt vai đó thì thức.'],
    ['macarong', 'Ma Cà Rồng', 'Vampire', 'cam', 'dau', 'Cùng chọn một người để đặt dấu cắn. Người đó thành Ma Cà Rồng.'],
    ['batuoc', 'Bá Tước', 'The Count', 'cam', 'dau', 'Cắn cùng nhóm, rồi đặt dấu Sợ lên một người. Người đó mất việc ban đêm.'],
    ['chuate', 'Chúa Tể', 'The Master', 'cam', 'khien', 'Nếu có Ma Cà Rồng khác chỉ vào Chúa Tể lúc bỏ phiếu, Chúa Tể không chết.'],
    ['taysai', 'Tay Sai', 'Renfield', 'cam', 'nhan', 'Biết ai là Ma Cà Rồng và ai bị cắn. Mình chết mà họ sống thì vẫn thắng. Không có Ma Cà Rồng nào thì về phe Dân.'],
    ['nguoibenh', 'Người Bệnh', 'Diseased', 'dan', 'dau', 'Đặt dấu Bệnh lên người ngồi cạnh. Ai bỏ phiếu cho người mang dấu, hoặc cho chính Người Bệnh, thì không thắng được.'],
    ['tinhyeu', 'Thần Tình Yêu', 'Cupid', 'dan', 'dau', 'Đặt dấu Yêu lên hai người. Một người chết thì người kia chết theo.'],
    ['xuigiuc', 'Kẻ Xúi Giục', 'Instigator', 'dan', 'dau', 'Đặt dấu Phản Bội. Người đó chỉ thắng khi có đồng đội của mình chết.'],
    ['mucsu', 'Mục Sư', 'Priest', 'dan', 'dau', 'Xóa dấu của mình, và có thể xóa dấu của một người khác.'],
    ['satthu', 'Sát Thủ', 'Assassin', 'rieng', 'dau', 'Đặt dấu Mục Tiêu lên một người. Người đó chết thì mình thắng.'],
    ['satthutap', 'Sát Thủ Tập Sự', 'Apprentice Assassin', 'rieng', 'nhan', 'Thắng khi Sát Thủ chết. Không có Sát Thủ thì tự đặt dấu Mục Tiêu.'],
    ['xathu', 'Xạ Thủ', 'Marksman', 'dan', 'xem', 'Xem lá của một người và xem dấu của một người khác.'],
    ['moctui', 'Kẻ Móc Túi', 'Pickpocket', 'dan', 'dau', 'Có thể đổi dấu của mình với một người rồi xem dấu mới.'],
    ['yeutinh', 'Yêu Tinh', 'Gremlin', 'dan', 'doi', 'Có thể tráo lá, hoặc tráo dấu, giữa hai người bất kỳ, kể cả mình.']
  ] },
  { id: 'alien', ten: 'Ngoài Hành Tinh', chu: 'Alien, 12 vai và 1 luật riêng. Mỗi ván app bốc một biến tấu khác nhau. Các tỉ lệ là của app gốc.', vai: [
    ['l-bienco', 'Luật: Biến cố', 'Ripple', 'luat', 'khac', 'Hết đêm app bốc một trong 16 biến cố, mỗi loại 5%. Còn 20% là không có gì.', [
      'Thảo luận chỉ 1 phút',
      'Lặp lại cả đêm, mỗi người theo lá lúc đầu',
      'Lặp lại cả đêm, có một người được mở mắt',
      'Vài người được xem lại lá mình',
      'Vài người không được nói tới khi bỏ phiếu xong',
      'Vài người phải quay mặt đi',
      'Một người được làm việc của Kẻ Gây Rối, Kẻ Trộm, Phù Thủy, Người Vạch Mặt hoặc Kẻ Say',
      'Một người được xem 1 hoặc 2 lá',
      'Hai người cùng xem một lá',
      'Hai người cho nhau xem lá rồi xáo lại',
      'Vài người được bỏ hai phiếu']],
    ['alien', 'Người Ngoài Hành Tinh', 'Alien', 'alien', 'nhan', 'Nhận mặt nhau, rồi làm theo một lệnh app bốc ngẫu nhiên.', [
      'Mỗi người xem riêng một lá: 30%',
      'Cả nhóm cùng xem một lá: 30%',
      'Chỉ nhìn nhau: 15%',
      'Cho nhau xem lá: 10%',
      'Chuyền lá cho đồng bọn bên trái: 5%',
      'Chuyền lá cho đồng bọn bên phải: 5%',
      'Giờ thảo luận còn một nửa: 5%',
      'Tắt sẵn, bật được: biến một người thành đồng bọn hoặc thành kẻ giúp việc']],
    ['nguoimay', 'Người Máy', 'Synthetic Alien', 'rieng', 'nhan', 'Thức cùng nhóm Ngoài Hành Tinh, nhưng chỉ thắng khi chính mình chết. Lúc đó mọi phe kia thua.'],
    ['uc', 'Ục', 'Groob', 'alien', 'nhan', 'Bình thường là đồng bọn. Nếu có cả Ịch thì chỉ thắng khi Ịch chết và mình sống. Khi đó Dân cũng thắng.'],
    ['ich', 'Ịch', 'Zerb', 'alien', 'nhan', 'Bình thường là đồng bọn. Nếu có cả Ục thì chỉ thắng khi Ục chết và mình sống. Khi đó Dân cũng thắng.'],
    ['thayboi', 'Thầy Bói', 'Oracle', 'dan', 'khac', 'App hỏi riêng một câu trước khi vào đêm, rồi báo kết quả cho cả làng. Không trả lời thì app chọn hộ.', [
      'Có muốn về phe quái không: 45%',
      'Có muốn đổi lá với giữa bàn không: 10%',
      'Có muốn xem lá giữa bàn không: 10%',
      'Có muốn chắc chắn có biến cố không: 10%',
      'Số ghế chẵn hay lẻ: 10%',
      'Muốn xem lá của ai: 10%',
      'Đoán số từ 1 đến 10: 5%. Đúng thì được thức cả đêm. Sai thì cả làng thắng bằng cách giết Thầy Bói']],
    ['conbo', 'Con Bò', 'Cow', 'dan', 'nhan', 'Ngồi cạnh Người Ngoài Hành Tinh thì bị chạm vào tay. Biết có, không biết là bên nào.'],
    ['thulinh', 'Thủ Lĩnh', 'Leader', 'dan', 'nhan', 'Biết ai là Người Ngoài Hành Tinh. Nếu tất cả bọn họ cùng chỉ vào mình thì họ thắng. Có cả Ục và Ịch thì mình chỉ thắng khi cả hai còn sống.'],
    ['ngoaicam', 'Nhà Ngoại Cảm', 'Psychic', 'dan', 'xem', 'Xem một lá, có khi hai lá. App chỉ định xem của ai: người ngồi cạnh, số ghế chẵn, số ghế lẻ, hoặc ghế cụ thể.'],
    ['lauca', 'Kẻ Láu Cá', 'Rascal', 'dan', 'doi', 'App cho làm việc của một trong ba vai: Kẻ Gây Rối, Kẻ Trộm hoặc Phù Thủy. Có khi giới hạn theo số ghế.'],
    ['boctran', 'Kẻ Bóc Trần', 'Exposer', 'dan', 'lat', 'App ra số lá từ 1 đến 3. Lật ngửa đúng số đó ở giữa bàn cho cả làng thấy, hoặc không lật gì.'],
    ['khoinhay', 'Khối Nhầy', 'Blob', 'rieng', 'khac', 'Không thức. Nuốt vài người ngồi cạnh theo lệnh app. Thắng khi mình và những người đó đều sống. Phe khác vẫn thắng cùng được.', [
      '3 người chơi: không nuốt ai',
      '4 người: nuốt 1',
      '5-6 người: nuốt 2',
      '7-8 người: nuốt 3',
      'Từ 9 người: nuốt 4']],
    ['khamliem', 'Người Khâm Liệm', 'Mortician', 'rieng', 'xem', 'App cho xem lá của một, cả hai, hoặc không người ngồi cạnh nào. Thắng khi có một người ngồi cạnh chết. Phe khác vẫn thắng cùng được.']
  ] },
  { id: 'hanhquyet', ten: 'Hành Quyết', chu: '57 lá, 24 loại. Số lá là tôi tạm chia, trừ Tiên Tri và Sói Hú.', vai: [
    ['hq-vote', 'Vote', '13 lá', 'bai', 'vote', 'Người bị đặt nhận 1 vote.'],
    ['hq-thitruong', 'Thị Trưởng', '2 lá', 'bai', 'vote', 'Người bị đặt nhận 2 vote.'],
    ['hq-daobac', 'Dao Bạc', '3 lá', 'bai', 'vote', 'Nhận 1 vote. Sói không được đánh lên đồng đội.'],
    ['hq-nhansoi', 'Nhẫn Sói', '2 lá', 'bai', 'vote', 'Nhận 2 vote và rút ngay 1 lá từ xấp bài.'],
    ['hq-quantoa', 'Quan Tòa', '1 lá', 'bai', 'vote', 'Đặt trước một người. Hết ban ngày mà nhiều người bằng vote cao nhất, người đó chọn ai bị treo cổ.'],
    ['hq-thosan', 'Thợ Săn', '1 lá', 'bai', 'dau', 'Đặt dấu Target. Hết ban ngày, Target nhận thêm nửa số vote của Thợ Săn, làm tròn xuống.'],
    ['hq-trucxuat', 'Trục Xuất', '2 lá', 'bai', 'khien', 'Đánh lên người đang 0 vote. Hôm đó người ấy không vote ai và không bị ai vote.'],
    ['hq-tusi', 'Tu Sĩ', '1 lá', 'bai', 'khien', 'Đặt trước một người. Không ai tác động lên người đó cho tới lượt của họ.'],
    ['hq-baove', 'Bảo Vệ', '3 lá', 'bai', 'khien', 'Đêm đó không bị Vuốt Sói.'],
    ['hq-soitrang', 'Sói Trắng', '1 lá', 'bai', 'khac', 'Đặt giữa hai người ngồi cạnh nhau. Đêm đó ai trong hai người nhận Vuốt Sói thì chết, kể cả Sói.'],
    ['hq-tihi', 'Cô Bé Ti Hí', '2 lá', 'bai', 'xem', 'Đêm đó không ai chết thì được bí mật xem 1 lá Night.'],
    ['hq-tientri', 'Tiên Tri', '3 lá', 'bai', 'xem', 'Người bị đặt được soi vai một người chưa có dấu Trăng. Dùng xong bỏ khỏi ván.'],
    ['hq-phuthuy', 'Phù Thủy', '5 lá', 'bai', 'dau', 'Đặt hoặc bỏ 1 dấu Cursed trước một người. Đủ 3 dấu thì chết và hết ban ngày.'],
    ['hq-cupid', 'Cupid', '1 lá', 'bai', 'dau', 'Chọn hai người. Hết hôm đó họ không thể tăng vote cho nhau.'],
    ['hq-anxa', 'Ân Xá', '2 lá', 'bai', 'huy', 'Hủy 1 lá Vote trước mặt một người.'],
    ['hq-tieuphu', 'Tiều Phu', '3 lá', 'bai', 'huy', 'Hủy một lá trước mặt một người, trừ lá Vote.'],
    ['hq-diembao', 'Điềm Báo', '2 lá', 'bai', 'doi', 'Chuyển 1 lá Vote từ người này sang người khác.'],
    ['hq-hiepuoc', 'Hiệp Ước', '2 lá', 'bai', 'doi', 'Rút 2 lá, đưa người khác 1, giữ 1. Cuối lượt không rút nữa.'],
    ['hq-bachia', 'Ba Chĩa', '1 lá', 'bai', 'huy', 'Một người mất 1 lá trên tay, bốc ngẫu nhiên. Hết bài thì bị bỏ lượt.'],
    ['hq-lamquyen', 'Lạm Quyền', '2 lá', 'bai', 'khac', 'Ai có lá Vote phải đánh theo ý bạn. Không có thì cho bạn xem hết bài trên tay.'],
    ['hq-cam', 'Cấm', '2 lá', 'bai', 'ngu', 'Tới lượt, người đó bỏ lá này và mất lượt.'],
    ['hq-phapsucam', 'Pháp Sư Câm', '1 lá', 'bai', 'ngu', 'Người đó không được nói hết hôm đó. Chơi online thì cũng bị khóa chat.'],
    ['hq-soihu', 'Sói Hú', '1 lá', 'bai', 'khac', 'Rút trúng thì hết ban ngày. Người nhiều vote nhất chết, hòa thì không ai chết nếu không có Quan Tòa.'],
    ['hq-pharoi', 'Kẻ Phá Rối', '1 lá', 'bai', 'khac', 'Tôi chưa biết lá này làm gì. Bạn ghi giúp vào ô ghi chú.']
  ] }
];

// Câu hỏi cần user quyết. [id, câu hỏi, giải thích ngắn, [lựa chọn, đề xuất ở đầu]]
const HOI = [
  ['q-thutu', 'Làm các gói One Night theo thứ tự nào?', 'Mỗi gói thêm nhiều luật đan vào nhau, nên làm xong và chơi thử từng gói.', ['Cơ bản, Mở rộng, Vai thêm, Ma Cà Rồng, Ngoài Hành Tinh', 'Đưa Ngoài Hành Tinh lên trước Ma Cà Rồng', 'Chỉ làm Cơ bản, Mở rộng và Vai thêm']],
  ['q-songuoi', 'One Night cho tối đa bao nhiêu người?', 'Luật gốc ghi 10. Càng đông thì đêm càng dài và càng khó suy luận.', ['20 người', '16 người', '10 người như luật gốc']],
  ['q-chat', 'Chat chữ hoạt động thế nào?', 'Chat bị khóa ban đêm, để không ai nhắn trong lúc cả làng nhắm mắt.', ['Mở khi có người ở xa', 'Luôn mở, kể cả khi cả nhóm ngồi cùng bàn', 'Chỉ có câu soạn sẵn và biểu cảm']],
  ['q-chatrieng', 'Có kênh chat riêng không?', 'Dành cho Nhiều Night: Sói bàn nhau ban đêm, người chết nói chuyện với nhau.', ['Có cả kênh Sói và kênh người chết', 'Chỉ kênh người chết', 'Không có kênh riêng']],
  ['q-theosoi', 'Không ai là Sói, chỉ Kẻ Theo Sói bị giết?', 'Wiki ghi Dân chỉ thắng khi giết được Sói, hoặc khi không có Sói và không ai chết. Nhưng trang Kẻ Theo Sói lại nói lúc này họ đóng vai Sói.', ['Không ai thắng', 'Dân thắng, vì Kẻ Theo Sói đang đóng vai Sói']],
  ['q-hetgio', 'Tới lượt ban đêm mà không kịp chọn?', 'Mỗi vai có khoảng 10 giây.', ['Coi như bỏ qua, riêng việc bắt buộc thì app chọn ngẫu nhiên', 'App luôn chọn ngẫu nhiên', 'Chờ tới khi chọn xong']],
  ['q-quantoa', 'Người giữ Quan Tòa cũng nằm trong nhóm bằng vote?', 'Lúc đó họ được tự quyết định mạng mình.', ['Vẫn được chọn, và được chọn người khác', 'Mất quyền, không ai chết']]
];

// Tình huống thắng thua để xem bằng mắt. vai và phiếu theo thứ tự người chơi.
const CANH = [
  ['c-soichet', 'Bắt trúng Sói', ['soi', 'tientri', 'trom', 'dan', 'dan'], [1, 0, 0, 0, 1]],
  ['c-hoa', 'Bằng phiếu', ['soi', 'tientri', 'trom', 'dan'], [1, 0, 0, 1]],
  ['c-vong', 'Chỉ vòng tròn mà vẫn có Sói', ['soi', 'tientri', 'trom', 'dan', 'dan'], [1, 2, 3, 4, 0]],
  ['c-vongdung', 'Chỉ vòng tròn, không có Sói', ['matngu', 'tientri', 'trom', 'dan', 'dan'], [1, 2, 3, 4, 0]],
  ['c-chandoi', 'Kẻ Chán Đời được toại nguyện', ['soi', 'chandoi', 'trom', 'dan', 'dan'], [1, 0, 1, 1, 0]],
  ['c-cungchet', 'Kẻ Chán Đời và Sói cùng chết', ['soi', 'chandoi', 'trom', 'dan'], [1, 0, 0, 1]],
  ['c-thosan', 'Thợ Săn kéo theo Sói', ['soi', 'thosan', 'trom', 'dan', 'dan'], [1, 0, 1, 1, 2]],
  ['c-theosoi', 'Kẻ Theo Sói chết thay', ['soi', 'theosoi', 'trom', 'dan', 'dan'], [1, 0, 1, 1, 0]],
  ['c-nham', 'Không có Sói, giết nhầm', ['matngu', 'tientri', 'trom', 'dan', 'dan'], [1, 0, 1, 1, 2]],
  ['c-theosoithoat', 'Không có Sói, Kẻ Theo Sói thoát', ['theosoi', 'tientri', 'trom', 'dan', 'dan'], [1, 0, 1, 1, 0]]
];
// Những gì đã chốt với user ngày 24/12/2026, hiện ngay dưới từng mục.
const CHOT = {
  'q-thutu': 'Làm lần lượt Cơ bản, Mở rộng, Vai thêm, Ma Cà Rồng, Ngoài Hành Tinh.',
  'q-songuoi': 'One Night chơi từ 3 đến 10 người.',
  'q-chat': 'Mở chat ban đêm không có ích gì, nên chat chỉ mở ban ngày, khi có người ở xa. Ngoại lệ là kênh Sói ở Nhiều Night.',
  'q-chatrieng': 'Nhiều Night có kênh Sói và kênh người chết.',
  'q-theosoi': 'Không ai thắng.',
  'q-hetgio': 'Bỏ qua. Riêng việc bắt buộc thì app chọn ngẫu nhiên.',
  'q-quantoa': 'Vẫn được chọn, và được chọn người khác.',
  'v-nhanban': 'Làm theo One Night Wiki. Bấm Chi tiết để xem, hoặc bật vai này trong tab Chơi thử.',
  'v-trom': 'Đã viết lại theo ghi chú của bạn.',
  'v-theosoi': 'Bằng phiếu cao nhất thì cùng chết, như luật gốc. Câu luật đã viết lại cho rõ.'
};
if (typeof module !== 'undefined') module.exports = { GOI, HOI, CANH, CHOT };

"""Tạo giọng dẫn bằng edge-tts (mượn bản có sẵn trong video-studio) rồi xử lý bằng FFmpeg.
Chạy từ thư mục game:  ../../../../video-studio/.venv/Scripts/python.exe tools/tao-giong.py
Chỉ tạo những câu còn thiếu. Muốn làm lại câu nào thì chuyển file mp3 của câu đó đi chỗ khác."""
import asyncio, os, subprocess, sys, tempfile, edge_tts
TEN = {'nhanban': 'Kẻ Nhân Bản', 'soi': 'Ma Sói', 'theosoi': 'Kẻ Theo Sói', 'hoikin': 'Hội Kín', 'tientri': 'Tiên Tri', 'trom': 'Kẻ Trộm', 'gayroi': 'Kẻ Gây Rối', 'say': 'Kẻ Say', 'matngu': 'Người Mất Ngủ',
 'linhgac': 'Lính Gác', 'soidau': 'Sói Đầu Đàn', 'soitri': 'Sói Tiên Tri', 'trituc': 'Tiên Tri Tập Sự', 'dieutra': 'Thám Tử', 'phepdoi': 'Phù Thủy', 'khokhao': 'Kẻ Khờ', 'vachmat': 'Người Vạch Mặt', 'gackho': 'Người Gác Kho'}
CAU = {
 'mo': 'Đêm xuống rồi. Cả làng, nhắm mắt lại.',
 'nhanban': 'Kẻ Nhân Bản, mở mắt ra. Hãy xem lá của một người và trở thành vai đó. Nếu vai mới có việc phải làm, hãy làm ngay.',
 'soi': 'Ma Sói, mở mắt ra và tìm đồng bọn. Nếu chỉ có một mình, bạn được xem một lá ở giữa bàn.',
 'theosoi': 'Kẻ Theo Sói, mở mắt ra. Hãy xem ai là Ma Sói.',
 'hoikin': 'Hội Kín, mở mắt ra và nhận ra nhau.',
 'tientri': 'Tiên Tri, mở mắt ra. Hãy xem bài của một người, hoặc hai lá ở giữa bàn.',
 'trom': 'Kẻ Trộm, mở mắt ra. Bạn có thể đổi lá của mình với một người, rồi xem lá mới.',
 'gayroi': 'Kẻ Gây Rối, mở mắt ra. Bạn có thể tráo lá của hai người khác.',
 'say': 'Kẻ Say, mở mắt ra. Hãy đổi lá của mình với một lá ở giữa bàn.',
 'matngu': 'Người Mất Ngủ, mở mắt ra. Hãy xem lại lá của mình.',
 'nbmn': 'Kẻ Nhân Bản, nếu bạn đã thành Người Mất Ngủ, hãy mở mắt ra và xem lại lá của mình.',
 **{f'{k}-dong': f'{t}, nhắm mắt lại.' for k, t in TEN.items()},
 'sang': 'Trời sáng rồi. Cả làng, thức dậy. Đêm qua, ai là Sói?',
 'luotban': 'Tới lượt bạn.', 'motphut': 'Còn một phút.', 'phieu': 'Hết giờ. Ba. Hai. Một. Chỉ tay!', 'dung': 'Tạm dừng. Có người mất kết nối.',
 'ket-dan': 'Dân làng thắng.', 'ket-soi': 'Phe Sói thắng.', 'ket-khong': 'Không ai thắng.', 'ket-chandoi': 'Kẻ Chán Đời thắng.', 'ket-theosoi': 'Kẻ Theo Sói thắng.',
 'hq-nhan': 'Cả làng, nhắm mắt lại. Ma Sói, mở mắt ra và nhìn nhau.', 'hq-nhan2': 'Cả làng, nhắm mắt lại. Ma Sói và Kẻ Phản Bội, mở mắt ra và nhìn nhau.', 'hq-phanboi': 'Ma Sói, nhắm mắt lại. Kẻ Phản Bội, mở mắt ra và xem ai là Ma Sói.', 'hq-thiensu': 'Nhắm mắt lại. Thiên Sứ, mở mắt ra và chọn một người để xem vai.', 'hq-bd2': 'Nhắm mắt lại. Trời sáng rồi. Cả làng, mở mắt ra và tìm Ma Sói.',
 # One Night Daybreak
 'linhgac': 'Lính Gác, mở mắt ra. Bạn có thể đặt khiên lên lá của một người khác.',
 'soidau': 'Sói Đầu Đàn, mở mắt ra. Hãy đổi lá Sói ở giữa bàn cho một người không phải Sói.',
 'soitri': 'Sói Tiên Tri, mở mắt ra. Bạn có thể xem lá của một người.',
 'trituc': 'Tiên Tri Tập Sự, mở mắt ra. Bạn có thể xem một lá ở giữa bàn.',
 'dieutra': 'Thám Tử, mở mắt ra. Bạn có thể xem lá của hai người. Nhưng nếu thấy Ma Sói, hoặc Kẻ Chán Đời, bạn sẽ trở thành vai đó.',
 'phepdoi': 'Phù Thủy, mở mắt ra. Bạn có thể xem một lá ở giữa bàn, rồi phải đổi lá đó cho một người.',
 'khokhao': 'Kẻ Khờ, mở mắt ra. Bạn có thể dịch lá của mọi người khác sang trái, hoặc sang phải.',
 'vachmat': 'Người Vạch Mặt, mở mắt ra. Bạn có thể lật ngửa lá của một người.',
 'gackho': 'Người Gác Kho, mở mắt ra. Bạn có thể đặt một lá bùa lên lá của một người.',
 'nbvm': 'Kẻ Nhân Bản, nếu bạn đã thành Người Vạch Mặt, hãy mở mắt ra và lật ngửa lá của một người.',
 'nbgk': 'Kẻ Nhân Bản, nếu bạn đã thành Người Gác Kho, hãy mở mắt ra và đặt một lá bùa.',
 # Vai thêm của Ultimate Werewolf
 'nd-giangho': 'Giang Hồ, mở mắt ra. Bạn muốn hai người nào phải chết?', 'nd-giangho-dong': 'Giang Hồ, nhắm mắt lại.',
 'nd-thayte': 'Thầy Tế, mở mắt ra. Bạn có muốn ban phước cho ai không?', 'nd-thayte-dong': 'Thầy Tế, nhắm mắt lại.',
 'nd-thamtu': 'Thám Tử, mở mắt ra. Bạn có muốn dò quanh ai không?', 'nd-thamtu-dong': 'Thám Tử, nhắm mắt lại.',
 'nd-badong': 'Bà Đồng, mở mắt ra. Bạn muốn hỏi về ai?', 'nd-badong-dong': 'Bà Đồng, nhắm mắt lại.',
 'nd-phapsusoi': 'Pháp Sư Sói, mở mắt ra. Ai là Tiên Tri?', 'nd-phapsusoi-dong': 'Pháp Sư Sói, nhắm mắt lại.',
 'nd-phapsucam': 'Pháp Sư Câm, mở mắt ra. Ngày mai, ai sẽ phải câm?', 'nd-phapsucam-dong': 'Pháp Sư Câm, nhắm mắt lại.',
 'nd-giaochu': 'Giáo Chủ, mở mắt ra. Đêm nay bạn dụ ai theo?', 'nd-giaochu-dong': 'Giáo Chủ, nhắm mắt lại.',
 'nd-gayroi': 'Kẻ Gây Rối, mở mắt ra. Bạn có muốn gây rối không?', 'nd-gayroi-dong': 'Kẻ Gây Rối, nhắm mắt lại.',
 'nd-phieu2': 'Kẻ Gây Rối bắt treo thêm một người. Ba. Hai. Một. Chỉ tay!', 'ket-giaochu': 'Cả làng đã theo Giáo Chủ. Giáo Chủ thắng.',
 'nd-soi-dau': 'Ma Sói, mở mắt ra và nhìn nhau.', 'nd-dem-hoangtu': 'Đó là Hoàng Tử, không bị treo cổ. Đêm xuống rồi. Cả làng, nhắm mắt lại.', 'hq-bd': 'Ma Sói, nhắm mắt lại. Trời sáng rồi. Cả làng, mở mắt ra và tìm Ma Sói.', 'hq-sang-chet': 'Trời sáng rồi. Đêm qua, có người đã chết.', 'hq-sang-yen': 'Trời sáng rồi. Đêm qua, không ai chết.',
 'hq-toi-chet': 'Một người đã chết. Đêm xuống, mỗi người hãy xem lá bài đêm của mình.', 'hq-toi-khong': 'Không ai chết. Đêm xuống, mỗi người hãy xem lá bài đêm của mình.',
 'hq-hu-chet': 'Sói hú. Người nhiều vote nhất đã chết. Đêm xuống, mỗi người hãy xem lá bài đêm của mình.', 'hq-hu-khong': 'Sói hú. Hôm nay không ai bị treo cổ. Đêm xuống, mỗi người hãy xem lá bài đêm của mình.',
 'hq-cuoptrang': 'Sói hú. Nhưng có người giữ Cướp Trăng, được đánh thêm một lượt.',
 'hq-quantoa': 'Sói hú. Số vote bằng nhau. Quan Tòa, hãy chọn ai phải chết.', 'hq-cobe': 'Đêm nay không ai chết. Cô Bé Ti Hí được xem lén hai lá bài đêm.',
 'nd-cupid': 'Cupid, mở mắt ra. Hãy ghép đôi hai người.', 'nd-cupid-dong': 'Cupid, nhắm mắt lại.', 'nd-capdoi': 'Hai người vừa được ghép đôi, mở mắt ra và nhìn nhau.', 'nd-capdoi-dong': 'Cặp đôi, nhắm mắt lại.',
 'nd-baove': 'Bảo Vệ, mở mắt ra. Đêm nay bạn muốn bảo vệ ai?', 'nd-baove-dong': 'Bảo Vệ, nhắm mắt lại.', 'nd-soi': 'Ma Sói, mở mắt ra. Đêm nay các bạn muốn cắn ai?', 'nd-tientri': 'Tiên Tri, mở mắt ra. Đêm nay bạn muốn soi ai?',
 'nd-phuthuy': 'Phù Thủy, mở mắt ra. Bạn muốn cứu ai, hay đầu độc ai không?', 'nd-phuthuy-dong': 'Phù Thủy, nhắm mắt lại.', 'nd-thosan': 'Thợ Săn đã chết. Thợ Săn, hãy chọn một người để bắn.',
 'nd-bienho': 'Người bị chỉ nhiều nhất, hãy nói lời cuối.', 'nd-xu': 'Cả làng quyết định. Treo cổ, hay tha?', 'nd-dem-treo': 'Một người đã bị treo cổ. Đêm xuống rồi. Cả làng, nhắm mắt lại.', 'nd-dem-khong': 'Hôm nay không ai bị treo cổ. Đêm xuống rồi. Cả làng, nhắm mắt lại.',
 'nd-sang-chet': 'Trời sáng rồi. Đêm qua, có người đã chết.', 'nd-sang-yen': 'Trời sáng rồi. Đêm qua, không ai chết.', 'ket-doi': 'Cặp đôi thắng.',
 'ket-dan-chandoi': 'Dân làng và Kẻ Chán Đời cùng thắng.', 'ket-theosoi-chandoi': 'Kẻ Theo Sói và Kẻ Chán Đời cùng thắng.',
}
RA = os.path.join(os.path.dirname(__file__), '..', 'public', 'tieng')
LOC = 'silenceremove=start_periods=1:start_threshold=-45dB,bass=g=4:f=140,aecho=0.85:0.5:55|110|190:0.16|0.10|0.06,loudnorm=I=-17:TP=-2,apad=pad_dur=0.3'
async def mot(k, t, sem, tam):
    ra = os.path.join(RA, k + '.mp3')
    if os.path.exists(ra): return True
    async with sem:
        for lan in range(6):
            tho = os.path.join(tam, k + '.mp3')
            try:
                await asyncio.wait_for(edge_tts.Communicate(t, 'vi-VN-NamMinhNeural', rate='-16%', pitch='-14Hz').save(tho), 20)
                if os.path.getsize(tho) < 2000: raise ValueError('rỗng')
                subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tho, '-af', LOC, '-ac', '1', '-ar', '44100', '-b:a', '64k', ra], check=True)
                print('ok', k, flush=True); return True
            except Exception as e:
                print('lỗi', k, type(e).__name__, flush=True); await asyncio.sleep(3 + 3 * lan)
    return False
async def main():
    sem = asyncio.Semaphore(2)
    with tempfile.TemporaryDirectory() as tam: r = await asyncio.gather(*(mot(k, t, sem, tam) for k, t in CAU.items()))
    print(f'Có {sum(r)}/{len(CAU)} câu', flush=True)
sys.stdout.reconfigure(encoding='utf-8'); asyncio.run(main())

# Ghép cảnh quay của máy Linh thành một đoạn 30 hình/giây, khớp mốc tiếng
import json,bisect,subprocess,sys
D=sys.argv[1]; ra=sys.argv[2]; q=json.load(open(D+'/so.json',encoding='utf-8')); t0=q['khung'][0]; k=[(x-t0)/1000 for x in q['khung']]; m={a:(x-t0)/1000 for a,x in q['moc'].items()}
B=1.2 # clip bắt đầu ở giây 1.2 của phim
def src(v):
  if v<2.45: return m['d-nam-Vote']+v-1.7
  if v<3.5: return m['d-linh-Vote']+v-2.8
  if v<4.5: return m['d-khoa-Vote']+v-3.9
  if v<5.95: return m['d-nam-Thị']+v-4.9
  return min(m['l-linh-Nhẫn']+(v-6.1)*.85, m['d-linh-Nhẫn']-.06)
n=round((7.6-B)*30); p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=1080:2160:in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','13','-g','10','-preset','medium',ra],stdin=subprocess.PIPE)
for i in range(n): p.stdin.write(open(f"{D}/{max(0,bisect.bisect_right(k,src(B+(i+.5)/30))-1):05d}.jpg",'rb').read())
p.stdin.close(); print('ra',p.wait(),n)

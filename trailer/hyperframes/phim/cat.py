# Ghép cảnh quay thật thành clip 30 hình/giây khớp mốc phim. python cat.py <thư mục cảnh> <mo|v1|v2|v3>
# Mỗi chặng: [từ, tới (giây trong cảnh phim), từ, tới (giây trong cảnh quay)]
import json,bisect,subprocess,sys
goc,ten=sys.argv[1],sys.argv[2]
BANG={'mo':('../canh5/o-linh',[[2,4.3,8.7,9.3],[4.3,5.5,9.3,10.6]]),
 'v1':('o-linh',[[1.1,2.1,48.6,49.42],[2.1,2.6,49.42,50.02],[2.6,3.2,50.02,50.3],[3.2,6,50.4,53],[6,6.6,81.2,82.05],[6.6,7.9,82.05,83.7],[7.9,8.12,87.9,88.1],[8.12,8.45,90.2,90.6],[8.45,9.5,91.3,92.7],[9.5,12.5,92.95,95.9]]),
 'v2':('linh',[[1.1,3,35,36.77],[3,3.7,36.77,37.58],[3.7,5.5,37.58,39.3],[5.5,7,45.1,46.6],[7,7.5,50.2,51.35],[7.5,9,51.35,52.6],[9,11,52.6,59.4]]),
 'v3':('h-linh',None)}
may,ch=BANG[ten]; D=f'{goc}/{may}'; q=json.load(open(D+'/so.json',encoding='utf-8')); t0=q['khung'][0]; k=[(x-t0)/1000 for x in q['khung']]; m={a:(x-t0)/1000 for a,x in q['moc'].items()}
if ten=='v3': ch=[[1.2,2.45,m['d-nam-Vote']-.6,m['d-nam-Vote']+.65],[2.45,3.45,m['d-linh-Vote']-.35,m['d-linh-Vote']+.65],[3.45,4.45,m['d-khoa-Vote']-.35,m['d-khoa-Vote']+.65],[4.45,5.95,m['d-nam-Thị']-.35,m['d-nam-Thị']+1.15],[5.95,7.6,m['l-linh-Nhẫn']-.1275,m['d-linh-Nhẫn']-.06]]
def src(v):
  a,b,x,y=next((c for c in ch if v<c[1]),ch[-1]); return min(y,x+(v-a)*(.85 if ten=='v3' and a==5.95 else (y-x)/(b-a)))
A,Z=ch[0][0],ch[-1][1]; n=round((Z-A)*30); ra='assets/linh.mp4' if ten=='v3' else f'assets/c-{ten}.mp4'
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=1080:2160:in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','13','-g','10','-preset','medium',ra],stdin=subprocess.PIPE)
for i in range(n): p.stdin.write(open(f"{D}/{max(0,bisect.bisect_right(k,src(A+(i+.5)/30))-1):05d}.jpg",'rb').read())
p.stdin.close(); print(ra,p.wait(),n)

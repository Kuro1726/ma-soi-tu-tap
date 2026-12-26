#!/bin/bash
# Xuất phim: bash xuat.sh <thư mục tạm> <file ra> [hình/giây: 120 cho bản cuối, 30 cho bản nháp] [chỉ xuất lại mấy cảnh này rồi ghép]
cd "$(dirname "$0")"; export HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_BROWSER_PATH="${HYPERFRAMES_BROWSER_PATH:-C:/Program Files/Google/Chrome/Application/chrome.exe}"
T=$1; RA=$2; F=${3:-120}; CANH=${@:4}; for c in ${CANH:-mo v1 v2 v3}; do npx hyperframes render --composition $([ $c = mo ] && echo index || echo $c).html --fps $F --quality looks --crf 12 --workers 6 --browser-gpu --output "$T/$c-$F.mp4" > "$T/$c.log" 2>&1 || { tail -5 "$T/$c.log"; exit 1; }; done
for c in mo v1 v2 v3; do [ -f "$T/$c-$F.mp4" ] || { echo "Chưa ghép: thiếu $c"; exit 0; }; done
[ -f "$T/tieng.wav" ] || node tieng.mjs "$T/tieng.wav"
# 120 hình trộn ba lấy một mỗi bốn hình, thành vệt mờ chuyển động của máy quay thật
L=""; [ $F = 120 ] && L="tmix=frames=3,select='eq(mod(n,4),2)',setpts=N/30/TB,"
ffmpeg -y -v error -i "$T/mo-$F.mp4" -i "$T/v1-$F.mp4" -i "$T/v2-$F.mp4" -i "$T/v3-$F.mp4" -i "$T/tieng.wav" -filter_complex "[0:v]${L}setsar=1[a];[1:v]${L}setsar=1[b];[2:v]${L}setsar=1[c];[3:v]${L}setsar=1[d];[a][b][c][d]concat=n=4:v=1:a=0[v]" -map "[v]" -map 4:a -r 30 -c:v libx264 -preset medium -crf ${CRF:-18} -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$RA"

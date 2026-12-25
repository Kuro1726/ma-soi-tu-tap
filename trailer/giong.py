"""Các câu giọng dẫn chỉ dùng trong trailer. Cùng giọng và cách xử lý với game/tools/tao-giong.py.
Chạy: <video-studio>/.venv/Scripts/python trailer/giong.py"""
import asyncio, os, subprocess, tempfile, edge_tts
CAU = {'may': 'Mỗi người một điện thoại. Không cần bộ bài.', 'tin': 'Đêm nay, bạn tin ai?', 'v1': 'Ván một.', 'v2': 'Ván hai.',
       'ke': 'Linh nói dối. Linh nói thật. Nhưng không ai tin. Ván ba. Linh trả đũa.',
       'ke2': 'Đây là Linh. Linh trộm trúng lá Sói. Và Linh thắng. Lần này, Linh là Tiên Tri.'} # gộp một lần thu rồi tieng.mjs cắt từng câu: câu quá ngắn hay bị dịch vụ từ chối
RA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'giong')
LOC = 'silenceremove=start_periods=1:start_threshold=-45dB,bass=g=4:f=140,aecho=0.85:0.5:55|110|190:0.16|0.10|0.06,loudnorm=I=-17:TP=-2,apad=pad_dur=0.3'
async def main():
    with tempfile.TemporaryDirectory() as tam:
        for k, t in CAU.items():
            if os.path.exists(os.path.join(RA, k + '.mp3')): continue
            f = os.path.join(tam, k + '.mp3'); await edge_tts.Communicate(t, 'vi-VN-NamMinhNeural', rate='-16%', pitch='-14Hz').save(f)
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-af', LOC, '-ac', '1', '-ar', '44100', '-b:a', '96k', os.path.join(RA, k + '.mp3')], check=True)
asyncio.run(main())

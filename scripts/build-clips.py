"""Tạo các đoạn minh họa ngắn tự vẽ. Cần Pillow và imageio-ffmpeg khi tạo lại."""
from pathlib import Path
import math
import subprocess
from PIL import Image, ImageDraw
import imageio_ffmpeg

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "media"
OUT.mkdir(exist_ok=True)
W, H, FPS, FRAMES = 640, 360, 20, 80

def ellipse(draw, box, fill, outline=None, width=1):
    draw.ellipse(box, fill=fill, outline=outline, width=width)

def mountains(draw, phase):
    for layer, color in enumerate(("#8ab8ac", "#57978b", "#397467")):
        base = 150 + layer * 34
        points = [(0, H)]
        for x in range(-20, W + 25, 10):
            y = base - abs(math.sin(x / (44 + layer * 12) + layer)) * (50 + layer * 16)
            points.append((x, y))
        points.extend([(W, H)])
        draw.polygon(points, fill=color)
    draw.rectangle((0, 250, W, H), fill="#69aaa8")
    for i in range(22):
        x = (i * 67 + phase * 30) % 680 - 40
        y = 265 + (i * 17) % 85
        draw.line((x, y, x + 20 + i % 5 * 4, y), fill="#a8d2c2", width=2)

def planet(draw, phase, rings=False, red=False):
    for i in range(35):
        x, y = (i * 97 + 41) % W, (i * 53 + 19) % H
        ellipse(draw, (x, y, x + 2, y + 2), "#b8cdd0")
    cx, cy = 320, 180
    if rings:
        for r in (125, 134, 144):
            draw.ellipse((cx-r, cy-35-(r-125)*0.4, cx+r, cy+35+(r-125)*0.4), outline="#c8a677", width=5)
    ellipse(draw, (cx-69, cy-69, cx+69, cy+69), "#b76549" if red else "#cfa875")
    for i in range(7):
        y = cy-48+i*15
        half = math.sqrt(max(0, 66**2-(y-cy)**2))
        draw.line((cx-half, y, cx+half, y+3), fill="#9e503e" if red else "#b58d60", width=4)
    if rings:
        for r in (125, 134, 144):
            draw.arc((cx-r, cy-35-(r-125)*0.4, cx+r, cy+35+(r-125)*0.4), 0, 180, fill="#e1c494", width=5)
    if red:
        for offset, radius in ((1.0, 100), (3.8, 130)):
            x, y = cx+radius*math.cos(phase+offset), cy+radius*0.55*math.sin(phase+offset)
            ellipse(draw, (x-7, y-7, x+7, y+7), "#c4a992")

def moon(draw, phase):
    for i in range(32):
        x, y = (i * 89 + 11) % W, (i * 43 + 9) % H
        ellipse(draw, (x, y, x+2, y+2), "#afc8d1")
    for i in range(5):
        cx, cy = 76+i*122, 180
        ellipse(draw, (cx-44, cy-44, cx+44, cy+44), "#273e51")
        width = int(44 * math.cos(phase * 0.3 + i * math.pi / 4))
        draw.pieslice((cx-44, cy-44, cx+44, cy+44), 270, 90, fill="#ded9ba")
        ellipse(draw, (cx-abs(width), cy-44, cx+abs(width), cy+44), "#273e51" if width>0 else "#ded9ba")

def manuscript(draw, phase):
    draw.rounded_rectangle((105, 48, 535, 312), radius=16, fill="#bb966b")
    draw.rounded_rectangle((117, 42, 523, 300), radius=12, fill="#ead7ac")
    for i in range(8):
        y = 78+i*25
        draw.line((150, y, 470-(i*31)%66, y), fill="#8f7657", width=3)
    x = 165 + int(270 * (phase / (2*math.pi)))
    draw.polygon([(x, 220), (x+33, 139), (x+53, 126), (x+40, 162)], fill="#476e62")

def bridge(draw, phase):
    draw.rectangle((0, 205, W, H), fill="#70a6a0")
    for x in range(0, W, 80):
        draw.rectangle((x, 125, x+66, 207), fill="#d8ae74")
        draw.polygon([(x-5, 125), (x+32, 99), (x+72, 125)], fill="#9b6347")
    draw.rounded_rectangle((160, 151, 480, 213), radius=10, fill="#a26349")
    draw.polygon([(143, 151), (320, 112), (497, 151)], fill="#694d42")
    for x in range(182, 475, 35):
        draw.rectangle((x, 158, x+7, 210), fill="#e0b479")
    for i in range(8):
        x, y = 25+i*82, 228+int(4*math.sin(phase+i))
        draw.line((x, y, x+28, y), fill="#a4c8b9", width=2)

scenes = {
    "saturn": lambda d, p: planet(d, p, rings=True),
    "mars": lambda d, p: planet(d, p, red=True),
    "moon": moon,
    "nile": mountains,
    "trang-an": mountains,
    "nguyen-trai": manuscript,
    "hoi-an": bridge,
}
for name, scene in scenes.items():
    command = [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
               "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
               "-r", str(FPS), "-i", "-", "-an", "-c:v", "libvpx-vp9",
               "-crf", "36", "-b:v", "0", "-pix_fmt", "yuv420p", str(OUT / f"{name}.webm")]
    process = subprocess.Popen(command, stdin=subprocess.PIPE)
    for frame in range(FRAMES):
        image = Image.new("RGB", (W, H), "#172c3d" if name in ("saturn", "mars", "moon") else "#c3ded0")
        scene(ImageDraw.Draw(image), frame / FRAMES * 2 * math.pi)
        process.stdin.write(image.tobytes())
    process.stdin.close()
    if process.wait():
        raise RuntimeError(f"Could not encode {name}")
    print(name, flush=True)

# Draws the app icon: a passive route, taken points in gilt and the next one in verdigris. Own drawing, no game art.
from PIL import Image, ImageDraw
S = 1024
im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
d.rounded_rectangle((32, 32, S - 32, S - 32), 210, fill=(22, 23, 26, 255), outline=(58, 61, 68, 255), width=10)
GILT, VERD, DARK = (210, 170, 85, 255), (94, 196, 174, 255), (22, 23, 26, 255)
a, b, c = (292, 742), (430, 402), (730, 286)
d.line((a, b), fill=GILT, width=54)
for i in range(0, 10, 2):
    p = [(b[0] + (c[0] - b[0]) * t / 10, b[1] + (c[1] - b[1]) * t / 10) for t in (i + .9, i + 1.9)]
    d.line(p, fill=VERD, width=40)
def dot(p, r, fill, ring=None):
    d.ellipse((p[0] - r, p[1] - r, p[0] + r, p[1] + r), fill=fill, outline=ring, width=40 if ring else 0)
dot(a, 92, GILT); dot(b, 122, GILT); dot(c, 128, DARK, VERD); dot(c, 46, VERD)
im = im.resize((512, 512), Image.LANCZOS)
im.save('build/icon.png')
im.save('build/icon.ico', sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])

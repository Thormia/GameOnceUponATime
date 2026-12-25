# Dựng ảnh CG cho cutscene/sự kiện từ ảnh gốc trong taohinhgocnhanvat/
# Chạy: python tools/make_cg.py   (từ thư mục OnceUponATime)
# Kết quả: assets/cg/<loại>_<mã>.jpg  (1536x1024)
import math, random, os
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'taohinhgocnhanvat')
OUT = os.path.join(ROOT, 'assets', 'cg')
W, H = 1536, 1024

GIRLS = {  # mã: (file, tâm mặt theo tỉ lệ x,y trong ảnh gốc)
    'ha': ('Fang.png', (0.52, 0.30)),
    'ngan': ('Yu.png', (0.55, 0.25)),
    'tuyet': ('Rosie.png', (0.52, 0.33)),
    'suong': ('Thormia.png', (0.52, 0.30)),
    'thuy': ('Minami.png', (0.55, 0.28)),
    'cuc': ('Koocie.png', (0.45, 0.30)),
    'kieu': ('Ghoenix.png', (0.50, 0.30)),
}

# ---------- tiện ích ----------
def crop32(im, face, zoom):
    """Cắt khung 3:2 quanh mặt. zoom=1: rộng nhất có thể."""
    iw, ih = im.size
    cw = iw / zoom; ch = cw * 2 / 3
    if ch > ih: ch = ih; cw = ch * 1.5
    fx, fy = face[0] * iw, face[1] * ih
    x0 = min(max(fx - cw / 2, 0), iw - cw)
    y0 = min(max(fy - ch * 0.42, 0), ih - ch)
    return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)

def tint(im, color, amount, mode='multiply'):
    layer = Image.new('RGB', im.size, color)
    if mode == 'multiply': mixed = ImageChops.multiply(im, layer)
    elif mode == 'screen': mixed = ImageChops.screen(im, layer)
    else: mixed = ImageChops.overlay(im, layer)
    return Image.blend(im, mixed, amount)

def radial(size, cx, cy, r, inner=255, outer=0):
    w, h = size
    small = Image.new('L', (w // 8, h // 8))
    px = small.load()
    for y in range(small.size[1]):
        for x in range(small.size[0]):
            d = math.hypot(x * 8 - cx, y * 8 - cy) / r
            t = max(0.0, min(1.0, d))
            px[x, y] = int(inner + (outer - inner) * (t * t * (3 - 2 * t)))
    return small.resize(size, Image.BILINEAR)

def vignette(im, strength=0.55, color=(20, 10, 15)):
    mask = radial(im.size, W / 2, H / 2, W * 0.75, 0, int(255 * strength))
    return Image.composite(Image.new('RGB', im.size, color), im, mask)

def glow(im, cx, cy, r, color, amount):
    mask = radial(im.size, cx, cy, r, int(255 * amount), 0)
    return Image.composite(ImageChops.screen(im, Image.new('RGB', im.size, color)), im, mask)

def add_layer(im, layer, blur=0):
    # làm nhòe ở dạng màu nhân trước (premultiplied) để mép không bị xám
    if blur: layer = layer.convert('RGBa').filter(ImageFilter.GaussianBlur(blur)).convert('RGBA')
    base = im.convert('RGBA'); base.alpha_composite(layer)
    return base.convert('RGB')

def new_layer(): return Image.new('RGBA', (W, H), (0, 0, 0, 0))

def star4(d, x, y, s, col):
    d.polygon([(x, y - s), (x + s * .22, y - s * .22), (x + s, y), (x + s * .22, y + s * .22),
               (x, y + s), (x - s * .22, y + s * .22), (x - s, y), (x - s * .22, y - s * .22)], fill=col)

def heart(d, x, y, s, col):
    d.ellipse((x - s, y - s * .6, x, y + s * .4), fill=col)
    d.ellipse((x, y - s * .6, x + s, y + s * .4), fill=col)
    d.polygon([(x - s * .97, y), (x + s * .97, y), (x, y + s * 1.15)], fill=col)

def sparkles(im, n, col=(255, 246, 214), rng=None, area=None, size=(6, 22)):
    rng = rng or random
    L = new_layer(); d = ImageDraw.Draw(L)
    x0, y0, x1, y1 = area or (0, 0, W, H)
    for _ in range(n):
        x, y, s = rng.uniform(x0, x1), rng.uniform(y0, y1), rng.uniform(*size)
        a = int(rng.uniform(150, 255))
        star4(d, x, y, s, col + (a,))
        d.ellipse((x - s * .25, y - s * .25, x + s * .25, y + s * .25), fill=(255, 255, 255, a))
    G = L.convert('RGBa').filter(ImageFilter.GaussianBlur(6)).convert('RGBA')
    return add_layer(add_layer(im, G), L, 0.6)

def bokeh(im, n, cols, rng, rad=(14, 48), area=None, alpha=(40, 110)):
    L = new_layer(); d = ImageDraw.Draw(L)
    x0, y0, x1, y1 = area or (0, 0, W, H)
    for _ in range(n):
        x, y, r = rng.uniform(x0, x1), rng.uniform(y0, y1), rng.uniform(*rad)
        c = rng.choice(cols)
        d.ellipse((x - r, y - r, x + r, y + r), fill=c + (int(rng.uniform(*alpha)),))
    return add_layer(im, L, 3)

def hearts(im, n, rng, cols=((255, 140, 170), (255, 190, 205), (240, 90, 130))):
    L = new_layer(); d = ImageDraw.Draw(L)
    for _ in range(n):
        side = rng.random() < 0.5
        x = rng.uniform(40, W * 0.26) if side else rng.uniform(W * 0.74, W - 40)
        y, s = rng.uniform(120, H - 120), rng.uniform(12, 34)
        heart(d, x, y, s, rng.choice(cols) + (int(rng.uniform(130, 220)),))
    return add_layer(add_layer(im, L, 8), L, 1)

def confetti(im, n, rng):
    cols = [(255, 120, 150), (255, 210, 90), (120, 200, 255), (160, 230, 150), (200, 150, 255), (255, 255, 255)]
    L = new_layer(); d = ImageDraw.Draw(L)
    for _ in range(n):
        x, y = rng.uniform(0, W), rng.uniform(0, H)
        w, h, a = rng.uniform(8, 18), rng.uniform(4, 9), rng.uniform(0, math.pi)
        pts = [(x + math.cos(a + k) * w - math.sin(a + k) * 0, y + math.sin(a + k) * h) for k in (0, math.pi / 2, math.pi, 3 * math.pi / 2)]
        d.polygon(pts, fill=rng.choice(cols) + (235,))
    return add_layer(im, L, 0.5)

def rays(im, ox, oy, n, col, amount, rng):
    # tia sáng tỏa từ (ox, oy) về phía giữa ảnh (nếu nguồn ở trong ảnh thì tỏa lên trên)
    L = new_layer(); d = ImageDraw.Draw(L)
    inside = 0 <= oy <= H
    main = -math.pi / 2 if inside else math.atan2(H / 2 - oy, W / 2 - ox)
    spread = 2.4 if inside else 1.1
    for k in range(n):
        a = main + (k / (n - 1) - 0.5) * spread + rng.uniform(-0.04, 0.04)
        wdt, far = rng.uniform(0.02, 0.05), 2400
        d.polygon([(ox, oy), (ox + math.cos(a - wdt) * far, oy + math.sin(a - wdt) * far),
                   (ox + math.cos(a + wdt) * far, oy + math.sin(a + wdt) * far)],
                  fill=col + (int(255 * amount * rng.uniform(0.5, 1)),))
    return add_layer(im, L, 30)

def night(im, sky_stars, rng, blue=(70, 90, 160), amt=0.62):
    im = ImageEnhance.Brightness(im).enhance(0.78)
    im = tint(im, blue, amt)
    if sky_stars:
        im = sparkles(im, sky_stars, (230, 240, 255), rng, (0, 40, W, H * 0.4), (2, 7))
    return im

def candle(im, cx, cy, r, rng):
    im = glow(im, cx, cy, r, (255, 170, 70), 0.55)
    return bokeh(im, 26, [(255, 200, 110), (255, 160, 80)], rng, (10, 34), (cx - r, cy - r * .7, cx + r, cy + r * .7))

def paper(im, rng):
    """Viền giấy và hạt giấy nhẹ, hợp phong cách sách cổ tích."""
    noise = Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert('RGB')
    im = Image.blend(im, ImageChops.overlay(im, noise), 0.12)
    return im

# ---------- công thức cho từng loại ----------
def make_event(g, base, face, rng):
    # mỗi cô một không khí riêng cho sự kiện đặc biệt
    im = crop32(base, face, 1.0)
    fx, fy = W * 0.5, H * 0.42
    if g == 'ha':      # rừng đêm, trăng sáng
        im = night(im, 70, rng, (60, 85, 140), 0.66)
        im = glow(im, W * 0.85, H * 0.12, 520, (200, 220, 255), 0.55)
        im = bokeh(im, 18, [(255, 220, 130)], rng, (4, 10), (0, H * .4, W, H), (120, 220))  # đom đóm
    elif g == 'ngan':  # đồi hoa ngắm sao
        im = night(im, 260, rng, (80, 80, 170), 0.7)
        im = sparkles(im, 30, (255, 240, 200), rng, (0, 40, W, H * .55), (5, 14))
        im = glow(im, fx, fy, 520, (180, 170, 255), 0.35)
    elif g == 'tuyet':  # tiệc trà chiều yên bình
        im = tint(im, (255, 214, 160), 0.35, 'overlay')
        im = rays(im, W * 0.9, -80, 9, (255, 236, 190), 0.22, rng)
        im = bokeh(im, 30, [(255, 230, 190), (255, 200, 200)], rng, (16, 40))
    elif g == 'suong':  # phép băng tan thành ánh vàng
        im = tint(im, (150, 200, 255), 0.35)
        im = glow(im, fx, H * .75, 650, (255, 196, 90), 0.75)
        im = sparkles(im, 55, (255, 220, 150), rng, (W * .15, H * .35, W * .85, H), (6, 18))
    elif g == 'thuy':  # hồ dưới trăng, cá phát sáng
        im = night(im, 90, rng, (50, 110, 150), 0.68)
        im = glow(im, W * .5, H * .1, 620, (200, 235, 255), 0.4)
        im = bokeh(im, 60, [(140, 240, 255), (200, 255, 240)], rng, (5, 14), (0, H * .55, W, H), (130, 230))
    elif g == 'cuc':  # tiệm bánh nửa đêm, lò nướng rực
        im = night(im, 0, rng, (90, 70, 120), 0.5)
        im = glow(im, W * .85, H * .7, 700, (255, 150, 60), 0.7)
        im = bokeh(im, 50, [(255, 255, 255)], rng, (2, 6), alpha=(60, 140))  # bụi bột
    elif g == 'kieu':  # dạ tiệc lâu đài
        im = tint(im, (255, 200, 120), 0.3, 'overlay')
        im = bokeh(im, 45, [(255, 220, 140), (255, 190, 200)], rng, (14, 42), (0, 0, W, H * .5))
        im = sparkles(im, 35, (255, 230, 160), rng)
    return vignette(im, 0.5)

def make_confess(g, base, face, rng):
    im = crop32(base, face, 1.55)
    im = tint(im, (255, 180, 170), 0.28, 'overlay')
    im = glow(im, W * .5, H * .4, 560, (255, 200, 210), 0.45)
    im = hearts(im, 22, rng)
    im = bokeh(im, 30, [(255, 190, 210), (255, 230, 200)], rng, (12, 40))
    im = sparkles(im, 26, (255, 236, 236), rng)
    return vignette(im, 0.6, (60, 20, 40))

def make_keepsake(g, base, face, rng):
    im = crop32(base, face, 1.25)
    im = ImageEnhance.Brightness(im).enhance(0.85)
    im = tint(im, (120, 100, 150), 0.3)
    im = rays(im, W * .5, H * .78, 13, (255, 236, 180), 0.35, rng)
    im = glow(im, W * .5, H * .78, 480, (255, 226, 150), 0.8)
    im = sparkles(im, 55, (255, 236, 180), rng, (W * .2, H * .35, W * .8, H), (5, 20))
    return vignette(im, 0.65)

def make_birthday(g, base, face, rng):
    im = crop32(base, face, 1.1)
    im = ImageEnhance.Brightness(im).enhance(0.8)
    im = tint(im, (255, 190, 120), 0.3, 'overlay')
    im = candle(im, W * .5, H * .95, 520, rng)
    im = confetti(im, 160, rng)
    return vignette(im, 0.5)

ENDING_MOOD = {  # (màu phủ, chế độ, độ, vị trí nắng)
    'ha': ((255, 220, 170), 'overlay', 0.35, (0.1, 0.1)),    # nắng sớm bìa rừng
    'ngan': ((255, 160, 110), 'overlay', 0.45, (0.9, 0.2)),  # hoàng hôn cối xay gió
    'tuyet': ((255, 210, 180), 'overlay', 0.3, (0.8, 0.0)),  # giấc ngủ yên dưới gốc táo
    'suong': ((220, 255, 200), 'overlay', 0.3, (0.2, 0.0)),  # mùa xuân quanh căn chòi
    'thuy': ((110, 140, 210), 'multiply', 0.55, (0.5, 0.05)),  # thuyền giữa hồ trăng
    'cuc': ((255, 205, 150), 'overlay', 0.35, (0.85, 0.1)),  # tiệm bánh mới
    'kieu': ((110, 140, 230), 'multiply', 0.5, (0.5, 0.05)),  # vườn hồng xanh ban đêm
}
def make_ending(g, base, face, rng):
    im = crop32(base, face, 1.0)
    col, mode, amt, (sx, sy) = ENDING_MOOD[g]
    im = tint(im, col, amt, mode)
    if mode == 'multiply':
        im = sparkles(im, 140, (230, 240, 255), rng, (0, 40, W, H * .45), (2, 7))
        im = glow(im, W * sx, H * sy, 600, (215, 230, 255), 0.5)
        im = bokeh(im, 40, [(150, 200, 255), (210, 190, 255)], rng, (6, 18), (0, H * .5, W, H), (100, 200))
    else:
        im = rays(im, W * sx, -60, 11, (255, 240, 200), 0.25, rng)
        im = glow(im, W * sx, H * sy, 700, (255, 230, 180), 0.5)
        L = new_layer(); d = ImageDraw.Draw(L)  # cánh hoa bay
        for _ in range(70):
            x, y, s, a = rng.uniform(0, W), rng.uniform(0, H), rng.uniform(5, 11), rng.uniform(0, math.pi)
            d.ellipse((x - s, y - s * .55, x + s, y + s * .55), fill=(255, 190, 205, 210))
        im = add_layer(im, L.rotate(8, center=(W / 2, H / 2)), 0.8)
    im = sparkles(im, 30, (255, 246, 214), rng)
    # cảnh mộng: làm mềm mép ảnh
    soft = im.filter(ImageFilter.GaussianBlur(6))
    im = Image.composite(soft, im, radial(im.size, W / 2, H * .45, W * .7, 0, 200))
    return vignette(im, 0.45, (40, 25, 20))

KINDS = {'event': make_event, 'confess': make_confess, 'keepsake': make_keepsake, 'birthday': make_birthday, 'ending': make_ending}

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for g, (fn, face) in GIRLS.items():
        base = Image.open(os.path.join(SRC, fn)).convert('RGB')
        for k, f in KINDS.items():
            rng = random.Random(f'{g}-{k}')
            im = paper(f(g, base, face, rng), rng)
            p = os.path.join(OUT, f'{k}_{g}.jpg')
            im.save(p, quality=90, optimize=True)
            print('saved', os.path.relpath(p, ROOT))

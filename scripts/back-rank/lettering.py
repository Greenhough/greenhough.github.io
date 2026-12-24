"""
The lettering on /there-and-back-rank: an uncial hand, written here with a
broad nib rather than taken from a font. Each letter is a few pen strokes; the
nib does the thick and thin.

    python3 scripts/back-rank/lettering.py      writes the .woff2 and a proof

Units: 1000 to the em, letters 0 to 500 tall, ascenders to 720.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from skimage.measure import approximate_polygon, find_contours

OUT = 'public/assets/back-rank/rank-uncial.woff2'
NIB, ANGLE, EDGE = 86, np.deg2rad(24), 9

# Strokes are SVG-ish: M start, then C cubic runs or L lines. Absolute, y up.
G = {
    'a': ['M 92 470 C 170 500 215 440 250 340 C 290 215 330 95 372 40 C 390 16 420 18 446 40', 'M 268 300 C 190 300 70 240 66 130 C 64 50 130 14 190 40 C 260 72 300 140 316 190'],
    'b': ['M 60 712 C 110 700 112 690 110 640 L 96 170', 'M 96 200 C 96 60 150 4 236 4 C 350 4 420 90 418 230 C 416 370 340 452 250 442 C 180 436 130 390 100 330'],
    'c': ['M 402 408 C 360 470 310 494 250 490 C 120 482 50 380 50 250 C 50 100 130 4 250 4 C 320 4 372 34 414 88'],
    'd': ['M 96 700 C 190 706 270 640 340 540 C 410 440 440 340 436 240 C 430 90 350 2 236 4 C 120 6 50 90 50 214 C 50 350 130 436 240 432 C 310 430 372 392 404 340'],
    'e': ['M 396 420 C 352 474 306 494 250 490 C 120 482 50 380 50 250 C 50 100 130 4 250 4 C 322 4 374 34 414 88', 'M 66 254 L 350 270'],
    'f': ['M 150 486 C 156 340 146 100 140 -110 C 138 -170 120 -196 84 -204', 'M 66 486 L 330 486 C 366 486 380 470 392 444', 'M 140 262 L 330 266'],
    'g': ['M 398 412 C 356 472 310 494 250 490 C 120 482 50 380 50 250 C 50 110 122 14 226 10 C 300 8 352 60 382 130', 'M 262 236 L 396 246 C 404 90 396 -40 330 -120 C 290 -166 220 -188 150 -178'],
    'h': ['M 60 712 C 110 700 112 690 110 640 L 100 10', 'M 106 300 C 150 400 220 462 296 456 C 390 448 414 370 408 260 C 404 160 380 70 316 -10'],
    'i': ['M 62 470 C 100 480 112 470 112 430 L 108 70 C 108 30 124 14 158 22'],
    'j': ['M 62 470 C 100 480 112 470 112 430 L 106 -60 C 102 -150 66 -186 10 -190'],
    'k': ['M 60 712 C 110 700 112 690 110 640 L 100 10', 'M 380 452 C 330 482 290 440 250 380 C 210 320 160 280 110 262', 'M 190 306 C 250 250 290 110 350 44 C 376 16 410 14 440 40'],
    'l': ['M 60 712 C 110 700 112 690 110 640 L 102 110 C 100 40 130 4 186 8 C 220 10 244 22 266 44'],
    'm': ['M 330 486 L 330 10', 'M 330 400 C 290 460 240 494 190 486 C 90 470 52 370 54 230 C 56 130 90 50 150 6', 'M 330 400 C 370 460 420 494 480 486 C 570 470 612 370 608 230 C 604 130 570 50 510 6'],
    'n': ['M 56 470 C 96 480 108 470 108 430 L 100 10', 'M 106 330 C 150 420 214 482 290 478 C 384 470 402 390 400 290 L 394 80 C 394 34 410 14 448 24'],
    'o': ['M 246 490 C 120 484 50 376 50 246 C 50 100 130 4 246 4 C 366 4 446 106 444 252 C 442 390 370 494 246 490 L 236 489'],
    'p': ['M 56 470 C 96 480 108 470 108 430 L 98 -200', 'M 104 360 C 150 440 210 488 280 480 C 380 470 424 370 420 254 C 414 100 340 6 236 8 C 180 10 130 34 100 76'],
    'q': ['M 372 440 C 330 480 290 492 244 490 C 120 484 50 376 50 246 C 50 100 120 4 226 4 C 300 4 350 50 380 110', 'M 392 486 L 384 -200'],
    'r': ['M 56 470 C 96 480 108 470 108 430 L 98 10', 'M 106 330 C 140 420 196 486 262 484 C 310 482 330 440 306 388 C 284 340 230 300 180 280 C 250 230 290 110 336 48 C 356 20 390 16 420 40'],
    's': ['M 354 424 C 320 480 270 494 216 488 C 126 480 74 420 90 354 C 106 290 180 270 240 238 C 320 196 354 150 336 90 C 314 20 226 -6 150 8 C 102 18 70 44 52 84'],
    't': ['M 40 452 C 70 494 110 488 160 486 L 380 484', 'M 226 484 C 150 400 96 290 100 180 C 104 60 170 0 254 4 C 320 8 364 40 396 90'],
    'u': ['M 52 470 C 92 480 104 470 104 430 L 100 190 C 100 60 150 4 226 6 C 310 10 370 80 392 170', 'M 392 486 L 392 80 C 392 34 410 14 446 24'],
    'v': ['M 46 466 C 90 486 116 460 128 420 L 232 20', 'M 236 24 C 320 130 390 270 384 392 C 382 440 356 480 310 474'],
    'w': ['M 46 466 C 90 486 108 460 112 420 C 116 300 100 180 120 90 C 136 20 190 -4 244 20 C 300 48 330 120 334 200 L 336 440', 'M 334 200 C 336 100 360 8 430 6 C 530 6 584 160 580 320 C 578 410 552 474 500 474'],
    'x': ['M 50 462 C 100 496 140 470 170 410 L 330 86 C 354 36 390 8 440 34', 'M 420 478 C 350 470 300 370 236 250 C 180 140 120 20 40 10'],
    'y': ['M 50 466 C 92 486 112 460 120 420 C 136 320 170 230 226 190', 'M 416 484 C 380 330 310 150 220 -20 C 170 -112 120 -176 56 -190'],
    'z': ['M 60 430 C 80 484 110 486 150 484 L 380 484 L 60 14 L 350 14 C 390 14 404 30 416 66'],
    '0': ['M 236 600 C 110 594 50 470 50 300 C 50 120 120 4 232 4 C 350 4 420 130 418 306 C 416 470 350 602 236 600 L 226 599'],
    '1': ['M 60 500 C 110 530 140 560 160 600 L 152 10'],
    '2': ['M 66 480 C 90 570 160 608 236 600 C 330 590 372 510 340 420 C 300 310 160 160 60 14 L 340 14 C 380 14 396 30 406 64'],
    '3': ['M 70 520 C 100 580 160 606 220 600 C 300 590 340 530 320 460 C 300 390 230 350 160 336 C 270 340 360 290 360 180 C 358 70 270 0 170 6 C 110 10 70 36 48 80'],
    '4': ['M 290 604 L 50 190 L 420 190', 'M 300 330 L 292 4'],
    '5': ['M 380 598 L 130 594 L 104 340 C 160 380 230 384 280 356 C 350 316 372 230 344 150 C 310 50 210 -6 120 10 C 86 18 62 38 46 66'],
    '6': ['M 370 596 C 220 560 60 420 52 220 C 48 90 120 4 224 4 C 326 6 390 80 386 180 C 382 280 310 350 220 344 C 150 338 90 290 66 226'],
    '7': ['M 48 548 C 66 600 100 602 140 598 L 390 598 C 300 420 210 220 170 4'],
    '8': ['M 236 604 C 140 600 80 540 92 460 C 108 360 250 350 330 270 C 400 190 370 20 230 4 C 100 -4 30 90 70 190 C 110 280 280 330 330 430 C 370 520 320 606 230 604'],
    '9': ['M 392 390 C 370 320 300 270 220 268 C 120 268 54 340 56 430 C 60 540 130 604 220 600 C 330 594 392 500 386 380 C 376 200 250 40 90 4'],
    '.': ['M 84 40 L 92 34'], ',': ['M 92 40 C 110 10 90 -60 40 -100'], "'": ['M 96 700 C 110 660 90 610 60 580'],
    '-': ['M 60 230 L 250 240'], '!': ['M 96 700 L 84 200', 'M 82 40 L 90 34'], '?': ['M 60 590 C 90 690 170 712 240 700 C 330 684 350 590 290 510 C 240 440 180 390 184 210', 'M 180 40 L 188 34'],
    ':': ['M 84 40 L 92 34', 'M 88 380 L 96 374'], '+': ['M 50 250 L 390 262', 'M 222 430 L 218 80'],
}
MARKS = {'é': ('e', ['M 210 590 L 310 700']), 'ó': ('o', ['M 210 590 L 310 700']), 'ö': ('o', ['M 160 630 L 168 624', 'M 330 630 L 338 624']),
         'û': ('u', ['M 150 590 L 236 690 L 330 600']), 'â': ('a', ['M 150 590 L 236 690 L 330 600']), 'ú': ('u', ['M 210 590 L 310 700']),
         'á': ('a', ['M 210 590 L 310 700']), 'í': ('i', ['M 90 590 L 180 700']), 'ü': ('u', ['M 150 630 L 158 624', 'M 320 630 L 328 624'])}


def points(stroke):
    t = stroke.split()
    out, i, cur, op = [], 0, None, None
    while i < len(t):
        if t[i].isalpha():
            op = t[i]
            i += 1
        n = {'M': 1, 'L': 1, 'C': 3}[op]
        p = [np.array([float(t[i + 2 * k]), float(t[i + 2 * k + 1])]) for k in range(n)]
        i += 2 * n
        if op == 'M':
            out.append(p[0])
        elif op == 'L':
            out += [cur + (p[0] - cur) * s for s in np.linspace(0, 1, 12)[1:]]
        else:
            s = np.linspace(0, 1, 28)[1:, None]
            out += list((1 - s) ** 3 * cur + 3 * (1 - s) ** 2 * s * p[0] + 3 * (1 - s) * s * s * p[1] + s ** 3 * p[2])
        cur = p[-1]
    return np.array(out)


K, PADX, BASE, H = 2, 160, 320, 1300
nib = np.array([np.cos(ANGLE), np.sin(ANGLE)]) * NIB / 2
across = np.array([-np.sin(ANGLE), np.cos(ANGLE)]) * EDGE
CORNERS = np.array([nib + across, nib - across, -nib - across, -nib + across])


def hull(p):
    p = sorted(map(tuple, p))
    def half(q):
        h = []
        for c in q:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (c[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (c[0] - h[-2][0]) <= 0:
                h.pop()
            h.append(c)
        return h[:-1]
    return half(p) + half(p[::-1])


def glyph(strokes, scale=1.0):
    pts = [points(s) * scale for s in strokes]
    W = int(max(p[:, 0].max() for p in pts)) + 2 * PADX
    im = Image.new('L', (W * K, H * K), 0)
    dr = ImageDraw.Draw(im)
    for p in pts:
        for a, b in zip(p, p[1:]):
            q = np.vstack([a + CORNERS * scale, b + CORNERS * scale])
            dr.polygon([((x + PADX) * K, (y + BASE) * K) for x, y in hull(q)], fill=255)
    im = im.filter(ImageFilter.GaussianBlur(5))
    g = np.asarray(im, float) / 255
    pen = TTGlyphPen(None)
    lo, hi = 1e9, -1e9
    for c in find_contours(g, .5):
        c = approximate_polygon(c, 1.1)[:-1]
        if len(c) < 3:
            continue
        xy = [(round(x / K - PADX), round(y / K - BASE)) for y, x in c]
        lo, hi = min(lo, min(x for x, _ in xy)), max(hi, max(x for x, _ in xy))
        pen.moveTo(xy[0])
        for q in xy[1:]:
            pen.lineTo(q)
        pen.closePath()
    return pen, lo, hi


def main():
    glyphs, metrics, cmap = {}, {}, {}
    empty = TTGlyphPen(None).glyph()
    glyphs['.notdef'], metrics['.notdef'] = empty, (400, 0)
    glyphs['space'], metrics['space'] = empty, (250, 0)
    cmap[32] = cmap[160] = 'space'

    def add(ch, strokes, scale=1.0):
        name = f'u{ord(ch):04X}'
        pen, lo, hi = glyph(strokes, scale)
        left = 26
        from fontTools.pens.transformPen import TransformPen
        moved = TTGlyphPen(None)
        pen.glyph().draw(TransformPen(moved, (1, 0, 0, 1, left - lo, 0)), None)
        glyphs[name], metrics[name] = moved.glyph(), (hi - lo + 2 * left, left)
        cmap[ord(ch)] = name
    for ch, st in G.items():
        add(ch, st)
        if ch.isalpha():
            add(ch.upper(), st, 1.22)
    for ch, (b, m) in MARKS.items():
        add(ch, G[b] + m)
        add(ch.upper(), G[b] + m, 1.22)
    cmap[0x2019] = cmap[ord("'")]
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({n: (metrics[n][0], metrics[n][1]) for n in glyphs})
    fb.setupHorizontalHeader(ascent=900, descent=-280)
    fb.setupNameTable({'familyName': 'Rank Uncial', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-280, usWinAscent=950, usWinDescent=320)
    fb.setupPost()
    fb.font.save('build/chessmen/rank-uncial.ttf')
    fb.font.flavor = 'woff2'
    fb.font.save(OUT)
    im = Image.new('RGB', (1500, 760), '#0d1216')
    dr = ImageDraw.Draw(im)
    f = lambda s: ImageFont.truetype('build/chessmen/rank-uncial.ttf', s)
    dr.text((40, 30), 'There and Back Rank', font=f(130), fill='#e9dfc7')
    dr.text((40, 220), 'Lobelia Sackville-Baggins', font=f(80), fill='#e9dfc7')
    dr.text((40, 340), 'Éowyn, Lothlórien, Barad-dûr, the Witch-king', font=f(56), fill='#e9dfc7')
    dr.text((40, 440), 'abcdefghijklmnopqrstuvwxyz 0123456789', font=f(56), fill='#e9dfc7')
    dr.text((40, 540), 'Merry, Pippin, Uglúk, Gothmog? Checkmate! Mount Doom', font=f(44), fill='#e9dfc7')
    dr.text((40, 640), 'Who carries the Ring? The Ring is in the fire.', font=f(30), fill='#e9dfc7')
    im.save('build/chessmen/proof.png')


main()

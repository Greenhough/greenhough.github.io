"""Quick stills of a sculpt straight from its distance field: python look.py name [name ...]"""
import os
import sys
os.environ["OMP_NUM_THREADS"] = os.environ["OPENBLAS_NUM_THREADS"] = os.environ["MKL_NUM_THREADS"] = "1"
import multiprocessing
multiprocessing.set_start_method("fork", force=True)
import numpy as np
from PIL import Image
from chessmen import PIECES

W, H = 230, 399
SPAN = 0.92  # units across


def shade(fn, turn, tilt=14):
    t, u = np.deg2rad(turn), np.deg2rad(tilt)
    fwd = -np.array([np.sin(t) * np.cos(u), np.sin(u), np.cos(t) * np.cos(u)])
    right = np.array([np.cos(t), 0, -np.sin(t)])
    up = np.cross(right, fwd)
    up = -up if up[1] < 0 else up
    xs = (np.arange(W) + .5) / W * SPAN - SPAN / 2
    ys = (H / W) * SPAN - (np.arange(H) + .5) / W * SPAN + 0.02
    X, Y = np.meshgrid(xs, ys)
    o = X[..., None] * right + (Y[..., None] - .72) * up + np.array([0, .72, 0]) - fwd * 1.6
    o = o.reshape(-1, 3).astype(np.float32)
    f = fwd.astype(np.float32)
    dist = np.zeros(len(o), np.float32)
    live = np.arange(len(o))
    hit = np.zeros(len(o), bool)
    for _ in range(110):
        d = fn(o[live] + dist[live, None] * f)[0]
        dist[live] += d * .8
        done = d < 8e-4
        hit[live[done]] = True
        live = live[~done & (dist[live] < 3.4)]
        if not len(live):
            break
    img = np.full((W * H, 3), .13)
    i = np.where(hit)[0]
    p = o[i] + dist[i, None] * f
    e = 2e-3
    g = np.stack([fn(p + np.eye(3, dtype=np.float32)[k] * e)[0] - fn(p - np.eye(3, dtype=np.float32)[k] * e)[0] for k in range(3)], -1)
    g /= np.linalg.norm(g, axis=-1, keepdims=True) + 1e-9
    ao = np.ones(len(i))
    for h, w in ((.012, .9), (.03, .8), (.07, .7), (.14, .5)):
        ao *= 1 - w * np.clip((h - fn(p + g.astype(np.float32) * h)[0]) / h, 0, 1) * .55
    key = -fwd * .5 + right * -.75 + up * .75
    key /= np.linalg.norm(key)
    l = np.clip(g @ key, 0, 1) * .8 + .22 + .18 * np.clip(g @ right, 0, 1)
    glow = fn(p)[1]
    img[i] = (l * ao)[:, None] * np.array([.95, .9, .82])
    img[i] += np.array([1, .7, .3]) * (glow[:, None] if np.ndim(glow) else 0)
    return (np.clip(img, 0, 1).reshape(H, W, 3) ** (1 / 1.6) * 255).astype(np.uint8)


def row(n):
    return np.hstack([shade(PIECES[n], t) for t in (25, 90, 205)])


from multiprocessing import Pool
names = sys.argv[1:] or list(PIECES)
with Pool(6) as pool:
    rows = pool.map(row, names, 1)
cols = 2 if len(rows) > 1 else 1
while len(rows) % cols:
    rows.append(np.zeros_like(rows[0]))
Image.fromarray(np.vstack([np.hstack(rows[i:i + cols]) for i in range(0, len(rows), cols)])).save('build/chessmen/look.png')

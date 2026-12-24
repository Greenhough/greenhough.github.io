"""
A small kit for sculpting with signed distance fields.

A shape is a function of points: give it an (N, 3) array, get back how far each
point is from the surface, negative inside. Clay is `smin`, a union that melts
two shapes together; a chisel is `smax(a, -b)`. y is up and a figure faces +z.
"""
import numpy as np
from scipy.interpolate import PchipInterpolator

F = np.float32


def V(*a):
    return np.array(a, dtype=F)


def length(v):
    return np.sqrt((v * v).sum(-1))


def smin(a, b, k=0.03):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def smax(a, b, k=0.02):
    return -smin(-a, -b, k)


def union(*d, k=None):
    out = d[0]
    for e in d[1:]:
        out = np.minimum(out, e) if k is None else smin(out, e, k)
    return out


def cut(a, b, k=0.01):
    return smax(a, -b, k)


def step(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------- placing

def at(p, x, y, z):
    return p - V(x, y, z)


def rot(p, axis, deg):
    """Turn the SHAPE by deg about an axis through the origin."""
    a = np.deg2rad(-deg)
    c, s = np.cos(a), np.sin(a)
    q = p.copy()
    i, j = {'x': (1, 2), 'y': (2, 0), 'z': (0, 1)}[axis]
    q[..., i] = c * p[..., i] - s * p[..., j]
    q[..., j] = s * p[..., i] + c * p[..., j]
    return q


def mirror(p):
    q = p.copy()
    q[..., 0] = np.abs(q[..., 0])
    return q


# ---------------------------------------------------------------- shapes

def sphere(p, c, r):
    return length(p - V(*c)) - r


def ell(p, c, r):
    q = p - V(*c)
    r = V(*r)
    k0 = length(q / r)
    k1 = length(q / (r * r))
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def cone(p, a, b, r1, r2):
    """A capsule with a different radius at each end."""
    a, b = V(*a), V(*b)
    ba = b - a
    pa = p - a
    h = np.clip((pa @ ba) / float(ba @ ba), 0, 1)
    return length(pa - h[..., None] * ba) - (r1 + (r2 - r1) * h)


def chain(p, pts, k=None):
    """Joined cones through [(x, y, z, r), ...]."""
    d = None
    for a, b in zip(pts, pts[1:]):
        e = cone(p, a[:3], b[:3], a[3], b[3])
        d = e if d is None else (np.minimum(d, e) if k is None else smin(d, e, k))
    return d


def curve(pts, n=16):
    """A smooth run of [(x, y, z, r), ...] through the given ones."""
    pts = np.array(pts, float)
    t = np.linspace(0, 1, len(pts))
    f = PchipInterpolator(t, pts, axis=0)
    return [tuple(v) for v in f(np.linspace(0, 1, n))]


def box(p, c, h, r=0.0):
    q = np.abs(p - V(*c)) - V(*h) + r
    return length(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - r


def disc(p, y0, y1, r, e=0.01, sides=0, turn=0.0):
    """A plate with rounded edges. With `sides`, a polygon rather than a circle."""
    if sides:
        a = np.arctan2(p[..., 0], p[..., 2]) + turn
        w = 2 * np.pi / sides
        a = (a + w / 2) % w - w / 2
        rad = np.hypot(p[..., 0], p[..., 2]) * np.cos(a)
    else:
        rad = np.hypot(p[..., 0], p[..., 2])
    dx = rad - r + e
    dy = np.abs(p[..., 1] - (y0 + y1) / 2) - (y1 - y0) / 2 + e
    return np.hypot(np.maximum(dx, 0), np.maximum(dy, 0)) + np.minimum(np.maximum(dx, dy), 0) - e


def torus(p, c, R, r, axis='y'):
    q = p - V(*c)
    i = 'xyz'.index(axis)
    o = [k for k in range(3) if k != i]
    return np.hypot(np.hypot(q[..., o[0]], q[..., o[1]]) - R, q[..., i]) - r


def table(ys, vs, n=400):
    t = np.linspace(ys[0], ys[-1], n)
    v = PchipInterpolator(ys, vs)(t)
    return lambda y: np.interp(y, t, v).astype(F)


def cloth(p, keys, folds=None, n=9, twist=0.0, seed=0.0, sharp=0.75, lip=0.62, only=None):
    """
    Hanging cloth: an oval section that changes as it goes up, with folds in it.
    keys:  [(y, half width, half depth, z offset), ...] from the hem up.
    folds: [(y, depth), ...]. Ridges are round and the valleys between them sharp.
    """
    ys = [k[0] for k in keys]
    rx, rz, oz = (table(ys, [k[i] for k in keys]) for i in (1, 2, 3))
    y = p[..., 1]
    x, z = p[..., 0], p[..., 2] - oz(y)
    a, b = rx(y), rz(y)
    th = np.arctan2(x / a, z / b)
    k = np.hypot(x / a, z / b)
    R = np.minimum(a, b) + (np.maximum(a, b) - np.minimum(a, b)) * 0.5
    d = (k - 1) * R
    if folds:
        amp = table([f[0] for f in folds], [f[1] for f in folds])(y)
        ph = n * (th + twist * (y - ys[0]) + 0.16 * np.sin(2 * th + seed) + 0.1 * np.sin(5 * th + 2.3 * seed)) / 2
        f1 = np.abs(np.sin(ph + seed)) ** sharp
        f2 = np.abs(np.sin(1.9 * ph + 1.7 * seed + 4 * (y - ys[0]))) ** sharp
        w = 1 if only is None else only(th)
        d = d + amp * w * (0.95 - 0.95 * (0.72 * f1 + 0.28 * f2))
    d = d * lip
    return np.maximum(d, np.maximum(ys[0] - y, y - ys[-1]))


def noise(p, f, seed=0):
    """Cheap smooth lumpiness, roughly -1 to 1."""
    x, y, z = p[..., 0] * f, p[..., 1] * f, p[..., 2] * f
    s = seed * 1.7
    return (np.sin(x * 1.1 + 1.3 * np.sin(y * 0.9 + s) + s) * np.sin(y * 1.2 + 1.1 * np.sin(z * 1.1 + s))
            * np.sin(z + 1.2 * np.sin(x * 0.8 + 2 * s)) * 1.4)

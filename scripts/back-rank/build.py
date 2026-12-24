"""
Turns the sculpts in chessmen.py into public/assets/back-rank/men.bin.

    python3 scripts/back-rank/build.py            all of them, about two minutes
    python3 scripts/back-rank/build.py P q        only these, keeping the rest

Needs numpy, scipy, scikit-image, and Blender for the decimation. Look at a
sculpt before building it with look.py. The shading a mesh this light cannot
carry (how deep in a fold a point is, whether it is a worn edge) is measured
from the distance field and stored on the points.

men.bin: uint32 header length, a JSON header, then for each piece in turn:
points (uint16 x3, over the box in the header), normals (int8 x3), shade
(uint8 x3: open to the sky, edge, glow), triangles (uint16 x3).
"""
import json
import os
import subprocess
import sys

for k in ('OMP_NUM_THREADS', 'OPENBLAS_NUM_THREADS', 'MKL_NUM_THREADS'):
    os.environ[k] = '1'
import multiprocessing
import numpy as np
from skimage.measure import marching_cubes
from chessmen import PIECES

WORK = 'build/chessmen'
OUT = 'public/assets/back-rank/men.bin'
BLENDER = os.environ.get('BLENDER', '/Applications/Blender.app/Contents/MacOS/Blender')
FINE = .0062
TRIS = {'P': 7000, 'p': 7000, 'N': 11000, 'n': 12000, 'B': 11000, 'b': 11000, 'R': 15000,
        'r': 7000, 'e': 13000, 'Q': 11000, 'q': 13000, 'K': 13000, 'k': 14000}


def field(fn, p):
    out = np.empty(len(p), np.float32)
    for i in range(0, len(p), 200000):
        out[i:i + 200000] = fn(p[i:i + 200000])[0]
    return out


def carve(name):
    """The surface at full detail. Only cells near it are ever worked out finely."""
    fn = PIECES[name]
    lo, hi = np.array([-.46, -.012, -.46]), np.array([.46, 1.78, .46])
    k = 6
    n = np.ceil((hi - lo) / FINE / k).astype(int)
    c = [lo[i] + (np.arange(n[i]) + .5) * FINE * k for i in range(3)]
    mids = np.stack(np.meshgrid(*c, indexing='ij'), -1).reshape(-1, 3).astype(np.float32)
    d = field(fn, mids)
    near = np.abs(d) < FINE * k * 1.9
    vol = np.repeat(np.repeat(np.repeat(d.reshape(n), k, 0), k, 1), k, 2)
    off = (np.stack(np.meshgrid(*[np.arange(k)] * 3, indexing='ij'), -1).reshape(-1, 3) - (k - 1) / 2) * FINE
    idx = np.stack(np.unravel_index(np.where(near)[0], n), -1)
    pts = (mids[near][:, None] + off[None]).reshape(-1, 3).astype(np.float32)
    val = field(fn, pts).reshape(-1, k, k, k)
    blocks = vol.reshape(n[0], k, n[1], k, n[2], k).transpose(0, 2, 4, 1, 3, 5).copy()
    blocks[idx[:, 0], idx[:, 1], idx[:, 2]] = val
    vol = blocks.transpose(0, 3, 1, 4, 2, 5).reshape(n * k)
    v, f, *_ = marching_cubes(vol, 0, spacing=(FINE,) * 3)
    v = v + lo + FINE / 2
    with open(f'{WORK}/{ord(name)}.ply', 'wb') as o:
        o.write((f'ply\nformat binary_little_endian 1.0\nelement vertex {len(v)}\nproperty float x\nproperty float y\nproperty float z\n'
                 f'element face {len(f)}\nproperty list uchar int vertex_indices\nend_header\n').encode())
        o.write(v.astype('<f4').tobytes())
        rec = np.empty(len(f), dtype=[('n', 'u1'), ('i', '<i4', 3)])
        rec['n'], rec['i'] = 3, f[:, ::-1]
        o.write(rec.tobytes())
    return name, len(f)


THIN = r'''
import bpy, bmesh, sys, numpy as np, json
jobs = json.loads(sys.argv[sys.argv.index('--') + 1])
for path, tris in jobs:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.ply_import(filepath=path + '.ply')
    o = bpy.context.selected_objects[0]
    bpy.context.view_layer.objects.active = o
    bm = bmesh.new(); bm.from_mesh(o.data)
    # Drop crumbs the clay left floating.
    seen, crumbs = set(), []
    for v in bm.verts:
        if v in seen: continue
        stack, part = [v], []
        seen.add(v)
        while stack:
            a = stack.pop(); part.append(a)
            for e in a.link_edges:
                b = e.other_vert(a)
                if b not in seen: seen.add(b); stack.append(b)
        if len(part) < 260: crumbs += part
    bmesh.ops.delete(bm, geom=crumbs, context='VERTS')
    # The underside sits on the board and is never seen.
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.calc_center_median().y < .002], context='FACES')
    bm.to_mesh(o.data); bm.free()
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / len(o.data.polygons); m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier='d')
    me = o.data; me.calc_loop_triangles()
    v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v)
    f = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', f)
    np.savez(path + '.npz', v=v.reshape(-1, 3), f=f.reshape(-1, 3))
'''


def finish(name):
    fn = PIECES[name]
    z = np.load(f'{WORK}/{ord(name)}.npz')
    v, f = z['v'].astype(np.float32), z['f']
    eye = np.eye(3, dtype=np.float32)
    grad = lambda p, e: np.stack([field(fn, p + eye[i] * e) - field(fn, p - eye[i] * e) for i in range(3)], -1)
    unit = lambda g: g / (np.linalg.norm(g, axis=-1, keepdims=True) + 1e-9)
    n = unit(grad(v, .004))
    v = v - n * np.clip(field(fn, v), -.004, .004)[:, None]
    # Normals from the triangles too: where a thin edge folds over, they are the honest ones.
    fv = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    vn = np.zeros_like(v)
    for i in range(3):
        np.add.at(vn, f[:, i], fv)
    vn = unit(vn)
    if (vn * n).sum(-1).mean() < 0:
        f, vn = f[:, ::-1], -vn
    n = unit(n * np.clip((n * vn).sum(-1, keepdims=True), 0, 1) + vn * .35).astype(np.float32)
    # How much sky each point sees: a few feelers across the hemisphere.
    rng = np.random.default_rng(1)
    a = unit(np.cross(n, rng.normal(size=n.shape).astype(np.float32)))
    b = np.cross(n, a)
    open_ = np.zeros(len(v))
    dirs = [(0, 0, 1)] + [(np.cos(t) * .8, np.sin(t) * .8, .6) for t in np.arange(6) * np.pi / 3]
    for x, y, w in dirs:
        r = (a * x + b * y + n * w).astype(np.float32)
        s = 1.0
        for h in (.014, .035, .08, .16):
            s = np.minimum(s, np.clip(field(fn, v + r * h + n * .003) / (h * max(w, .45)) * .9 + .1, 0, 1) * (1 if h < .1 else .6) + (0 if h < .1 else .4))
        open_ += s
    open_ = open_ / len(dirs)
    # Edges, where a hand would have worn it.
    lap = sum(field(fn, v + eye[i] * s * .009) for i in range(3) for s in (-1, 1)) / 6
    edge = np.clip(lap / .0032, 0, 1)
    glow = np.broadcast_to(np.asarray(fn(v)[1], np.float32), (len(v),))
    lo, hi = v.min(0), v.max(0)
    data = b''.join([
        np.round((v - lo) / (hi - lo) * 65535).astype('<u2').tobytes(),
        np.round(n * 127).astype('i1').tobytes(),
        np.round(np.clip(np.stack([open_, edge, glow], -1), 0, 1) * 255).astype('u1').tobytes(),
    ])
    data += b'\0' * (len(data) % 2) + f.astype('<u2').tobytes()
    data += b'\0' * (-len(data) % 4)
    return name, dict(points=len(v), tris=len(f), lo=[round(float(x), 5) for x in lo], hi=[round(float(x), 5) for x in hi], size=len(data)), data


if __name__ == '__main__':
    multiprocessing.set_start_method('fork', force=True)
    os.makedirs(WORK, exist_ok=True)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    names = sys.argv[1:] or list(PIECES)
    old = {}
    if os.path.exists(OUT):
        raw = open(OUT, 'rb').read()
        size = int.from_bytes(raw[:4], 'little')
        at = 4 + size
        for k, h in json.loads(raw[4:at]).items():
            old[k] = (h, raw[at:at + h['size']])
            at += h['size']
    with multiprocessing.Pool(6) as pool:
        for n, t in pool.imap_unordered(carve, names):
            print('carved', n, t, flush=True)
        jobs = [[f'{WORK}/{ord(n)}', TRIS[n]] for n in names]
        shares = [jobs[i::3] for i in range(3) if jobs[i::3]]
        runs = [subprocess.Popen([BLENDER, '-b', '--factory-startup', '--python-expr', THIN, '--', json.dumps(s)], stdout=subprocess.DEVNULL) for s in shares]
        assert not any(r.wait() for r in runs), 'Blender failed'
        for n, h, data in pool.imap_unordered(finish, names):
            old[n] = (h, data)
            print('finished', n, h['points'], h['tris'], flush=True)
    order = [k for k in PIECES if k in old]
    head = json.dumps({k: old[k][0] for k in order}).encode()
    head += b' ' * (-len(head) % 4)
    with open(OUT, 'wb') as o:
        o.write(len(head).to_bytes(4, 'little') + head + b''.join(old[k][1] for k in order))
    print(OUT, os.path.getsize(OUT) // 1024, 'KB')

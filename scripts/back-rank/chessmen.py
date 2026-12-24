"""
The chessmen of /there-and-back-rank, sculpted in code. Each is a distance field
(see sdf.py): a function of points giving (distance, glow). build.py turns them
into meshes. One square of the board is 1 unit, y is up, a figure faces +z.
"""
import numpy as np
from sdf import *


def plinth(p, r, dark=False):
    """Every man stands on one: turned and smooth for the West, hewn for Mordor."""
    if dark:
        a = disc(p, 0, .055, r, .008, sides=8, turn=.39)
        b = disc(p, .045, .095, r * .9, .008, sides=8, turn=.39)
        d = np.minimum(a, b)
        return d + .004 * noise(p, 38) + .003 * noise(p, 90, 2)
    a = disc(p, 0, .05, r, .018)
    b = disc(p, .035, .085, r * .9, .014)
    groove = torus(p, (0, .05, 0), r * .965, .008)
    return cut(np.minimum(a, b), groove, .006)


def face(p, c, s, nose=1.0):
    """A small carved face: skull, brow, nose, cheeks, chin."""
    q = p - V(*c)
    m = mirror(q)
    d = ell(q, (0, 0, 0), (.8 * s, 1.08 * s, .9 * s))
    d = smin(d, ell(q, (0, -.62 * s, .34 * s), (.42 * s, .42 * s, .44 * s)), .3 * s)
    d = smin(d, ell(m, (.36 * s, -.18 * s, .5 * s), (.3 * s, .26 * s, .3 * s)), .18 * s)
    d = cut(d, ell(m, (.34 * s, .1 * s, .9 * s), (.2 * s, .13 * s, .2 * s)), .12 * s)
    d = smin(d, cone(q, (0, .2 * s, .78 * s), (0, -.2 * s, .78 * s + .3 * s * nose), .08 * s, .13 * s), .08 * s)
    d = smin(d, cone(m, (0, .28 * s, .84 * s), (.5 * s, .3 * s, .62 * s), .07 * s, .06 * s), .08 * s)
    d = cut(d, ell(q, (0, -.5 * s, .86 * s), (.26 * s, .035 * s, .2 * s)), .05 * s)
    return d


# ================================================================ the West

def hobbit(p):
    """Pawn. A hobbit on the road: cloak, hood, pack, bedroll, frying pan, bare feet."""
    d = plinth(p, .27)
    q = at(p, 0, .08, 0)
    m = mirror(q)
    body = cloth(q, [(.03, .185, .165, 0), (.14, .165, .145, 0), (.28, .13, .115, 0), (.37, .105, .09, .0), (.43, .05, .05, 0)],
                 [(.03, .03), (.2, .02), (.34, .006), (.43, 0)], n=11, seed=1.2)
    front = cone(q, (0, .02, .21), (0, .3, .13), .012, .005)
    body = cut(body, front, .02)
    shoulders = ell(q, (0, .345, 0), (.125, .055, .09))
    body = smin(body, shoulders, .04)
    # Feet: large, bare, and the point of him.
    foot = smin(ell(m, (.075, .025, .165), (.042, .03, .075)), ell(m, (.075, .03, .1), (.036, .036, .05)), .03)
    for i in range(4):
        foot = smin(foot, sphere(m, (.047 + i * .019, .014, .232 - i * .007), .013 - i * .0015), .006)
    d = np.minimum(d, foot)
    # Head, curls and hood.
    h = at(q, 0, .475, .012)
    head = face(h, (0, 0, .01), .082, 1.0)
    curls = None
    rng = np.random.default_rng(4)
    for i in range(17):
        a = -1.5 + 3.0 * i / 16
        c = (np.sin(a) * .073, .04 + .042 * np.cos(a) + rng.uniform(-.006, .006), .045 + .02 * np.cos(a))
        s = sphere(h, c, rng.uniform(.015, .021))
        curls = s if curls is None else smin(curls, s, .008)
    head = smin(head, curls, .008)
    hood = smin(ell(h, (0, .014, -.022), (.112, .118, .112)), cone(h, (0, .07, -.06), (0, .1, -.165), .06, .014), .06)
    hood = smin(hood, ell(q, (0, .385, -.005), (.115, .045, .1)), .04)
    hollow = ell(h, (0, -.008, .07), (.083, .1, .11))
    hood = cut(hood, hollow, .02)
    hood = hood + .0035 * np.sin(h[..., 1] * 90 + 3 * np.sin(h[..., 2] * 20)) * step(h[..., 2], .06, -.06)
    body = np.minimum(smin(body, hood, .015), head)
    # The Lorien leaf that holds the cloak shut.
    leaf = ell(rot(at(q, 0, .37, .105), 'x', -25), (0, 0, 0), (.017, .03, .01))
    body = np.minimum(body, leaf)
    d = np.minimum(d, body)
    # Pack, bedroll, pan.
    b = at(q, 0, .27, -.15)
    pack = box(b, (0, 0, 0), (.085, .09, .05), .032)
    pack = smin(pack, box(b, (0, .055, -.012), (.088, .035, .056), .025), .008)
    pack = cut(pack, box(b, (0, .022, -.06), (.1, .004, .03)), .006)
    pack = np.minimum(pack, box(b, (0, .012, -.058), (.012, .02, .008), .004))
    roll = cone(b, (-.115, .115, -.005), (.115, .115, -.005), .037, .037)
    spiral = np.abs((np.hypot(b[..., 1] - .115, b[..., 2] + .005) * 90) % 1 - .5) - .25
    roll = roll + .004 * step(np.abs(b[..., 0]), .12, .145) * np.sign(spiral)
    for x in (-.055, .055):
        roll = np.minimum(roll, torus(b, (x, .115, -.005), .039, .006, 'x'))
    pan = at(b, .055, -.055, -.068)
    pan_d = cut(disc(rot(pan, 'x', 90), -.01, .01, .05, .005), disc(rot(pan, 'x', 90), -.03, .004, .041, .004), .004)
    pan_d = np.minimum(pan_d, cone(pan, (0, .05, 0), (.012, .125, .004), .008, .01))
    d = union(d, pack, roll, pan_d)
    # A walking stick, cut from a hedge.
    stick = chain(q, [(.175, 0, .1, .012), (.168, .2, .105, .011), (.178, .4, .1, .012), (.17, .54, .1, .014)], .01)
    arm = chain(q, [(.115, .33, .02, .045), (.155, .265, .06, .038), (.17, .3, .095, .026)], .03)
    d = union(d, smin(arm, stick, .004))
    return d, 0


def tree(u, v):
    """The White Tree in relief: distance in the plane of a cloak's back."""
    q = np.stack([np.abs(u), v, np.zeros_like(u)], -1).astype(F)
    d = cone(q, (0, -.17, 0), (0, .03, 0), .014, .009)
    for a, b, c, r in [((0, -.04), (.05, .02), (.06, .085), .008), ((0, .0), (.035, .06), (.03, .125), .007),
                       ((.05, .02), (.09, .035), (.1, .075), .006), ((0, -.09), (.055, -.055), (.095, -.03), .006),
                       ((0, .03), (.008, .09), (0, .15), .006), ((0, -.17), (.03, -.19), (.055, -.188), .007)]:
        d = np.minimum(d, chain(q, [(*a, 0, r), (*b, 0, r * .8), (*c, 0, r * .55)]))
    for x, y in [(.06, .098), (.03, .138), (.105, .088), (.1, -.022), (0, .165), (.078, .056)]:
        d = np.minimum(d, np.hypot(np.abs(u) - x, v - y) - .012)
    return d


def aragorn(p):
    """King. The winged crown, the White Tree on his cloak, and Anduril point down before him."""
    d = plinth(p, .36)
    q = at(p, 0, .08, 0)
    m = mirror(q)
    tunic = cloth(q, [(0, .17, .14, .03), (.35, .135, .11, .03), (.62, .105, .085, .03), (.8, .14, .1, .02), (.9, .13, .085, .01), (.97, .05, .05, .01)],
                  [(0, .02), (.4, .014), (.62, .003), (.97, 0)], n=13, seed=.4)
    belt = torus(q * V(1, 1, 1.22), (0, .62, .037), .108, .015)
    tunic = smin(tunic, belt, .005)
    chest = tunic + .003 * np.sin(q[..., 1] * 260) * np.sin(q[..., 0] * 240) * step(q[..., 1], .64, .68)
    d = np.minimum(d, chest)
    cloak = cloth(q, [(-.005, .27, .22, -.035), (.25, .235, .19, -.035), (.6, .195, .15, -.03), (.86, .185, .12, -.01), (.94, .11, .09, -.005), (.985, .06, .06, 0)],
                  [(0, .05), (.4, .032), (.75, .014), (.95, 0)], n=12, seed=2.1)
    relief = tree(q[..., 0], q[..., 1] - .56) * step(q[..., 2], .02, -.05) + (1 - step(q[..., 2], .02, -.05)) * .1
    smooth = cloth(q, [(-.005, .262, .212, -.035), (.25, .228, .183, -.035), (.6, .19, .146, -.03), (.86, .182, .117, -.01), (.94, .105, .086, -.005), (.985, .055, .055, 0)])
    panel = step(np.hypot(q[..., 0] / .16, (q[..., 1] - .56) / .27), 1.15, .75) * step(q[..., 2], .02, -.05)
    cloak = cloak * (1 - panel) + smooth * panel
    cloak = cloak - .013 * step(relief, .006, -.004)
    opening = box(q, (0, .45, .3), (.115, .62, .26), .06)
    cloak = cut(cloak, opening, .03)
    d = np.minimum(d, cloak)
    # Pauldrons, arms, hands on the pommel.
    arm = chain(m, [(.165, .86, .01, .062), (.19, .7, .06, .046), (.1, .61, .17, .036), (.02, .625, .215, .034)], .02)
    plate = cut(ell(m, (.165, .875, .005), (.085, .06, .085)), ell(m, (.165, .82, .005), (.09, .05, .09)), .01)
    plate = np.minimum(plate, ell(m, (.182, .835, .01), (.07, .03, .074)))
    d = union(d, arm, plate)
    s = at(q, 0, 0, .222)
    blade = box(s, (0, .27, 0), (.03 * 1, .27, .011), .004)
    taper = .03 * step(s[..., 1], -.02, .1)
    blade = np.maximum(blade, (np.abs(s[..., 0]) - taper) * .9)
    blade = np.maximum(blade, (np.abs(s[..., 0]) * .35 + np.abs(s[..., 2]) - .0115) * .9)
    guard = cone(mirror(s), (0, .545, 0), (.095, .565, 0), .015, .011)
    grip = cone(s, (0, .55, 0), (0, .67, 0), .013, .013)
    d = union(d, blade, guard, grip, sphere(s, (0, .69, 0), .024))
    # Head: face, beard, hair to the shoulder.
    h = at(q, 0, 1.075, .015)
    head = face(h, (0, 0, 0), .078, .9)
    beard = ell(h, (0, -.062, .038), (.05, .042, .042)) + .003 * np.sin(h[..., 0] * 330)
    hair = cloth(at(h, 0, -.15, 0), [(0, .1, .08, -.03), (.08, .1, .088, -.024), (.17, .088, .086, -.015), (.24, .05, .05, -.01)],
                 [(0, .02), (.2, .007), (.24, 0)], n=22, seed=.7)
    hair = cut(hair, ell(h, (0, -.03, .1), (.066, .13, .1)), .015)
    d = union(d, smin(head, beard, .015), hair)
    # The crown: a tall helm with a sea-bird's wing on either side.
    c = at(h, 0, .07, -.005)
    helm = cut(ell(c, (0, -.005, 0), (.092, .115, .1)), box(c, (0, -.1, 0), (.2, .085, .2)), .006)
    band = torus(c, (0, -.012, 0), .092, .012)
    gem = sphere(c, (0, .0, .102), .016)
    w = mirror(c)
    wing = None
    for i in range(6):
        t = i / 5
        f = chain(w, curve([(.09, .0 + .02 * i, .03 - .02 * i, .014), (.118 + .008 * t, .09 + .035 * i, -.005 - .028 * i, .017), (.1, .205 + .032 * i - .05 * t, -.03 - .044 * i, .005)], 6))
        wing = f if wing is None else smin(wing, f, .006)
    wing = np.maximum(wing, np.abs(w[..., 0] - .105 - .1 * np.maximum(0, .12 - w[..., 1])) - .013)
    spike = cone(c, (0, .1, 0), (0, .16, 0), .014, .004)
    d = union(d, helm, band, gem, wing, spike)
    return d, 0


def galadriel(p):
    """Queen. She holds the star-glass over her head."""
    d = plinth(p, .34)
    q = at(p, 0, .08, 0)
    m = mirror(q)
    gown = cloth(q, [(0, .27, .25, -.02), (.06, .235, .215, -.015), (.2, .175, .155, 0), (.45, .108, .092, .005), (.62, .076, .062, .01), (.76, .092, .072, .01), (.86, .1, .06, .005), (.93, .035, .035, .005)],
                 [(0, .05), (.2, .03), (.45, .014), (.66, .003), (.93, 0)], n=15, twist=.7, seed=.9)
    girdle = smin(torus(q * V(1, 1, 1.15), (0, .62, .012), .076, .008), cone(q, (0, .61, .07), (.012, .36, .115), .009, .006), .01)
    d = union(d, gown, girdle)
    # Arms raised; the sleeves fall away from them.
    arm = chain(m, [(.095, .845, .005, .032), (.135, .96, .03, .026), (.075, 1.12, .055, .02), (.022, 1.235, .06, .016)], .02)
    sleeve = None
    for i in range(5):
        t = i / 4
        s = cone(m, (.128 - .03 * t, .96 + .11 * t, .03 + .02 * t), (.175, .60 + .13 * t, -.02 + .028 * i), .03, .016)
        sleeve = s if sleeve is None else smin(sleeve, s, .045)
    d = union(d, smin(arm, sleeve, .02))
    h = at(q, 0, 1.01, .012)
    head = face(h, (0, 0, 0), .066, .75)
    neck = cone(h, (0, -.13, -.01), (0, -.03, -.005), .03, .028)
    hair = cloth(at(h, 0, -.5, 0), [(0, .018, .012, -.112), (.07, .05, .026, -.1), (.2, .08, .042, -.068), (.34, .084, .056, -.04), (.45, .074, .066, -.02), (.52, .07, .07, -.012)],
                 [(0, .006), (.1, .016), (.3, .014), (.5, .007), (.52, .006)], n=19, twist=-1.1, seed=1.9)
    cap = ell(h, (0, .022, -.012), (.073, .078, .078))
    cap = cap + .0022 * np.sin(np.arctan2(h[..., 0], h[..., 1]) * 26)
    hair = smin(hair, cap, .02)
    hair = cut(hair, ell(h, (0, -.03, .08), (.052, .095, .07)), .015)
    ears = cone(m, (.062, 1.005, .005), (.078, 1.05, -.012), .011, .003)
    d = union(d, smin(head, neck, .02), hair, ears)
    crown = torus(rot(h, 'x', -10), (0, .035, -.004), .071, .006)
    for i in range(7):
        a = np.deg2rad(-66 + 22 * i)
        tall = .05 + .05 * np.cos(a * 1.35)
        crown = np.minimum(crown, cone(h, (np.sin(a) * .071, .04, np.cos(a) * .071 - .004), (np.sin(a) * .086, .04 + tall, np.cos(a) * .086 - .01), .006, .0025))
    d = np.minimum(d, crown)
    # The glass itself: a facetted phial with a star in it.
    g = at(q, 0, 1.3, .062)
    phial = smin(ell(g, (0, 0, 0), (.036, .056, .036)), cone(g, (0, .04, 0), (0, .085, 0), .012, .009), .02)
    a = np.arctan2(g[..., 0], g[..., 2])
    phial = phial + .003 * np.cos(a * 6)
    glow = step(phial, .004, .0005)
    return np.minimum(d, phial), glow


def gandalf(p):
    """Bishop. The hat, the staff, the beard."""
    d = plinth(p, .31)
    q = at(p, 0, .08, 0)
    robe = cloth(q, [(0, .235, .215, -.01), (.1, .205, .185, -.01), (.35, .155, .135, 0), (.56, .14, .11, 0), (.66, .12, .088, 0), (.74, .05, .045, 0)],
                 [(0, .042), (.3, .026), (.58, .01), (.74, 0)], n=12, twist=.35, seed=.2)
    split = cone(q, (.01, .0, .25), (0, .55, .13), .02, .004)
    robe = cut(robe, split, .025)
    belt = torus(q * V(1, 1, 1.2), (0, .43, .0), .15, .012)
    d = union(d, robe, belt)
    # Left hand on his sword; right arm out to the staff.
    ra = chain(q, [(-.12, .645, .01, .05), (-.185, .5, .06, .052), (-.215, .52, .135, .035)], .03)
    cuff = cut(cone(q, (-.18, .5, .06), (-.215, .475, .14), .05, .075), cone(q, (-.2, .5, .1), (-.225, .485, .17), .035, .062), .01)
    hand = sphere(q, (-.215, .53, .165), .027)
    la = chain(q, [(.12, .645, .01, .05), (.185, .49, .03, .05), (.14, .41, .12, .045), (.09, .415, .155, .027)], .03)
    d = union(d, smin(ra, cuff, .02), hand, la)
    st = chain(q, curve([(-.21, .0, .175, .014), (-.222, .3, .168, .013), (-.208, .62, .172, .014), (-.222, .9, .165, .017)], 12), .01)
    for i in range(5):
        a = i * 2 * np.pi / 5
        st = smin(st, chain(q, curve([(-.222, .89, .165, .015), (-.222 + .045 * np.cos(a), .955, .165 + .045 * np.sin(a), .012), (-.222 + .02 * np.cos(a + .6), 1.035, .165 + .02 * np.sin(a + .6), .006)], 6)), .008)
    d = np.minimum(d, st)
    # Head, and a beard to the belt.
    h = at(q, 0, .81, .02)
    head = face(h, (0, 0, 0), .076, 1.35)
    beard = cloth(at(h, 0, -.34, .058), [(0, .012, .012, .02), (.08, .045, .026, .016), (.2, .068, .04, .006), (.29, .066, .05, -.01), (.34, .03, .03, -.02)],
                  [(0, .008), (.2, .012), (.34, .002)], n=16, twist=1.4, seed=.5)
    tash = chain(mirror(h), [(.0, -.018, .092, .012), (.035, -.04, .088, .013), (.06, -.09, .07, .005)], .01)
    hair = cloth(at(h, 0, -.26, -.02), [(0, .085, .03, -.05), (.12, .105, .055, -.03), (.24, .09, .072, -.005), (.32, .07, .07, 0)],
                 [(0, .02), (.32, .008)], n=20, seed=2.6)
    hair = cut(hair, ell(h, (0, -.06, .11), (.066, .16, .1)), .01)
    d = union(d, head, smin(beard, tash, .012), hair)
    # The hat. The brim dips fore and aft and the point has been sat on.
    t = rot(at(h, 0, .05, -.004), 'x', -5)
    rr = np.hypot(t[..., 0], t[..., 2])
    droop = -.035 * step(rr, .07, .2) + .03 * (t[..., 0] / .2) ** 2 + .006 * np.sin(3 * np.arctan2(t[..., 0], t[..., 2]) + 1)
    brim = np.maximum(np.abs(t[..., 1] - droop) - .0095, rr - .2) * .75
    crown = chain(t, curve([(0, 0, 0, .092), (0, .09, -.006, .07), (.012, .19, -.03, .045), (.018, .27, -.075, .026), (.03, .325, -.135, .007)], 14), .01)
    crown = crown + .006 * np.sin(t[..., 1] * 75 + 2.5 * np.sin(t[..., 0] * 25)) * step(t[..., 1], .05, .14)
    crown = np.maximum(crown, -t[..., 1] - .012)
    band = torus(t, (0, .026, -.002), .088, .009)
    d = union(d, smin(brim, crown, .02), band)
    return d, 0


def horse(p):
    """Knight. A horse of the Mark, neck arched, mane flying."""
    d = plinth(p, .33)
    q = at(p, 0, .08, -.02)
    m = mirror(q)
    neck = chain(q, curve([(0, .02, -.02, .2), (0, .17, .0, .185), (0, .36, -.045, .145), (0, .55, -.075, .112), (0, .7, -.045, .09), (0, .775, .02, .078)], 14), .03)
    neck = np.maximum(neck, -q[..., 1])
    chest = smin(neck, ell(m, (.065, .13, .13), (.085, .12, .07)), .05)
    # Tendons down the throat.
    chest = cut(chest, chain(m, curve([(.14, .1, .1, .012), (.125, .33, .05, .012), (.095, .56, .02, .008)], 8)), .035)
    head = chain(q, curve([(0, .765, .03, .083), (0, .725, .11, .076), (0, .645, .2, .056), (0, .565, .275, .05), (0, .535, .3, .043)], 12), .02)
    cheek = ell(m, (.032, .7, .075), (.055, .085, .075))
    head = smin(head, cheek, .025)
    head = cut(head, chain(m, [(.095, .7, .13, .012), (.068, .61, .225, .01)]), .035)
    lip = smin(ell(q, (0, .52, .288), (.035, .022, .035)), ell(q, (0, .55, .31), (.04, .03, .03)), .012)
    head = smin(head, lip, .015)
    head = cut(head, box(rot(at(q, 0, .537, .315), 'x', 38), (0, 0, 0), (.06, .004, .05)), .008)
    head = cut(head, ell(m, (.03, .568, .322), (.01, .015, .014)), .012)
    # Eye: socket, ball, lid.
    head = cut(head, ell(m, (.082, .745, .115), (.018, .02, .026)), .02)
    head = smin(head, sphere(m, (.066, .745, .115), .017), .004)
    head = smin(head, chain(m, [(.066, .755, .088, .008), (.079, .77, .115, .009), (.064, .755, .142, .007)]), .01)
    ear = cut(chain(m, [(.045, .82, .0, .026), (.052, .88, -.012, .022), (.05, .95, .0, .004)], .02), ell(m, (.058, .885, .012), (.012, .042, .014)), .01)
    body = union(smin(chest, head, .035), ear)
    # The mane: locks of it, thrown back.
    rng = np.random.default_rng(11)
    crest = curve([(0, .86, -.015, 0), (0, .8, -.09, 0), (0, .66, -.165, 0), (0, .5, -.18, 0), (0, .34, -.18, 0), (0, .22, -.18, 0)], 15)
    mane = None
    for i, (_, y, z, _) in enumerate(crest):
        for side in (-1, 1):
            L = rng.uniform(.13, .19)
            x = side * (.02 + rng.uniform(0, .02))
            lock = chain(q, curve([(x * .4, y, z + .035, .03), (x * 1.8, y + .012, z - .05, .027), (x * 2.6, y - L * .35, z - .09, .02), (x * 2.2 + .02 * side, y - L * .8, z - .1 - rng.uniform(0, .05), .003)], 7))
            mane = lock if mane is None else smin(mane, lock, .009)
    fore = None
    for x in (-.02, 0, .022):
        f = chain(q, curve([(x, .86, -.01, .018), (x * 1.6, .845, .07, .016), (x * 2.2, .78, .125, .003)], 6))
        fore = f if fore is None else smin(fore, f, .01)
    d = union(d, body, mane, fore)
    # Bridle.
    strap = np.abs(rot(at(q, 0, .64, .2), 'x', 42)[..., 1]) - .009
    near = head - .007
    d = np.minimum(d, np.maximum(near, strap))
    d = np.minimum(d, chain(m, [(.066, .635, .19, .006), (.092, .7, .1, .006), (.083, .8, .02, .006)]))
    d = np.minimum(d, torus(m, (.062, .635, .19), .017, .005, 'x'))
    # A sun of the Mark on the breast.
    s = at(q, 0, .235, .185)
    sun = disc(rot(s, 'x', 78), -.012, .012, .034 + .012 * np.cos(np.arctan2(s[..., 0], s[..., 1]) * 8), .004)
    d = np.minimum(d, sun * .7)
    return d, 0


def minas_tirith(p):
    """Rook. Seven walls, the keel of rock that splits them, and the White Tower."""
    d = plinth(p, .33)
    q = at(p, 0, .08, 0)
    a = np.arctan2(q[..., 0], q[..., 2])
    r = np.hypot(q[..., 0], q[..., 2])
    R = [.295, .262, .228, .194, .160, .126, .094]
    y = 0.0
    glow = 0
    for i, R0 in enumerate(R):
        h = .098 - .005 * i
        batter = (y + h - q[..., 1]) * .12
        wall = disc(q * V(1, 1, 1), y - .03, y + h, R0, .005) - 0
        wall = np.maximum(wall, (r - R0 - batter * .5 + .012) * .97)
        n = max(10, int(R0 * 110))
        w = 2 * np.pi / n
        t = np.abs((a + i * .37) % w - w / 2) * R0
        lip = np.maximum(np.abs(q[..., 1] - (y + h - .004)) - .009, np.abs(r - R0 + .006) - .013)
        teeth = np.maximum(np.maximum(np.abs(q[..., 1] - (y + h + .012)) - .013, np.abs(r - R0 + .004) - .009), t - w * R0 * .27)
        wall = union(wall, lip, teeth)
        # Windows and buttresses, and houses packed against the next wall in.
        n2 = max(7, int(R0 * 62))
        w2 = 2 * np.pi / n2
        t2 = np.abs((a + i * .9) % w2 - w2 / 2) * R0
        slot = np.maximum(np.maximum(t2 - .006, np.abs(q[..., 1] - (y + h * .48)) - .019), np.abs(r - R0) - .014)
        wall = cut(wall, slot, .003)
        rib = np.maximum(np.maximum(np.abs(t2 - w2 * R0 * .5) - .007, q[..., 1] - (y + h - .02)), np.abs(r - R0 + .004) - .012)
        wall = np.minimum(wall, rib)
        if i < 6:
            n3 = max(9, int(R0 * 75))
            w3 = 2 * np.pi / n3
            k = np.floor((a + np.pi) / w3)
            u = ((a + np.pi) % w3 - w3 / 2) * (R0 - .018)
            tall = .024 + .026 * np.abs(np.sin(k * 12.9 + i * 4.1))
            hy = q[..., 1] - (y + h)
            roof = np.maximum(np.abs(u) - w3 * R0 * .33, np.abs(r - R0 + .027) - .01)
            house = np.maximum(roof, np.maximum(hy - tall + np.abs(u) * .8, -hy - .02)) * .75
            wall = np.minimum(wall, house)
        d = np.minimum(d, wall)
        # The gates zigzag: each faces a different way.
        g = 0 if i == 0 else (.55 if i % 2 else -.55)
        gx, gz = np.sin(g) * R0, np.cos(g) * R0
        c, s = np.cos(g), np.sin(g)
        gu = (q[..., 0] - gx) * c - (q[..., 2] - gz) * s
        gate = np.maximum(np.maximum(np.abs(gu) - .017, np.abs(q[..., 1] - y - .03) - .032), np.abs(r - R0) - .028)
        d = cut(d, gate, .004)
        y += h
    top = y
    # The keel, from the second circle up to the Court of the Fountain.
    ky = q[..., 1]
    reach = .335 - .185 * step(ky, .06, top)
    half = .014 + .34 * np.maximum(0, reach - q[..., 2])
    keel = np.maximum(np.abs(q[..., 0]) - np.minimum(half, .034 + .03 * (top - ky)), q[..., 2] - reach) * .8
    keel = np.maximum(keel, np.maximum(ky - top - .016, .09 - ky))
    keel = np.maximum(keel, .02 - q[..., 2]) + .003 * noise(q, 60)
    d = np.minimum(d, keel)
    # The Tower of Ecthelion.
    t = at(q, 0, top, -.02)
    tw = disc(t, -.02, .1, .043, .004, sides=8)
    tw = np.minimum(tw, disc(t, .085, .1, .052, .004, sides=8))
    tw = np.minimum(tw, disc(t, .1, .19, .032, .004, sides=8))
    tw = np.minimum(tw, disc(t, .18, .193, .04, .004, sides=8))
    for k in range(4):
        b = k * np.pi / 2 + np.pi / 4
        tw = np.minimum(tw, cone(t, (np.sin(b) * .045, .05, np.cos(b) * .045), (np.sin(b) * .04, .155, np.cos(b) * .04), .011, .003))
    tw = np.minimum(tw, cone(t, (0, .19, 0), (0, .345, 0), .03, .003))
    d = np.minimum(d, tw)
    return d, 0


# ================================================================ Mordor

def ragged(p, y0, seed, depth=.07):
    """How far up a torn hem reaches, by angle."""
    a = np.arctan2(p[..., 0], p[..., 2])
    t = np.abs(np.sin(a * 5.5 + seed)) * .6 + np.abs(np.sin(a * 9.2 + seed * 2.3)) * .4
    return y0 + depth * t ** 2 - p[..., 1]


def orc(p):
    """Pawn. Hunched, helmeted, and holding a shield bigger than it deserves."""
    d = plinth(p, .27, True)
    q = at(p, 0, .09, 0)
    m = mirror(q)
    legs = chain(m, [(.085, .24, .0, .058), (.115, .13, .045, .05), (.105, .025, .02, .042)], .02)
    boots = smin(ell(m, (.11, .02, .06), (.048, .032, .08)), ell(m, (.105, .06, .02), (.048, .055, .05)), .02)
    skirt = cloth(q, [(.1, .16, .13, .0), (.2, .135, .11, .0), (.3, .1, .085, .0)], [(.1, .028), (.3, .004)], n=14, seed=.8)
    skirt = np.maximum(skirt, ragged(q, .1, 1.1, .05) * .6)
    torso = smin(ell(q, (0, .33, .005), (.115, .1, .095)), ell(q, (0, .405, -.02), (.135, .08, .1)), .04)
    plates = torso - .012 * step(np.sin(q[..., 1] * 105 + 9 * q[..., 2]), -.2, .5) * step(np.abs(q[..., 0]), .13, .09)
    d = union(d, legs, boots, skirt, plates)
    pads = cut(ell(m, (.15, .435, -.005), (.075, .055, .08)), ell(m, (.15, .375, -.005), (.09, .045, .09)), .008)
    for sx, sz in ((.17, .0), (.15, .05), (.15, -.05)):
        pads = np.minimum(pads, cone(m, (sx, .465, sz), (sx + .035, .53, sz * 1.5), .014, .002))
    d = np.minimum(d, pads)
    # Head, thrust forward.
    h = rot(at(q, 0, .5, .065), 'x', 8)
    hm = mirror(h)
    skull = smin(ell(h, (0, 0, 0), (.07, .078, .078)), ell(h, (0, -.05, .045), (.056, .04, .05)), .03)
    skull = cut(skull, ell(hm, (.03, .008, .08), (.021, .014, .025)), .01)
    skull = smin(skull, cone(h, (0, .0, .075), (0, -.024, .09), .012, .017), .012)
    skull = cut(skull, box(h, (0, -.052, .09), (.042, .009, .04), .003), .008)
    tusk = cone(hm, (.028, -.058, .088), (.033, -.024, .098), .008, .002)
    ears = cone(hm, (.065, .0, .0), (.125, .035, -.035), .02, .003)
    helm = cut(ell(h, (0, .022, -.008), (.088, .09, .096)), box(h, (0, -.035, .06), (.052, .058, .08), .02), .01)
    helm = cut(helm, box(h, (0, -.12, 0), (.2, .055, .2)), .006)
    crest = None
    for i in range(6):
        a = np.deg2rad(62 - 27 * i)
        s = cone(h, (0, .02 + .085 * np.cos(a), -.008 + .09 * np.sin(a)), (0, .02 + (.155 - .008 * abs(i - 1)) * np.cos(a - .15), -.008 + .155 * np.sin(a - .15)), .015, .003)
        crest = s if crest is None else np.minimum(crest, s)
    d = union(d, skull, tusk, ears, helm, crest)
    # Shield arm forward; scimitar low.
    sh = rot(rot(at(q, .13, .3, .165), 'x', 82), 'z', -10)
    shield = cut(ell(sh, (0, -.03, 0), (.125, .065, .125)), ell(sh, (0, -.058, 0), (.125, .065, .125)), .005)
    shield = np.minimum(shield, cone(sh, (0, .02, 0), (0, .085, 0), .026, .003))
    ring = torus(sh, (0, .0, 0), .098, .011)
    shield = np.minimum(shield, ring)
    rivet = None
    for i in range(8):
        a = i * np.pi / 4
        s = sphere(sh, (np.sin(a) * .098, .01, np.cos(a) * .098), .013)
        rivet = s if rivet is None else np.minimum(rivet, s)
    arm = chain(q, [(.15, .41, .0, .042), (.17, .3, .06, .035), (.13, .3, .14, .03)], .02)
    d = union(d, shield, rivet, arm)
    arm2 = chain(q, [(-.15, .41, .0, .042), (-.205, .3, .02, .036), (-.205, .23, .11, .032)], .02)
    c = at(q, -.205, .23, .115)
    blade = chain(c, curve([(0, -.03, -.04, .009), (0, .06, .05, .014), (-.01, .2, .085, .021), (-.02, .33, .06, .02), (-.03, .4, .02, .003)], 12))
    blade = np.maximum(blade, np.abs(c[..., 0] + .05 * c[..., 1]) - .0085)
    d = union(d, arm2, blade)
    return d + .0022 * noise(p, 60, 1), 0


def orthanc(p):
    """Rook, queen's side. Four piers of black stone that open into horns."""
    d = plinth(p, .33, True)
    q = at(p, 0, .09, 0)
    y = q[..., 1]
    ax, az = np.abs(q[..., 0]), np.abs(q[..., 2])
    f = np.stack([ax, y, az], -1).astype(F)
    flare = .05 * step(y, .14, 0) + .02 * step(y, .55, .82)
    c = .092 + flare * .8
    # Each pier: a square and a diamond laid over one another, so it is all edges.
    u, v = ax - c, az - c
    lean = .062 + flare * .5 - .012 * step(y, .1, .5)
    sq = np.maximum(np.abs(u), np.abs(v)) - lean
    di = (np.abs(u) + np.abs(v)) * .7071 - lean * 1.08
    pier = np.minimum(sq, di)
    pier = np.maximum(pier, np.maximum(-y - .02, y - .8)) * .9
    for lv in (.17, .42, .66):
        pier = np.minimum(pier, np.maximum(np.minimum(sq, di) - .009, np.abs(y - lv) - .012) * .9)
    core = np.maximum(np.maximum(ax, az) - .1, np.maximum(-y, y - .74)) * .95
    core = cut(core, np.maximum(np.maximum(np.minimum(np.maximum(ax - .012, .085 - az), np.maximum(az - .012, .085 - ax)), .24 - y), y - .7), .004)
    d = union(d, pier, core)
    slit = np.minimum(np.maximum(np.abs(u) - .006, np.abs(az - c - lean) - .012), np.maximum(np.abs(v) - .006, np.abs(ax - c - lean) - .012))
    for lo, hi in ((.22, .36), (.47, .6)):
        d = cut(d, np.maximum(slit, np.maximum(lo - y, y - hi)), .003)
    # Horns.
    horn = chain(f, curve([(c.mean() * 0 + .105, .74, .105, .062), (.118, .84, .118, .05), (.15, .94, .15, .028), (.168, 1.06, .168, .003)], 9))
    e = np.maximum(horn, (np.abs(ax - az)) * .7071 - .03)
    ridge = chain(f, curve([(.07, .74, .07, .04), (.092, .84, .092, .024), (.128, .93, .128, .004)], 6))
    d = union(d, e, ridge)
    # The door, and the stair up to it.
    door = np.maximum(np.maximum(np.abs(q[..., 0]) - .028, np.abs(y - .1) - .055), np.abs(q[..., 2] - .1) - .03)
    d = cut(d, door, .003)
    for i in range(5):
        d = np.minimum(d, box(q, (0, .008 + i * .011, .25 - i * .022), (.036, .012, .03), .002))
    glow = step(np.maximum(np.abs(q[..., 0]) - .03, np.maximum(np.abs(y - .1) - .056, np.abs(q[..., 2] - .072) - .012)), .003, -.002) * .8
    return d + .0012 * noise(p, 80, 3), glow


def barad_dur(p):
    """Rook, king's side. Buttress on buttress, and the Eye between two horns."""
    d = plinth(p, .33, True)
    q = at(p, 0, .09, 0)
    y = q[..., 1]
    ax, az = np.abs(q[..., 0]), np.abs(q[..., 2])
    f = np.stack([ax, y, az], -1).astype(F)
    swap = ax < az
    g = np.stack([np.where(swap, az, ax), y, np.where(swap, ax, az)], -1).astype(F)
    tiers = [(0, .2, .235, .185), (.17, .38, .185, .14), (.35, .56, .14, .1), (.53, .72, .1, .07), (.69, .8, .075, .06)]
    for i, (lo, hi, a, b) in enumerate(tiers):
        w = a + (b - a) * np.clip((y - lo) / (hi - lo), 0, 1)
        body = np.maximum(np.maximum(g[..., 0] - w, (ax + az) * .7071 - w * 1.12), np.maximum(lo - y, y - hi)) * .92
        lip = np.maximum(np.maximum(g[..., 0] - b - .016, (ax + az) * .7071 - (b + .016) * 1.12), np.abs(y - hi) - .01) * .92
        d = union(d, body, lip)
        for off in (0, .52):
            z = b * off
            d = np.minimum(d, chain(g, [(b + .012, hi - .07, z, .016), (b + .024, hi + .01, z, .013), (b + .008, hi + .085 - .04 * off, z, .002)]))
        k = b + .005
        d = np.minimum(d, chain(f, [(k * .86, hi - .13, k * .86, .024), (k * .92, hi + .02, k * .92, .015), (k * .8, hi + .13, k * .8, .002)]))
        slot = np.maximum(np.maximum(np.abs(np.abs(g[..., 2]) - w * .3) - .006, np.abs(y - (lo + hi) / 2 - .01) - .035), np.abs(g[..., 0] - w) - .015)
        d = cut(d, slot, .003)
        butt = np.maximum(np.maximum(g[..., 2] - .014, g[..., 0] - w - .03 * (1 - np.clip((y - lo) / (hi - lo), 0, 1)) - .012), np.maximum(lo - y, y - hi + .03)) * .85
        d = np.minimum(d, butt)
    m = mirror(q)
    horn = chain(m, curve([(.035, .74, 0, .045), (.095, .84, 0, .034), (.115, .95, 0, .024), (.075, 1.07, 0, .003)], 14), .01)
    horn = np.maximum(horn, np.abs(q[..., 2]) - .03)
    inner = chain(m, curve([(.09, .8, 0, .02), (.07, .86, 0, .012), (.062, .9, 0, .002)], 5))
    d = union(d, horn, inner)
    eye = ell(q, (0, .915, 0), (.05, .066, .03))
    slit = np.maximum(np.abs(q[..., 0]) - .009 * (1 - ((y - .915) / .062) ** 2), np.abs(q[..., 2]) - .1)
    glow = step(eye, .005, .0005) * (1 - .95 * step(slit, .003, -.001))
    glow = np.maximum(glow, .55 * step(np.minimum(np.abs(np.abs(g[..., 2]) - .05), 9), .012, .003) * step(g[..., 0], .13, .15) * 0)
    return np.minimum(d + .0014 * noise(p, 70, 5), eye), glow


def fell_beast(p):
    """Knight. A fell beast: plucked neck, beak, wings half folded."""
    d = plinth(p, .33, True)
    q = at(p, 0, .09, -.03)
    m = mirror(q)
    neck = chain(q, curve([(0, .03, -.03, .165), (0, .16, -.02, .15), (0, .3, -.085, .108), (0, .45, -.13, .082), (0, .6, -.1, .068), (0, .71, -.02, .064), (0, .75, .05, .066)], 20), .02)
    neck = np.maximum(neck, -q[..., 1])
    rings = np.sin(q[..., 1] * 95 + q[..., 2] * 40)
    neck = neck + .0055 * rings * step(q[..., 2], -.12, .05)
    # Skull, beak, open jaw.
    h = rot(at(q, 0, .765, .065), 'x', 12)
    hm = mirror(h)
    skull = smin(ell(h, (0, 0, 0), (.078, .066, .095)), chain(h, curve([(0, .008, .05, .055), (0, .012, .14, .038), (0, -.002, .225, .025), (0, -.038, .268, .004)], 10), .01), .03)
    brow = chain(hm, [(.03, .035, .12, .012), (.062, .052, .04, .018), (.085, .075, -.05, .01), (.1, .115, -.15, .002)], .01)
    jaw = chain(h, curve([(0, -.05, .0, .05), (0, -.095, .07, .033), (0, -.12, .15, .021), (0, -.11, .205, .004)], 9), .01)
    skull = cut(skull, ell(hm, (.062, .022, .075), (.02, .015, .024)), .012)
    ball = sphere(hm, (.05, .022, .075), .015)
    head = union(smin(skull, brow, .012), smin(jaw, ell(hm, (.03, -.04, .0), (.045, .05, .045)), .03))
    teeth = None
    for i in range(6):
        z, w = .085 + i * .026, .036 - i * .0045
        a = cone(hm, (w, -.018 - .002 * i, z), (w * .95, -.052 + .002 * i, z + .004), .0075, .0015)
        b = cone(hm, (w * .75, -.1 - .003 * i, z - .004), (w * .8, -.07 - .004 * i, z), .0065, .0015)
        t = np.minimum(a, b)
        teeth = t if teeth is None else np.minimum(teeth, t)
    tongue = chain(h, curve([(0, -.065, .03, .016), (0, -.068, .11, .012), (0, -.055, .18, .003)], 6))
    head = cut(head, ell(hm, (.014, .024, .2), (.006, .006, .016)), .006)
    d = union(d, smin(neck, head, .02), teeth, tongue, ball)
    # Spines.
    spine = curve([(0, .81, -.03, 0), (0, .74, -.11, 0), (0, .61, -.185, 0), (0, .45, -.21, 0), (0, .3, -.19, 0), (0, .18, -.17, 0)], 12)
    for i, (_, y, z, _) in enumerate(spine):
        L = .055 + .03 * np.sin(np.pi * i / 11)
        d = np.minimum(d, cone(q, (0, y - .01, z + .03), (0, y + L * .55, z - L), .02, .0025))
    # Wings, folded up against the neck like a broken umbrella.
    root = (.13, .16, -.04)
    wrist = (.225, .56, -.07)
    bone = chain(m, curve([(*root, .04), (.215, .33, -.0, .028), (*wrist, .022)], 8), .01)
    claw = chain(m, [(*wrist, .02), (.235, .62, -.03, .012), (.215, .655, .015, .002)])
    tips = [(.2, .02, .16), (.262, .02, .05), (.27, .02, -.08), (.2, .02, -.2)]
    membrane = None
    for i, t in enumerate(tips):
        mid = tuple((np.array(wrist) * .45 + np.array(t) * .55) + np.array([.03, .02, 0]))
        rib = chain(m, curve([(*wrist, .017), (*mid, .012), (*t, .007)], 8))
        bone = np.minimum(bone, rib)
    w = np.array(wrist)
    for a, b in zip(tips, tips[1:]):
        a, b = np.array(a), np.array(b)
        n = np.cross(a - w, b - w)
        n = n / np.linalg.norm(n)
        n = n if n[0] > 0 else -n
        r = m - V(*w)
        plane = r @ V(*n)
        e1 = np.cross(a - w, n); e1 = e1 / np.linalg.norm(e1); e1 = e1 if e1 @ (b - w) < 0 else -e1
        e2 = np.cross(b - w, n); e2 = e2 / np.linalg.norm(e2); e2 = e2 if e2 @ (a - w) < 0 else -e2
        in1, in2 = r @ V(*e1), r @ V(*e2)
        sag = .022 * step(np.minimum(-in1, -in2), 0, .04) * step(-r[..., 1], .02, .3)
        scallop = m[..., 1] - .03 - .5 * np.minimum(np.abs(in1), np.abs(in2))
        s = np.maximum(np.maximum(np.abs(plane - .012 + sag) - .0085, np.maximum(in1, in2)), -scallop * .7)
        membrane = s if membrane is None else np.minimum(membrane, s)
    d = union(d, bone, claw, membrane * .9)
    glow = step(ball, .003, 0)
    return d + .0018 * noise(p, 55, 7), glow


def mouth(p):
    """Bishop. The Mouth of Sauron: a tall helm with no eyes in it, and a great many teeth."""
    d = plinth(p, .31, True)
    q = at(p, 0, .09, 0)
    m = mirror(q)
    robe = cloth(q, [(0, .235, .21, -.02), (.12, .195, .17, -.015), (.38, .14, .118, 0), (.58, .13, .1, 0), (.68, .12, .085, 0), (.75, .05, .045, 0)],
                 [(0, .055), (.3, .034), (.6, .01), (.75, 0)], n=14, twist=-.3, seed=1.5, sharp=.6)
    robe = np.maximum(robe, ragged(q, -.02, .7, .07) * .5)
    under = cloth(q, [(-.01, .18, .16, -.01), (.3, .12, .1, 0), (.5, .1, .08, 0)], [(-.01, .03), (.5, .005)], n=9, seed=3)
    d = union(d, robe, under)
    stole = np.maximum(np.maximum(np.abs(m[..., 0] - .042) - .019, robe - .009), np.maximum(np.maximum(.16 - q[..., 1], q[..., 1] - .7), -q[..., 2]))
    stole = stole + .003 * step(np.sin(q[..., 1] * 150), 0, .6)
    d = np.minimum(d, stole)
    # A collar like a cage.
    for i in range(7):
        a = np.deg2rad(58 + i * 40.7)
        s, c = np.sin(a), np.cos(a)
        d = np.minimum(d, chain(q, curve([(.1 * s, .66, .075 * c, .022), (.155 * s, .75, .125 * c, .017), (.15 * s, .9, .13 * c - .01, .003)], 6)))
    sleeve = lambda s: cut(chain(q, [(.115 * s, .64, .01, .05), (.175 * s, .5, .05, .055), (.2 * s if s < 0 else .1, .475, .15, .064)], .03),
                           cone(q, (.18 * s, .5, .08), (.205 * s if s < 0 else .095, .47, .2), .03, .052), .008)
    d = union(d, sleeve(-1), sleeve(1), sphere(q, (-.208, .5, .172), .026), chain(q, [(.1, .485, .16, .025), (.07, .49, .205, .018)]))
    # Staff: iron, with a crown of thorns.
    st = cone(q, (-.21, 0, .185), (-.21, .95, .175), .0125, .0125)
    for y in (.25, .66, .84):
        st = np.minimum(st, sphere(q, (-.21, y, .18), .02))
    for i in range(4):
        a = i * np.pi / 2 + .4
        s, c = np.sin(a), np.cos(a)
        st = np.minimum(st, chain(q, curve([(-.21, .9, .175, .013), (-.21 + .055 * s, .97, .175 + .055 * c, .012), (-.21 + .048 * s, 1.05, .175 + .048 * c, .008), (-.21 + .02 * s, 1.12, .175 + .02 * c, .002)], 8)))
    ember = sphere(q, (-.21, 1.0, .175), .026)
    d = union(d, st, ember)
    # Head: helm down over the eyes, and the mouth.
    h = at(q, 0, .82, .015)
    hm = mirror(h)
    jaw = smin(ell(h, (0, -.005, .0), (.062, .085, .072)), ell(h, (0, -.055, .035), (.045, .035, .042)), .03)
    gape = ell(h, (0, -.034, .075), (.041, .023, .035))
    jaw = cut(jaw, gape, .006)
    tooth = None
    for i in range(5):
        x = -.03 + .015 * i
        for y, k in ((-.014, -1), (-.054, 1)):
            t = cone(h, (x, y, .07 - abs(x) * .4), (x, y + .016 * k, .075 - abs(x) * .4), .0075, .003)
            tooth = t if tooth is None else np.minimum(tooth, t)
    d = union(d, jaw, tooth)
    helm = chain(h, curve([(0, .035, -.004, .084), (0, .12, -.012, .08), (0, .24, -.022, .05), (0, .36, -.03, .006)], 14), .01)
    helm = np.maximum(helm, -(h[..., 1] - .004 + .03 * step(h[..., 2], -.02, .06) * 0))
    a = np.arctan2(h[..., 0], h[..., 2] + .012)
    helm = helm + .006 * np.abs(np.sin(a * 4)) * step(h[..., 1], .02, .1)
    fin = np.maximum(np.maximum(np.abs(h[..., 0]) - .007, np.hypot(h[..., 1] - .1, h[..., 2] + .01) - .155 - .03 * step(h[..., 1], .1, .3)), -h[..., 1] + .06) * .9
    noseguard = cone(h, (0, .06, .082), (0, -.006, .088), .012, .005)
    cheeks = chain(hm, [(.074, .03, .03, .02), (.07, -.05, .035, .015), (.05, -.095, .05, .003)], .01)
    horns = chain(hm, curve([(.07, .1, -.01, .024), (.13, .15, -.01, .017), (.145, .25, -.015, .002)], 7))
    d = union(d, helm, fin, noseguard, cheeks, horns)
    glow = np.maximum(step(ember, .004, 0), 0)
    return d + .0015 * noise(p, 65, 2), glow


def witch_king(p):
    """Queen. A crown with nobody in it."""
    d = plinth(p, .34, True)
    q = at(p, 0, .09, 0)
    m = mirror(q)
    robe = cloth(q, [(0, .275, .25, -.03), (.12, .225, .2, -.025), (.4, .155, .125, -.01), (.62, .125, .095, 0), (.82, .16, .1, -.005), (.9, .12, .08, -.005), (.96, .05, .05, 0)],
                 [(0, .065), (.3, .042), (.65, .012), (.96, 0)], n=15, twist=.45, seed=2.4, sharp=.55)
    robe = np.maximum(robe, ragged(q, -.02, 2.2, .1) * .5)
    under = cloth(q, [(-.01, .19, .17, -.02), (.4, .12, .095, 0), (.6, .1, .08, 0)], [(-.01, .035), (.6, .004)], n=10, seed=.3)
    d = union(d, robe, under)
    # Plate over it: collar, shoulders, gauntlets.
    pad = None
    for i in range(3):
        e = cut(ell(m, (.17 + .014 * i, .88 - .042 * i, -.005), (.085 - .006 * i, .05, .088 - .006 * i)), ell(m, (.165 + .014 * i, .83 - .042 * i, -.005), (.1, .05, .1)), .006)
        pad = e if pad is None else np.minimum(pad, e)
    pad = np.minimum(pad, chain(m, curve([(.19, .905, 0, .024), (.245, .96, -.005, .016), (.27, 1.05, -.01, .002)], 7)))
    pad = np.minimum(pad, chain(m, curve([(.225, .87, 0, .02), (.285, .9, 0, .012), (.325, .96, 0, .002)], 7)))
    d = np.minimum(d, pad)
    ra = chain(q, [(-.18, .84, 0, .05), (-.23, .68, .05, .046), (-.215, .6, .165, .036)], .02)
    la = chain(q, [(.18, .84, 0, .05), (.235, .68, .02, .046), (.215, .56, .11, .036)], .02)
    for a, b in (((-.226, .665, .07), (-.217, .612, .15)), ((.232, .66, .04), (.218, .58, .095))):
        for t in (0, .5, 1):
            c = np.array(a) * (1 - t) + np.array(b) * t
            ra = np.minimum(ra, sphere(q, c, .05 - .004 * t))
    d = union(d, ra, la)
    # Sword up in the right hand, mace hanging from the left.
    s = rot(at(q, -.215, .6, .18), 'z', 4)
    blade = np.maximum((np.abs(s[..., 0]) - .026 * step(s[..., 1], .72, .52)) * .95, (np.abs(s[..., 0]) * .3 + np.abs(s[..., 2]) - .0095) * .95)
    blade = np.maximum(blade, np.maximum(.03 - s[..., 1], s[..., 1] - .72))
    guard = cone(mirror(s), (0, .035, 0), (.085, .065, 0), .014, .004)
    d = union(d, blade, guard, cone(s, (0, -.075, 0), (0, .04, 0), .012, .012), sphere(s, (0, -.085, 0), .02))
    c0 = np.array([.215, .55, .135])
    prev = c0
    for i in range(8):
        n = c0 + np.array([.004 * i, -.036 * (i + 1), .012 * np.sin(i)])
        d = np.minimum(d, torus(q, tuple((prev + n) / 2), .013, .0055, 'x' if i % 2 else 'z'))
        prev = n
    b = q - V(*(prev + np.array([0, -.045, 0])))
    ball = sphere(b, (0, 0, 0), .043)
    for v in [(1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1), (0, -1, 0), (.6, .55, .6), (-.6, .55, .6), (.6, .55, -.6), (-.6, .55, -.6), (.6, -.55, .6), (-.6, -.55, .6), (.6, -.55, -.6), (-.6, -.55, -.6)]:
        v = np.array(v) / np.linalg.norm(v)
        ball = np.minimum(ball, cone(b, tuple(v * .035), tuple(v * .078), .014, .002))
    d = np.minimum(d, ball)
    # The hood, empty, and the crown on it.
    h = at(q, 0, 1.03, .012)
    hood = smin(ell(h, (0, .0, -.012), (.1, .12, .105)), ell(q, (0, .925, -.005), (.13, .055, .095)), .05)
    hood = hood + .006 * np.abs(np.sin(h[..., 1] * 30 + 14 * np.abs(h[..., 0]))) * step(h[..., 2], .05, -.03)
    hood = cut(hood, ell(h, (0, -.012, .075), (.066, .096, .115)), .012)
    d = np.minimum(d, hood)
    crown = np.maximum(np.abs(np.hypot(h[..., 0], (h[..., 2] + .01) * .97) - .098) - .009, np.abs(h[..., 1] - .055 - .012 * np.cos(np.arctan2(h[..., 0], h[..., 2]) * 1)) - .018)
    for i in range(11):
        a = i * 2 * np.pi / 11
        sn, cs = np.sin(a), np.cos(a)
        L = (.2 if i == 0 else .15) - .035 * (i % 2) + .03 * abs(cs)
        sp = chain(h, curve([(.098 * sn, .055, .098 * cs - .01, .017), (.122 * sn, .06 + L * .5, .118 * cs - .012, .012), (.108 * sn, .06 + L, .104 * cs - .015, .002)], 6))
        crown = np.minimum(crown, sp)
    nose = cone(h, (0, .055, .092), (0, -.02, .1), .012, .004)
    d = union(d, crown, nose)
    eyes = sphere(mirror(h), (.027, .003, .03), .0095)
    glow = step(eyes, .003, 0)
    return np.minimum(d + .0014 * noise(p, 62, 9), eyes), glow


def sauron(p):
    """King. The helm is a crown is a fortress."""
    d = plinth(p, .36, True)
    q = at(p, 0, .09, 0)
    m = mirror(q)
    legs = chain(m, [(.075, .5, .02, .072), (.1, .3, .05, .062), (.1, .05, .035, .056)], .02)
    greave = np.maximum(legs - .012, np.minimum(np.abs(q[..., 1] - .3) - .035, np.maximum(q[..., 1] - .2, .04 - q[..., 1])))
    knee = chain(m, [(.1, .3, .1, .03), (.105, .36, .15, .003)])
    boot = smin(ell(m, (.105, .03, .1), (.055, .04, .1)), ell(m, (.1, .06, .04), (.06, .07, .07)), .03)
    boot = np.maximum(boot, -q[..., 1] - .01)
    d = union(d, legs, greave, knee, boot)
    tassets = cloth(q, [(.32, .2, .155, .01), (.45, .16, .13, .01), (.56, .115, .095, .01)], [(.32, .035), (.56, .008)], n=10, seed=.2, sharp=.5)
    tassets = np.maximum(tassets, ragged(q, .32, 0, .1) * .5)
    d = np.minimum(d, tassets)
    torso = smin(ell(q, (0, .62, .01), (.12, .12, .095)), ell(q, (0, .8, .005), (.17, .13, .115)), .05)
    ribs = torso - .012 * step(np.sin(q[..., 1] * 78 - 26 * np.abs(q[..., 0])), -.3, .6)
    d = np.minimum(d, ribs)
    cape = cloth(q, [(-.01, .285, .235, -.05), (.3, .235, .185, -.05), (.65, .2, .14, -.045), (.88, .2, .11, -.03), (.95, .1, .08, -.02)],
                 [(0, .065), (.4, .04), (.8, .015), (.95, 0)], n=14, seed=1.1, sharp=.55)
    cape = np.maximum(cape, ragged(q, -.03, 1.7, .1) * .5)
    cape = cut(cape, box(q, (0, .42, .3), (.2, .75, .3), .05), .02)
    d = np.minimum(d, cape)
    pad = None
    for i in range(4):
        e = cut(ell(m, (.2 + .015 * i, .915 - .046 * i, -.005), (.1 - .007 * i, .06, .105 - .008 * i)), ell(m, (.19 + .015 * i, .86 - .046 * i, -.005), (.12, .058, .12)), .006)
        pad = e if pad is None else np.minimum(pad, e)
    for (x, y, z), (X, Y, Z) in [((.19, .95, 0), (.235, 1.12, -.02)), ((.24, .93, 0), (.325, 1.06, -.01)), ((.27, .88, 0), (.375, .96, 0))]:
        pad = np.minimum(pad, chain(m, curve([(x, y, z, .024), ((x + X) / 2 + .012, (y + Y) / 2 - .01, z, .017), (X, Y, Z, .002)], 6)))
    d = np.minimum(d, pad)
    # Left hand open and reaching; right on the mace.
    la = chain(q, [(.21, .87, 0, .055), (.265, .7, .04, .05), (.23, .68, .17, .04)], .02)
    ra = chain(q, [(-.21, .87, 0, .055), (-.265, .69, .04, .05), (-.225, .65, .165, .04)], .02)
    elbow = chain(m, [(.265, .7, .03, .045), (.31, .69, -.05, .003)])
    hand = sphere(q, (.225, .685, .195), .034)
    for i in range(4):
        x = .2 + i * .019
        hand = np.minimum(hand, chain(q, [(x, .7, .21, .0115), (x + .004 * (i - 1.5), .735, .245, .01), (x + .003 * (i - 1.5), .775, .25, .003)]))
    hand = np.minimum(hand, chain(q, [(.2, .68, .2, .012), (.17, .705, .23, .009), (.168, .735, .24, .003)]))
    d = union(d, la, ra, elbow, hand, sphere(q, (-.225, .655, .2), .036))
    mc = at(q, -.225, 0, .215)
    mace = cone(mc, (0, .0, 0), (0, .98, 0), .0155, .0145)
    for y in (.08, .5, .78):
        mace = np.minimum(mace, torus(mc, (0, y, 0), .015, .008))
    a = np.arctan2(mc[..., 0], mc[..., 2])
    w = 2 * np.pi / 7
    b = np.abs((a + w / 2) % w - w / 2)
    rr = np.hypot(mc[..., 0], mc[..., 2])
    hy = mc[..., 1] - .98
    prof = .075 * np.clip(1 - np.abs(hy) / .1, 0, 1) ** .55 + .008
    flange = np.maximum(np.maximum(b * rr - .0085, rr - prof), np.abs(hy) - .1) * .6
    mace = union(mace, flange, cone(mc, (0, 1.06, 0), (0, 1.15, 0), .013, .002))
    d = np.minimum(d, mace)
    # The helm.
    h = at(q, 0, 1.065, .015)
    hm = mirror(h)
    neck = cone(h, (0, -.14, -.01), (0, -.05, 0), .06, .055)
    helm = smin(ell(h, (0, .01, 0), (.084, .115, .1)), ell(h, (0, -.06, .045), (.05, .06, .055)), .03)
    helm = np.maximum(helm, (hm[..., 0] * .62 + h[..., 2] * .78) - .088)
    slits = np.minimum(chain(hm, [(.012, .012, .1, .006), (.046, .03, .085, .0085)]), np.maximum(np.maximum(np.abs(np.abs(h[..., 0]) - .014) - .0035, np.abs(h[..., 1] + .06) - .034), .05 - h[..., 2]))
    glow_eye = chain(hm, [(.012, .012, .082, .008), (.046, .03, .066, .01)])
    helm = cut(helm, slits, .004)
    d = union(d, neck, helm)
    crest = None
    for x, y, z, L, sp in [(0, .1, .02, .30, 0), (.036, .09, .015, .25, .05), (.066, .06, .005, .2, .1), (.08, .01, -.01, .13, .13)]:
        b = chain(hm, curve([(x, y, z, .024), (x + sp * .55, y + L * .55, z - .02, .017), (x + sp * .8, y + L, z - .045, .002)], 9))
        b = np.maximum(b, 0 * b + (np.abs(h[..., 2] - z + .06 * (h[..., 1] - y)) - .04))
        crest = b if crest is None else np.minimum(crest, b)
    cheek = chain(hm, curve([(.075, -.02, .03, .018), (.082, -.08, .05, .015), (.06, -.15, .075, .002)], 6))
    d = union(d, crest, cheek)
    glow = step(glow_eye, .006, .001)
    return np.minimum(d + .0014 * noise(p, 58, 4), glow_eye), glow


PIECES = {
    'P': hobbit, 'N': horse, 'B': gandalf, 'R': minas_tirith, 'Q': galadriel, 'K': aragorn,
    'p': orc, 'n': fell_beast, 'b': mouth, 'r': orthanc, 'e': barad_dur, 'q': witch_king, 'k': sauron,
}

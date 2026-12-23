# Renders a kettle model as transparent layers for the card.
# blender -b --factory-startup -P tools/render.py -- <model> preview|final|base|measure
# models/<model>/model.py builds the geometry and must define: body (the part that gets coloured), JUG (everything
# that lifts off the base, body included), BASE, and FRONT (base parts that stand in front of the jug, may be empty).
import bpy, sys, math, json, os
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view
NAME, MODE = sys.argv[sys.argv.index('--') + 1:][:2]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models', NAME)
HANDLE = math.radians(-24)   # heading of the handle seen from above
TARGET, LENS = (.13, 0, .76), 112   # camera; a model may override these
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
S = bpy.context.scene

def mat(name, col, rough=.4, metal=0, coat=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    return m
WHITE = mat('white', (.80, .80, .79), .36, coat=.15)
STEEL = mat('steel', (.62, .62, .62), .22, 1)
DARK = mat('dark', (.010, .010, .012), .42)
GREY = mat('grey', (.33, .33, .34), .5)
GAP = mat('gap', (.12, .12, .12), .8)

def mesh(name, v, f, m, bevel=0, seg=4, rot=0, smooth=True):
    d = bpy.data.meshes.new(name); d.from_pydata(v, [], f); d.validate(); d.update()
    o = bpy.data.objects.new(name, d); S.collection.objects.link(o); d.materials.append(m)
    o.rotation_euler.z = rot
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'
        b.angle_limit = math.radians(50); b.harden_normals = False
    if smooth:
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40)) if not bevel else bpy.ops.object.shade_smooth()
        if bevel:
            w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = False
    o.select_set(False)
    return o

def prism(name, pts, z0, z1, m, **k):
    n = len(pts)
    v = [(x, y, z0) for x, y in pts] + [(x, y, z1) for x, y in pts]
    f = [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    return mesh(name, v, f, m, **k)

def contour(sdf, n=360, far=3):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n; lo, hi = 0, far
        for _ in range(40):
            mid = (lo + hi) / 2
            if sdf(mid * math.cos(a), mid * math.sin(a)) < 0: lo = mid
            else: hi = mid
        pts.append((lo * math.cos(a), lo * math.sin(a)))
    return pts
def smin(a, b, k):
    h = max(k - abs(a - b), 0) / k
    return min(a, b) - h * h * k / 4
def rbox(x, y, x0, x1, hw, r):
    qx, qy = abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, abs(y) - hw + r
    return math.hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r
def plate(R, grow=0, end=1.27):
    return contour(lambda x, y: smin(math.hypot(x, y) - R, rbox(x, y, 0, end + grow, .135 + grow, .05), .16), 720)

def smooth(t): t = min(max(t, 0), 1); return t * t * (3 - 2 * t)
def disc(r, cx=0, cy=0, n=128): return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]

def lathe(name, prof, m, n=256, bump=None, steps=12):
    """Solid of revolution from (radius, z) points, smoothed; bump(z, angle) adds to the radius (e.g. a pouring lip)."""
    P = [Vector(p) for p in prof]; pts = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(i - 1, 0)], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]
        for k in range(steps):
            t = k / steps
            pts.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    pts.append(P[-1]); v = []
    for r, z in pts:
        for i in range(n):
            a = 2 * math.pi * i / n; q = max(r, .0005) + (bump(z, a) if bump else 0)
            v.append((q * math.cos(a), q * math.sin(a), z))
    f = [[r * n + i, r * n + (i + 1) % n, (r + 1) * n + (i + 1) % n, (r + 1) * n + i] for r in range(len(pts) - 1) for i in range(n)]
    f += [list(range(n))[::-1], list(range((len(pts) - 1) * n, len(pts) * n))]
    return mesh(name, v, f, m, rot=HANDLE)

def tube(name, pts, m, width=1):
    """Smooth tube through (x, z, radius) points; width stretches it sideways."""
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 1; c.bevel_resolution = 10; c.resolution_u = 24
    c.use_fill_caps = True; sp = c.splines.new('NURBS'); sp.points.add(len(pts) - 1); sp.use_endpoint_u = True; sp.order_u = 4
    for p, (x, z, r) in zip(sp.points, pts): p.co = (x, 0, z, 1); p.radius = r
    o = bpy.data.objects.new(name, c); S.collection.objects.link(o); c.materials.append(m)
    o.scale.y = width; o.rotation_euler.z = HANDLE
    return o

def connector():
    """The round plug in the middle of the base; call it from model.py and add the result to BASE."""
    return [prism('ring', disc(.235), -.01, .012, GREY, bevel=.004, seg=2), prism('plug', disc(.17), -.01, .075, DARK, bevel=.02, seg=4),
        prism('pin', disc(.045), .06, .079, STEEL, bevel=.004, seg=2)]

SEAT = mat('seat', (.6, .6, .6), .5)
RIM = 0   # extra light from behind, so dark kettles stand out on dark dashboards
def load(name): exec(compile(open(os.path.join(OUT, '..', name, 'model.py'), encoding='utf8').read(), name, 'exec'), globals())
def black(name):
    """The same kettle in black."""
    global WHITE, DARK, SEAT, RIM
    WHITE = mat('black', (.018, .018, .020), .33, coat=.35); DARK = mat('black grip', (.012, .012, .013), .5)
    SEAT = mat('black seat', (.05, .05, .052), .5); RIM = 1
    load(name)
load(NAME)

# --- light and camera ---
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -.263)); floor = bpy.context.object
floor.data.materials.append(mat('floor', (.42, .40, .38), .8)); floor.visible_camera = False
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (.93, .96, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .34
def area(loc, size, power, col=(1, 1, 1), target=(0, 0, .8)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.size = size; l.color = col
    o = bpy.data.objects.new('a', l); S.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
area((-4.2, -2.6, 4.6), 2.4, 225, (1, .97, .93))
area((4.6, .6, 2.6), 1.6, 70, (.92, .96, 1))
area((-.5, 4.5, 3.6), 3, 90)
if RIM:
    area((-4.5, 2.6, 2.2), 2.2, 420); area((4.5, 2.8, 2.4), 2.2, 420); area((-1.5, -5, 5.5), 3.5, 90)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(cam); S.camera = cam
el, dist, tgt = math.radians(31), 9.6, Vector(TARGET)
cam.location = tgt + dist * Vector((0, -math.cos(el), math.sin(el)))
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = LENS
S.render.engine = 'CYCLES'; S.cycles.use_denoising = True; S.render.film_transparent = True
S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = 0
S.render.resolution_x, S.render.resolution_y = 720, 800
S.cycles.max_bounces = 8

def render(name, visible, samples, fmt='WEBP'):
    # The card shows the bare base while the kettle is lifted, so the jug must not shade it
    for o in JUG: o.hide_render = name == 'base.webp'
    for o in JUG + FRONT + BASE: o.visible_camera = o in visible
    S.cycles.samples = samples; S.render.image_settings.file_format = fmt; S.render.image_settings.color_mode = 'RGBA'
    if fmt == 'WEBP': S.render.image_settings.quality = 90
    S.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)

if MODE == 'preview':
    S.render.resolution_percentage = 60
    render('preview.png', JUG + FRONT + BASE, 32, 'PNG')
elif MODE == 'base':
    render('base.webp', BASE + FRONT, 192)
elif MODE == 'final':
    render('jug.webp', JUG, 256); render('base.webp', BASE + FRONT, 256)
    if FRONT: render('front.webp', FRONT, 256)
    # Mask of the visible body, used to colour it by temperature
    em = bpy.data.materials.new('em'); em.use_nodes = True; nt = em.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    body.data.materials.clear(); body.data.materials.append(em)
    for x in JUG:
        if x is not body: x.is_holdout = True
    S.cycles.use_denoising = False
    render('mask.webp', JUG, 48)

if MODE != 'preview':
    # Measurements for the card, in render pixels (720x800, y down): smallest circle around the kettle, visible body,
    # the base's left, right and bottom (for its shadow), where the big number goes and where steam comes out
    import numpy as np
    def alpha(f):
        im = bpy.data.images.load(os.path.join(OUT, f)); a = np.empty(720 * 800 * 4, 'f'); im.pixels.foreach_get(a)
        return a.reshape(800, 720, 4)[::-1, :, 3] > .5
    ys, xs = np.nonzero(alpha('jug.webp') | alpha('base.webp')); p = np.stack([xs, ys], 1).astype(float)
    assert xs.min() > 0 and xs.max() < 719 and ys.min() > 0 and ys.max() < 799, 'The kettle does not fit in the picture'
    c = p.mean(0); by, bx = np.nonzero(alpha('base.webp'))
    for k in range(1, 4000):
        d = ((p - c) ** 2).sum(1); f = p[d.argmax()]; c += (f - c) / (k + 1)
    r = math.sqrt(((p - c) ** 2).sum(1).max())
    m = alpha('mask.webp'); ys, xs = np.nonzero(m)
    y0, y1 = int(ys.min()), int(ys.max()); ny = round(y0 + (y1 - y0) * .54); row = np.nonzero(m[ny])[0]
    bpy.context.view_layer.update()
    q = world_to_camera_view(S, cam, Matrix.Rotation(HANDLE, 3, 'Z') @ Vector((SPOUT[0], 0, SPOUT[1])))
    path = os.path.join(OUT, 'model.json'); info = json.load(open(path, encoding='utf8')) if os.path.exists(path) else {'name': NAME}
    info.update(circle=[round(float(x), 1) for x in (*c, r)], body=[int(xs.min()), y0, int(xs.max()), y1],
        base_box=[int(bx.min()), int(bx.max()), int(by.max())], number=[round((row[0] + row[-1]) / 2), ny], spout=[round(q.x * 720), round((1 - q.y) * 800)])
    json.dump(info, open(path, 'w', encoding='utf8'), indent=1); print('MEASURED', info)

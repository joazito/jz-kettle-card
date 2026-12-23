# Lookalike of the Xiaomi Smart Kettle 2 Pro
KNOB = math.radians(-112)   # heading of the control knob
SPOUT = (-.80, 1.74)
# --- jug ---
H, RB, RT = 1.76, .765, .665
def radius(z, a, inset=0):
    r = RB + (RT - RB) * (z / H) ** .85
    da = (a - math.pi + math.pi) % (2 * math.pi) - math.pi  # angle from the spout (opposite the handle)
    lip = max(0, 1 - abs(da) / .62)
    r += .19 * lip ** 1.7 * smooth((z - 1.18) / .58) ** 1.6
    return r - inset
N, zs = 256, [0, .02] + [.02 + (H - .02) * i / 60 for i in range(1, 61)]
def wall(inset, zz):
    return [(radius(z, 2 * math.pi * i / N, inset) * math.cos(2 * math.pi * i / N),
             radius(z, 2 * math.pi * i / N, inset) * math.sin(2 * math.pi * i / N), z) for z in zz for i in range(N)]
def quads(rows, off=0):
    return [[off + r * N + i, off + r * N + (i + 1) % N, off + (r + 1) * N + (i + 1) % N, off + (r + 1) * N + i] for r in range(rows - 1) for i in range(N)]
v = wall(0, zs); nz = len(zs)
top = [(x, y, H + .006) for x, y, z in wall(.012, [H])]
f = quads(nz) + [[(nz - 1) * N + i, (nz - 1) * N + (i + 1) % N, nz * N + (i + 1) % N, nz * N + i] for i in range(N)]
v[:N] = [(x * .985, y * .985, z) for x, y, z in v[:N]]
f.append(list(range(N))[::-1])
body = mesh('body', v + top, f, WHITE, rot=HANDLE)
zi = [1.0 + (H + .004 - 1.0) * i / 20 for i in range(21)]
inner = mesh('inner', wall(.013, zi), quads(21) + [list(range(N))], STEEL, rot=HANDLE)
lid = prism('lid', plate(.668), H + .012, H + .082, WHITE, bevel=.022, seg=5, rot=HANDLE)
gap = prism('gap', plate(.655, -.012), H - .02, H + .02, GAP, rot=HANDLE)
arm = prism('arm', plate(.62, -.006, .98), H - .149, H - .003, WHITE, bevel=.03, seg=5, rot=HANDLE)
# Handle grip: rounded L profile in XZ, extruded along Y
def arc(cx, cz, r, a0, a1, n=10): return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cz + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
x1, x0, zt, zb = 1.27, 1.055, H + .001, .53
prof = [(.62, zt)] + arc(x1 - .02, zt - .02, .02, 90, 0) + arc(x1 - .075, zb + .075, .075, 0, -90) + arc(x0 + .075, zb + .075, .075, -90, -180) + arc(x0 - .11, H - .155 - .11, .11, 0, 90) + [(.62, H - .155)]
n = len(prof)
grip = mesh('grip', [(x, -.135, z) for x, z in prof] + [(x, .135, z) for x, z in prof],
    [list(range(n)), list(range(n, 2 * n))[::-1]] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)], WHITE, bevel=.055, seg=6, rot=HANDLE)
# Hairline between the lid and the handle cap
seam = prism('seam', [(.80, -.15), (.806, -.15), (.806, .15), (.80, .15)], H + .03, H + .0826, GREY, rot=HANDLE)

# --- base --- (built with the knob towards +X, then rotated)
outline = contour(lambda x, y: smin(math.hypot(x, y) - .83, math.hypot(x - .36, y) - .83, .9) + .125, 480)
base = prism('base', outline, -.235, -.012, WHITE, bevel=.045, seg=6, rot=KNOB)
foot = prism('foot', [(x * .95, y * .95) for x, y in outline], -.262, -.2, DARK, rot=KNOB)
seat = prism('seat', [(.755 * math.cos(2 * math.pi * i / 180), .755 * math.sin(2 * math.pi * i / 180)) for i in range(180)], -.02, .004, mat('seat', (.6, .6, .6), .5))
KX, KR, KZ = .955, .185, .165
knob = prism('knob', disc(KR, KX), -.008, KZ, WHITE, bevel=.014, seg=4, rot=KNOB)
knobgap = prism('knobgap', disc(KR + .006, KX), -.03, -.0105, GAP, rot=KNOB)
disp = prism('disp', disc(KR - .014, KX), KZ - .02, KZ + .0015, DARK, bevel=.003, seg=2, rot=KNOB)
extras = []
for s in (-1, 1):
    a = s * .47
    bpy.ops.mesh.primitive_torus_add(major_radius=.085, minor_radius=.0022, major_segments=96, minor_segments=8,
        location=Matrix.Rotation(KNOB + a, 3, 'Z') @ Vector((.93, 0, -.0112)))
    t = bpy.context.object; t.data.materials.append(GREY); extras.append(t)
JUG = [body, inner, lid, gap, arm, grip, seam]
FRONT = [knob, disp]
BASE = [base, foot, seat, knobgap] + extras + connector()

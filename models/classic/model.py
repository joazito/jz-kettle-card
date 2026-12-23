# Generic rounded kettle with a D-shaped handle
TARGET, LENS = (.12, 0, .68), 116
SPOUT = (-.84, 1.42)
lip = lambda z, a: .24 * max(0, 1 - abs(a - math.pi) / .5) ** 1.5 * smooth((z - .85) / .55) ** 1.4
body = lathe('body', [(.76, 0), (.83, .05), (.87, .25), (.84, .6), (.75, 1.0), (.66, 1.3), (.63, 1.42)], WHITE, bump=lip)
rim = lathe('rim', [(.60, 1.40), (.625, 1.43), (.60, 1.455)], STEEL)
lid = lathe('lid', [(.595, 1.42), (.59, 1.47), (.48, 1.545), (.28, 1.595), (.02, 1.61)], WHITE)
stem = lathe('stem', [(.07, 1.59), (.055, 1.64), (.07, 1.67)], STEEL)
knob = lathe('knob', [(.06, 1.655), (.135, 1.675), (.15, 1.72), (.11, 1.765), (.01, 1.775)], DARK)
handle = tube('handle', [(.60, 1.30, .075), (.78, 1.42, .075), (1.12, 1.46, .08), (1.38, 1.25, .085), (1.36, .80, .085), (1.18, .42, .08), (.92, .30, .075), (.78, .32, .075)], DARK, 1.35)
JUG = [body, rim, lid, stem, knob, handle]

base = lathe('base', [(.80, -.2), (.90, -.19), (.93, -.12), (.90, -.03), (.84, -.012)], WHITE)
foot = prism('foot', disc(.84), -.235, -.19, DARK)
seat = prism('seat', disc(.74), -.02, .002, mat('seat', (.6, .6, .6), .5))
FRONT = []
BASE = [base, foot, seat] + connector()

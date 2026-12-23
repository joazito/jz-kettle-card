# Generic pour-over kettle with a gooseneck spout
TARGET, LENS = (-.05, 0, .50), 92
SPOUT = (-1.60, 1.24)   # where steam comes out: x (negative = away from the handle), z
body = lathe('body', [(.76, 0), (.82, .04), (.83, .14), (.77, .45), (.66, .85), (.60, 1.06), (.57, 1.12)], WHITE)
lid = lathe('lid', [(.555, 1.10), (.55, 1.15), (.42, 1.185), (.2, 1.20), (.02, 1.202)], WHITE)
stem = lathe('stem', [(.055, 1.19), (.045, 1.25), (.055, 1.28)], STEEL)
knob = lathe('knob', [(.05, 1.265), (.13, 1.275), (.145, 1.32), (.13, 1.37), (.01, 1.38)], DARK)
spout = tube('spout', [(-.66, .22, .13), (-.92, .20, .105), (-1.22, .32, .085), (-1.14, .78, .07), (-1.18, 1.14, .06), (-1.44, 1.30, .052), (-1.62, 1.18, .05)], WHITE)
handle = tube('handle', [(.54, .98, .06), (.72, 1.10, .06), (1.02, 1.20, .07), (1.34, 1.14, .078), (1.38, .84, .08), (1.28, .50, .075), (1.24, .36, .07)], DARK, 1.3)
JUG = [body, lid, stem, knob, spout, handle]

base = lathe('base', [(.80, -.2), (.90, -.19), (.93, -.12), (.90, -.03), (.84, -.012)], WHITE)
foot = prism('foot', disc(.84), -.235, -.19, DARK)
seat = prism('seat', disc(.74), -.02, .002, mat('seat', (.6, .6, .6), .5))
FRONT = []
BASE = [base, foot, seat] + connector()

"""RP50H output carrier in build123d, for the method trade's edit-loop test.

Same numbers as the FeatureScript table (skeleton frame: z = 0 on the output face).
Usage: python rp50h_carrier.py OUT.step
"""
import sys
from math import cos, sin, radians
from build123d import (BuildPart, BuildSketch, BuildLine, Polyline, make_face, Plane, revolve, Axis,
                       Cylinder, Locations, Mode, Pos, export_step, Solid)

POST_D = 4.5          # carrier post diameter (the value the edit test changes)
FS = -4.2             # front split
POSTS = [0.4, 119.6, 240]
PLANET = [60, 179.19, 300.81]
M3 = [i * 60 for i in range(6)]
DOWELS = [90, 210, 330]
PLATE = [78, 198, 318]
CAP = [0, 120, 240]

poly = [(2.9, -1.85), (12.25, -1.85), (12.25, -3.55), (20, -3.55), (20, FS - 5), (21.2, FS - 5),
        (21.2, FS - 5.3), (2.9, FS - 5.3)]


def at(r, a, z):
    return Pos(r * cos(radians(a)), r * sin(radians(a)), z)


def cyl(d, z0, z1):
    return Cylinder(d / 2, abs(z1 - z0), mode=Mode.PRIVATE).moved(Pos(0, 0, (z0 + z1) / 2))


with BuildPart() as p:
    with BuildSketch(Plane.XZ):
        with BuildLine():
            Polyline(*poly, close=True)
        make_face()
    revolve(axis=Axis.Z)
    for a in M3:                                   # M3 bosses Ø5, up 3.5
        p.part += cyl(5, -3.55 - 0.1, -0.05).moved(at(16.5, a, 0))
    for a in POSTS:                                # posts, down 5.4
        p.part += cyl(POST_D, FS - 5.3 - 5.4, FS - 5.3 + 0.1).moved(at(14.5, a, 0))
    holes = []
    holes += [cyl(2.5, -8.05, 0.5).moved(at(16.5, a, 0)) for a in M3]          # M3 tap drill
    holes += [cyl(3, -10, 0.5).moved(at(17, a, 0)) for a in DOWELS]             # dowels thru
    holes += [cyl(1.6, -10, 0.5).moved(at(14.75, a, 0)) for a in PLATE]         # M2 thru
    holes += [cyl(1.25, -6.45, -1).moved(at(10.5, a, 0)) for a in CAP]          # M1.6 tap drill
    holes += [cyl(1.6, FS - 10.7 - 0.5, FS - 10.7 + 5.8).moved(at(14.5, a, 0)) for a in POSTS]
    holes += [cyl(3, FS - 5.3 - 0.5, FS - 5.3 + 3.1).moved(at(12.95, a, 0)) for a in PLANET]
    holes += [cyl(10.4, FS - 5.3 - 0.5, FS - 5.3 + 0.5)]                         # Sun 2 recess
    for h in holes:
        p.part -= h

p.part.label = "Output carrier (build123d trade test)"
export_step(p.part, sys.argv[1])
print("volume mm3", round(p.part.volume, 1))

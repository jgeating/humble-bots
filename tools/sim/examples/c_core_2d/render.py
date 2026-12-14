"""Render a c_core_2d result with pvbatch on the workstation: |B| colour map (unlit) plus flux lines (contours of A_z).

Runs as a chained job in the `paraview` container, reading the parent run's raw/ccore.vtu:

    sim submit sim/examples/c_core_2d --solver paraview --mpi --cores 1 --mem 4G --after <solve_run_id> \
        -- pvbatch inputs/render.py /srv/sim/runs/<solve_run_id>/raw/ccore.vtu plots/ccore_B.png
"""
import os
import sys

from paraview.simple import (ColorBy, Contour, CreateView, GetColorTransferFunction, GetScalarBar, Render, SaveScreenshot,
                             Show, XMLUnstructuredGridReader)

vtu, png = sys.argv[1], sys.argv[2]
os.makedirs(os.path.dirname(png) or ".", exist_ok=True)
reader = XMLUnstructuredGridReader(FileName=[vtu])
reader.UpdatePipeline()
a_lo, a_hi = reader.PointData["A_z"].GetRange()

view = CreateView("RenderView")
view.ViewSize = [1400, 1100]
view.OrientationAxesVisibility = 0
view.Background = [1, 1, 1]
view.UseColorPaletteForBackground = 0

field = Show(reader, view)
ColorBy(field, ("POINTS", "B_mag"))
field.Ambient, field.Diffuse = 1.0, 0.0                  # unlit: colour is the value, nothing else
lut = GetColorTransferFunction("B_mag")
lut.RescaleTransferFunction(0.0, 1.0)
field.SetScalarBarVisibility(view, True)
bar = GetScalarBar(lut, view)
bar.Title, bar.ComponentTitle, bar.TitleColor, bar.LabelColor = "|B| (T)", "", [0, 0, 0], [0, 0, 0]
bar.TitleFontSize = bar.LabelFontSize = 20

lines = Contour(Input=reader, ContourBy=["POINTS", "A_z"])
lines.Isosurfaces = [a_lo + (a_hi - a_lo) * (k + 0.5) / 12 for k in range(12)]   # equal flux between lines
flux = Show(lines, view)
ColorBy(flux, None)
flux.AmbientColor = flux.DiffuseColor = [0, 0, 0]
flux.LineWidth = 1.0

Render(view)                                             # the first render resets the camera, so set it after
view.InteractionMode = "2D"
view.CameraParallelProjection = 1
view.CameraPosition, view.CameraFocalPoint, view.CameraViewUp = [0, 0, 500], [0, 0, 0], [0, 1, 0]
view.CameraParallelScale = 62                            # mm: the core (80 mm) and its coils, with a margin
Render(view)
SaveScreenshot(png, view, ImageResolution=[1400, 1100])
print(f"wrote {png}; A_z range {a_lo:.3e} .. {a_hi:.3e}")

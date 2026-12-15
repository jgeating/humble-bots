"""Calibrates ops.mass_properties' two assumptions (MOI_ABOUT, PRODUCTS_ARE_PRODUCTS). Send through the bridge:

    python3 -c "import sys; sys.path.insert(0,'fusion'); from client import Bridge; \
print(Bridge().exec(open('fusion/checks/massprops_check.py').read()))"

Builds a 10 x 20 x 30 mm box centred at (100, 50, 15) mm in a new unsaved design, reads the raw Fusion numbers and
compares them with the closed form. About the centre of mass the box has I = m/12 diag(b^2+c^2, a^2+c^2, a^2+b^2) and
no products. About the world origin the raw xy is +-m*cx*cy: its size says "origin or com", its sign says which
convention the API uses. Closes the document without saving.
"""
import adsk.core
import adsk.fusion

app = adsk.core.Application.get()
doc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
try:
    des = adsk.fusion.Design.cast(app.activeProduct)
    root = des.rootComponent
    sk = root.sketches.add(root.xYConstructionPlane)
    a, b, c, cx, cy = 1.0, 2.0, 3.0, 10.0, 5.0            # cm
    sk.sketchCurves.sketchLines.addTwoPointRectangle(adsk.core.Point3D.create(cx - a / 2, cy - b / 2, 0),
                                                     adsk.core.Point3D.create(cx + a / 2, cy + b / 2, 0))
    ext = root.features.extrudeFeatures.addSimple(sk.profiles.item(0), adsk.core.ValueInput.createByReal(c),
                                                  adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
    body = ext.bodies.item(0)
    pp = body.physicalProperties
    m, com = pp.mass, pp.centerOfMass
    ok, xx, yy, zz, xy, yz, xz = pp.getXYZMomentsOfInertia()
    cz = c / 2
    I_com = [m / 12 * (b * b + c * c), m / 12 * (a * a + c * c), m / 12 * (a * a + b * b)]
    I_org = [I_com[0] + m * (cy * cy + cz * cz), I_com[1] + m * (cx * cx + cz * cz), I_com[2] + m * (cx * cx + cy * cy)]
    rel = lambda u, v: abs(u - v) / max(abs(v), 1e-12)  # noqa: E731
    about = ("origin" if max(rel(r, e) for r, e in zip((xx, yy, zz), I_org)) < 1e-6 else
             "com" if max(rel(r, e) for r, e in zip((xx, yy, zz), I_com)) < 1e-6 else "neither")
    p = m * cx * cy
    sign = ("products (+m x y)" if rel(xy, p) < 1e-6 else "tensor (-m x y)" if rel(xy, -p) < 1e-6 else
            "zero (about com)" if abs(xy) < 1e-9 else "neither")
    result = {"mass_kg": m, "com_cm": [com.x, com.y, com.z], "raw_kgcm2": [xx, yy, zz, xy, yz, xz],
              "expected_about_origin": I_org, "expected_about_com": I_com, "expected_product_xy": p,
              "MOI_ABOUT": about, "products": sign,
              "set_in_ops": {"MOI_ABOUT": about, "PRODUCTS_ARE_PRODUCTS": sign.startswith("products")}}
finally:
    doc.close(False)

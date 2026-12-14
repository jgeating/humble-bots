"""Closed-form anchor tests for knowledge.em.sheet_constriction."""
import math
import unittest

from knowledge.em.sheet_constriction import (
    disk_arc_resistance,
    lap_joint_1d_tlm,
    strip_circle_constriction,
)


class SheetConstrictionTests(unittest.TestCase):
    def test_equipotential_small_radius_matches_image_asymptote(self):
        # For a << W, V(r=a) approaches (I*Rs/2pi)*ln(2pi*a/W), so R_ctr/Rs -> (1/2pi)*ln(W/(2pi*a))
        w, a = 2.5e-3, 0.02e-3
        res = strip_circle_constriction(w, a, r_sheet=1.0, mode="equipotential")
        asymp = (1.0 / (2.0 * math.pi)) * math.log(w / (2.0 * math.pi * a))
        self.assertLess(res.bc_residual, 1e-13)
        self.assertAlmostEqual(res.squares_over_center, asymp, places=3)
        self.assertAlmostEqual(res.squares_over_edge - res.squares_over_center, a / w, places=12)

    def test_equipotential_monotonic_with_radius(self):
        r1 = strip_circle_constriction(2.5e-3, 0.5e-3, r_sheet=1.0, mode="equipotential")
        r2 = strip_circle_constriction(2.5e-3, 0.95e-3, r_sheet=1.0, mode="equipotential")
        self.assertGreater(r1.squares_over_edge, r2.squares_over_edge)
        self.assertLess(r2.bc_residual, 1e-9)

    def test_equipotential_regression_at_design_point(self):
        # W = 2.5 mm, a = 0.95 mm (2a/W = 0.76): independent numerics give
        # 0.07127 sq (Claude cut-cell FVM h = 0.01 mm, ANS-0120 F-0119-2) and
        # 0.07129 sq (Gemini scikit-fem P2, zjoint_constriction/out/results.json).
        res = strip_circle_constriction(2.5, 0.95, r_sheet=1.0, mode="equipotential")
        self.assertLess(res.bc_residual, 1e-9)
        self.assertAlmostEqual(res.squares_over_edge, 0.07127, delta=0.07127 * 1e-3)

    def test_equipotential_high_fill_ratio_092(self):
        # Tested upper bound 2a/W = 0.92 (W = 2.5, a = 1.15):
        # default n_terms=24 achieves < 1e-9 series change vs n_terms=40 and bc_residual < 2e-7;
        # n_terms=32 brings bc_residual < 1e-8; Thomson bound (uniform >= equipotential) holds.
        w, a = 2.5, 1.15
        eq24 = strip_circle_constriction(w, a, r_sheet=1.0, mode="equipotential")
        eq32 = strip_circle_constriction(w, a, r_sheet=1.0, mode="equipotential", n_terms=32)
        eq40 = strip_circle_constriction(w, a, r_sheet=1.0, mode="equipotential", n_terms=40)
        uni = strip_circle_constriction(w, a, r_sheet=1.0, mode="uniform")
        self.assertLess(eq24.bc_residual, 2e-7)
        self.assertLess(eq32.bc_residual, 1e-8)
        self.assertLess(abs(eq24.squares_over_edge - eq40.squares_over_edge), 1e-9)
        self.assertGreater(uni.squares_over_edge, eq24.squares_over_edge)

    def test_uniform_mode_exceeds_equipotential_mode(self):
        # Equipotential boundary minimizes dissipation by Thomson's theorem
        w, a = 2.5e-3, 0.95e-3
        eq = strip_circle_constriction(w, a, r_sheet=1.0, mode="equipotential")
        uni = strip_circle_constriction(w, a, r_sheet=1.0, mode="uniform")
        self.assertGreater(uni.squares_over_edge, eq.squares_over_edge)
        expected = a / w + math.log(w / (2.0 * math.pi * a)) / (2.0 * math.pi) + 1.0 / (8.0 * math.pi)
        self.assertAlmostEqual(uni.squares_over_edge, expected, places=14)

    def test_disk_arc_duality_and_small_angle_asymptote(self):
        # At phi_0 = 45 deg, 90-degree symmetry demands exactly 1.000 square
        self.assertAlmostEqual(disk_arc_resistance(1.0, math.pi / 4.0), 1.0, places=12)
        # Small-angle asymptote: (2/pi)*ln(4/phi_0) + O(phi_0^2)
        phi = 1e-4
        asymp = (2.0 / math.pi) * math.log(4.0 / phi)
        self.assertAlmostEqual(disk_arc_resistance(1.0, phi), asymp, places=7)

    def test_lap_joint_1d_tlm_limits(self):
        rs, l_ov, w_eff = 2.5e-4, 2.0e-3, 2.0e-3
        # Vanishing interface resistivity -> parallel sheets R_s * l_ov / (2 * w_eff)
        short_lim = lap_joint_1d_tlm(rs, 1e-24, 1e-4, l_ov, w_eff)
        self.assertAlmostEqual(short_lim.r_total_ohm, rs * l_ov / (2.0 * w_eff), places=12)
        # High interface resistivity (lambda_T >> l_ov) -> r_c/(l_ov*w_eff) + 2/3 * rs * l_ov / w_eff
        rho, gap = 1e-1, 1e-3
        open_lim = lap_joint_1d_tlm(rs, rho, gap, l_ov, w_eff)
        expected = (rho * gap) / (l_ov * w_eff) + (2.0 / 3.0) * rs * l_ov / w_eff
        self.assertAlmostEqual(open_lim.r_total_ohm / expected, 1.0, places=6)


if __name__ == "__main__":
    unittest.main()

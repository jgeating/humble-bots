"""Closed-form anchors; no peer results used."""
import math
import unittest
from knowledge.em.winding import winding


class WindingTests(unittest.TestCase):
    def test_twelve_fourteen(self):
        w=winding(12,14)
        self.assertAlmostEqual(w['kd'],math.cos(math.pi/12),places=12)
        self.assertAlmostEqual(w['kw_standard_full_slot'],math.cos(math.pi/12)**2,places=12)
        self.assertLess(w['balance_residual'],1e-12)
        self.assertEqual([w['phase'].count(k) for k in range(3)],[4,4,4])

    def test_incompatible_phase_axes(self):
        self.assertIsNone(winding(12,12))
        self.assertIsNone(winding(12,24))

    def test_full_slot_pitch_is_not_distribution_factor(self):
        w=winding(12,20)
        self.assertAlmostEqual(w['kd'],1.,places=12)
        self.assertAlmostEqual(w['kw_standard_full_slot'],.5,places=12)


if __name__=='__main__':unittest.main()

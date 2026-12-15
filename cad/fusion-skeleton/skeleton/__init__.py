"""fusion-skeleton: one YAML kinematic skeleton driving Fusion designs, Python sims and URDF.

Units in the YAML and in every function here: mm, deg, kg, kg*mm^2. URDF output converts to m, rad, kg*m^2.
"""
from .model import Skeleton, load, loads  # noqa: F401

__version__ = "0.1.0"

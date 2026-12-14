"""Search coverage per space and the stop rule (COVERAGE.md). summarize(drops) -> dict for meta["coverage"].
Logic shared with the arms library in common/coverage.py; this wrapper binds the actuator COVERAGE.md."""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
from common import coverage as _cov  # noqa: E402

COVERAGE_MD = os.path.join(HERE, "COVERAGE.md")


def spaces():
    return _cov.spaces(COVERAGE_MD)


def unsearchable():
    return _cov.unsearchable(COVERAGE_MD)


def summarize(drops):
    return _cov.summarize(drops, COVERAGE_MD)

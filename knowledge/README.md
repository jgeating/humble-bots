# knowledge/ — executable first principles

A lesson here is a Python module with a test against an analytical or measured case, or an assertion inside a check. Prose is allowed only when it links to the check that encodes it ([`LESSONS.md`](LESSONS.md)). [`REGISTRY.yaml`](REGISTRY.yaml) lists every model with its domain, inputs, validity range and tests; every gate brief cites the entries it uses, and a critic flags analyses that re-derive what the registry covers. Domain map: [`DOMAINS.md`](DOMAINS.md) (moved from `physics/`).

Layout: `knowledge/<domain>/<model>.py` + `knowledge/<domain>/tests/test_<model>.py`. Run all tests with `.venv-cad/bin/python3 -m pytest knowledge/`.

Contributions by any agent via PR, reviewed by a different agent. A lesson without a test is rejected at review.

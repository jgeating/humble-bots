# benchmarks/reference/ — sourced external data

One folder per source family (`tq_robodrive/`, `cycloid_efficiency/`, `actuators_misc/`). Each file: `<slug>.yaml` with `source_class` (datasheet | paper | measured), `url`, `accessed`, `retrieved_by` (agent), the values with units, and `notes` on test conditions. A value becomes T1 in a claims register only with a second independent source or a consistency check (protocol/TIERS.md). Assembled independently by each agent under REQ-0001, then reconciled by the orchestrator; overlaps and disagreements are recorded, not averaged.

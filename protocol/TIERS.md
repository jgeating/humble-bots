# TIERS.md — the evidence ladder

Highest first. A claim's `tier` is the best evidence it actually has, never the evidence it is expected to get.

| Tier | Meaning | Typical evidence | May be used as |
|---|---|---|---|
| **T0** | Measured on hardware the owner owns | dyno log, thermocouple trace, bench torque, with the raw file hashed | anything |
| **T1** | Closed-form analytical result, a standard, or a peer-reviewed published value; or a manufacturer datasheet corroborated by a second independent source or a datasheet-vs-datasheet consistency check | derivation in `knowledge/` with a test; DOI; URL + access date + second URL | anything |
| **T2** | Blind replication by a different agent using a different method, within stated tolerance | two analyses from the same brief, methods differ (analytic vs FEA, two solvers), residual reported; FEA side has a GCI | decisions, ratings cards, inputs to other claims |
| **T3** | Blind replication by a different agent using the same method | two independent implementations of the same method agree; GCI for FEA | decisions, ratings cards, inputs to other claims |
| **T4** | One agent, checked by an independent critic (same agent family allowed, fresh context, blind); or one external source read independently by author and critic | critic file in `gates/`; or one datasheet with URL and access date | reports (labelled) only; **not** an input to another claim |
| **T5** | One agent or one source, unchecked | author's results only; a single distributor listing; a forum post | reports (labelled) only; **not** an input to another claim |

Status is separate from tier: `active`, `refuted`, `superseded`, `pending`. Refuted claims keep their history.


## Source classes

`source_class` is orthogonal to tier: `measured`, `standard`, `paper`, `datasheet`, `model`, `user` (a requirement or decision stated by the owner). A `user` claim is T1 by definition (it is a requirement, not a prediction) but may be revisited.

Since v1.2 `claims.py validate` enforces which tiers each source class may hold (T0 only `measured` with hashed raw files; T2/T3 only `model`; a `datasheet` at T1 only with corroboration) and that only T0–T3 claims are inputs, with no exception for `user` or `standard` claims at T4/T5. Table: [`claims/SCHEMA.md`](../claims/SCHEMA.md).

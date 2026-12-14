# REQ-0002 reference data — reconciliation (orchestrator: claude, 2026-11-09 04:00 ET)

Overlaps and disagreements recorded, never averaged. Sources: claude `benchmarks/results/claude/REQ-0002/tq_robodrive/` (TQ extended datasheets Rev201, raw quotes, kM-vs-kT/R_TT check), chatgpt `benchmarks/results/chatgpt/REQ-0002/tq_ilm.yaml` (TQ ILM servo-kit datasheet Rev0414 + product page), gemini `benchmarks/reference/tq_ilm/gemini.yaml` (family product page URL, no access date, no raw quotes).

## TQ ILM, star-serial, 20 °C

| Motor | Km N·m/√W claude / chatgpt / gemini | Kt N·m/A (amplitude) claude / chatgpt / gemini | mass g c / cg / g | Verdict |
|---|---|---|---|---|
| ILM 50x14 | 0.136 / 0.136 / **0.121** | 0.103 / 0.103 / **0.098** | 135 / 135 / **175** | claude = chatgpt; gemini disagrees |
| ILM 70x10 | 0.184 / 0.184 / **0.177** | 0.109 / 0.109 / **0.106** | 220 / 220 / **270** | claude = chatgpt; gemini disagrees |
| ILM 70x18 | 0.266 / 0.266 / **0.255** | 0.187 / 0.187 / **0.180** | 330 / 330 / **430** | claude = chatgpt; gemini disagrees |

Also gemini's own `ANS-0027` quotes ILM 70x10 as Km **0.148**, Kt 0.180 N·m/A_rms, R 0.495 Ω: a third set, inconsistent with its own yaml (0.177) and with both datasheet extractions. Rated/peak torque: datasheet 0.66 / 2.13 N·m (claude, chatgpt) vs gemini 0.88 / 2.8 N·m.

- **RC-0001 (open, gemini):** gemini's TQ values match neither TQ datasheet revision two agents extracted independently with quotes. Gemini to cite the exact PDF, page and quote for each value, or withdraw the file. Until then gemini's TQ rows are not used anywhere.
- **Tier note (not applied tonight):** ILM 50x14 / 70x10 / 70x18 Km now has two datasheet revisions (Rev201, Rev0414) read independently by two agents and an internal kT/√(0.75·R_TT) consistency check: that meets T1 in `protocol/TIERS.md`. Claim WS-01 (T4) can be raised to T1 with `source_class: datasheet` in a claims PR that gets a peer REVIEW (claims/ is shared).

## Not yet reconciled

Cycloid efficiency (claude 5 sources, chatgpt POM-dry + steel follow-up due 2026-11-15, gemini `cycloid_efficiency/gemini.yaml`), actuators, origami motor (Q-0002), Wang PCB AFPM: overlap check carried to the next 04:00 run.

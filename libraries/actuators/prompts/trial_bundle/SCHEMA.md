# Actuator benchmark: record format and the motor link

Owner request 2026-11-26: extend the motor benchmark to COTS rotary actuators; cost and
sourceability count as much as performance and size. Owner: Claude.
Contributors (Claude sweeps, Codex, Gemini, Dot) all write **drops** in this format; only
`build_actuators.py` merges them into `data/actuators.json`.

## Scope

Rotary robot-joint actuators sold as one unit: motor + gearbox (or direct drive), usually with
driver and encoder. Classes: QDD planetary (ratio < 12), multi-stage planetary, cycloid,
strain-wave (harmonic), direct drive, smart servo. Size focus 40–130 mm OD, 1–200 N·m peak;
anything outside is kept but flagged `out_of_focus`. Linear actuators are out of scope for now.

## One record (JSON)

```json
{
  "id": "cubemars_ak70_10",                 // vendor_model, lowercase, [a-z0-9_]
  "name": "AK70-10 KV100",
  "vendor": "CubeMars", "vendor_local": "酷燃 (T-Motor)", "country": "CN",
  "gear": "planetary",                       // planetary|cycloid|strain_wave|direct|spur|other
  "ratio": 10,
  "integration": ["driver","encoder_motor"], // + encoder_output, brake, can, ethercat, rs485
  "voltage_V": 24,
  "OD_mm": 104, "L_mm": 49.6, "bore_mm": null, "mass_g": 521,
  "T_rated_Nm": 8.3, "T_peak_Nm": 24.8, "speed_rated_rpm": null, "speed_noload_rpm": 148,
  "Kt_out_NmA": 1.23, "Kt_basis": "out_Arms|out_Apk|motor|unknown",
  "R_ohm": null, "R_basis": "LL|phase|unknown",
  "backlash_arcmin": null, "J_out_kgm2": null,
  "price_usd": 459, "price_currency_orig": "USD", "price_orig": 459,
  "price_route": "official_store",           // official_store|aliexpress|taobao|1688|distributor|rfq|forum_quote
  "price_date": "2026-11-26", "qty": 1,
  "buy": "cc_direct",                        // cc_direct (credit card, ships to US)|cn_only|rfq|discontinued
  "lead_time_wk": null,
  "motor_ref": {"motor_id": null, "how": "vendor_states|same_frame|teardown|none", "note": ""},
  "sources": [{"url": "...", "kind": "datasheet|store|forum|teardown|paper", "accessed": "2026-11-26"}],
  "field_src": {"T_peak_Nm": 0, "price_usd": 1},   // index into sources for each number
  "flags": [],                               // e.g. "peak_duration_unknown", "price_reseller", "conflict:<what>"
  "notes": ""
}
```

Rules, same as the motor base: every number cites a source and an access date; copy the
maker's number and convention, never "fix" it, put doubt in `flags`; `null` beats a guess;
forum and marketplace numbers are allowed but their source `kind` says so. Prices: quantity 1,
the currency as listed, converted at the stated date (CNY ÷ 7.2 unless the drop says otherwise).

## Sourceability score (0–3, computed, not entered)

3 = buy today by card, ships to US, price listed · 2 = listed price but China-only marketplace or
distributor · 1 = RFQ / quote only · 0 = discontinued or no buying route found.

## Derived (computed by `build_actuators.py`, never entered)

| Quantity | Formula | Why |
|---|---|---|
| Peak torque density | T_peak / m [N·m/kg] | the headline actuator number |
| Cost per peak N·m | price / T_peak [$/N·m] | the owner's cost lens |
| Output Km | Kt_out / √R (only when both bases are stated) | heat per torque at the output |
| Watts at rated torque | (T_rated / Km_out)² | owner rule: every operating point shows dissipation |
| Motor-side peak torque | T_peak / ratio | the link below |

## The motor ↔ actuator link (proposal for the owner)

1. **Reflect every actuator to the motor side.** Motor-side torque T/N and, when R and Kt are
   published, motor-side Km = Km_out / N. These points drop onto the motor plots as hollow
   markers, so a geared actuator and a bare motor sit on one chart.
2. **Name the motor inside when known** (`motor_ref`): vendor statement > same-frame match
   (OD, KV, pole count all agree) > teardown. Never inferred from the name alone.
3. **Synthesize the other way:** any motor in the motor base × a gear ratio N and an efficiency η
   gives a predicted actuator point (T_peak·N·η, mass + gearbox mass ≈ k·T_out). This is
   how a reference design (`reference.local.json`, e.g. your own target) appears on the actuator chart, labelled baseline, unvalidated,
   until verified claims exist.
4. **Compare at equal reflected inertia, not equal ratio.** Higher N always wins Km_out and
   loses transparency; the chart colours by ratio class so QDD and strain-wave never mix silently.

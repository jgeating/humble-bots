---
owner: program-manager
status: draft
last_reviewed: 2026-12-16
sources: [robot learning track records 2026-12-08, LeRobot 0.7.1]
---

# SO-101 bring-up and first ACT policy

**Use it when:** taking a leader/follower SO-101 pair from unboxed to a trained ACT policy with LeRobot.
**Result you get:** a policy that does a simple pick-and-place on the real arm (first try reached after 10 demos and 20k steps).

## Steps

1. **Power check:** read `Present_Voltage` on both arms. Follower about 12 V, leader about 5 V; if swapped, swap the bricks before anything else.
2. **Calibrate** both arms with the `lerobot-calibrate` flow; pin the camera index (never scan all indices on macOS).
3. **Before torque-on,** write each follower servo's goal = present position, so no joint jumps or times out.
4. **Teleop** leader → follower and confirm every joint tracks; leave `max_relative_target` set (slew limit).
5. **Record** about 10 demos with `lerobot-record`. Start each demo moving, not idle. Read the real dataset id it prints (a timestamp is appended).
6. **Check the data:** episode lengths vary (the "next episode" key worked); no idle lead-in; trim if needed.
7. **Train ACT:** `lerobot-train … --env_eval_freq=0 --policy.push_to_hub=false --policy.device=mps` (Apple silicon; `cuda` on NVIDIA). Watch loss flatten (about 0.1 here).
8. **Roll out:** `lerobot-rollout --strategy.type=base`; `episodic` to record evaluations, `dagger` to record corrections.

## Check it worked

The rollout completes the task without a long idle start; recorded eval episodes show the success rate.

## Known limits

- Flags are for LeRobot 0.7.1; check `--help` on newer versions ([gotchas](../gotchas.md)).

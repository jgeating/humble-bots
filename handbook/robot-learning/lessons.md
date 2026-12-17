---
owner: program-manager
status: draft
last_reviewed: 2026-12-16
sources: [robot learning track records 2026-11-27 to 2026-12-08]
---

# Robot learning: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-08 **First real ACT rollout placed the object on the first try (10 demos, 20k steps, about 1.5 h on Apple MPS) but idled about 4 s first** → the demos started with idle time; trim idle from demo starts ([SO-101 bring-up](methods/so101-bring-up.md)).
- 2026-12-08 **Every demo ran the full episode length: the "next episode" key wasn't registering** → check episode lengths right after recording.
- 2026-12-08 **The follower read 4.9 V and didn't move: the two power bricks were swapped** → read `Present_Voltage` first (follower about 12 V, leader about 5 V).
- 2026-12-08 **A wrist servo timed out once at torque-on** → set the follower's goal to its present position before enabling torque.
- 2026-11-29 **Saving each episode with parallel video encoding cost about 10 s per demo in spawn workers** → `save_episode(parallel_encoding=False)` and guard the script with `if __name__ == "__main__":`.
- 2026-11-29 **`mj_jacSite` returned wrong Jacobians** → call `mj_comPos` (or `mj_forward`) first.
- 2026-11-29 **The learner asked for the next module while working the current one** → always have module n+1 built and checked when module n starts ([coach mode](methods/coach-mode.md)).
- 2026-11-27 **The agent installed, ran and plotted everything; the learner learned little** → coach mode: the learner types and runs. Then "why aren't you giving me the answers" → worked code plus explanation, never answers withheld behind predict-first questions ([coach mode](methods/coach-mode.md)).
- 2026-11-27 **A 30 Hz policy with zero-order hold on 200 Hz physics made torque chatter** → match the policy rate to the controller or interpolate between policy steps.

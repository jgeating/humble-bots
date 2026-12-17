---
owner: program-manager
status: draft
last_reviewed: 2026-12-16
sources: [robot learning track records 2026-11-27 to 2026-12-08]
---

# Robot learning

Manipulation policies with LeRobot: MuJoCo simulation, the SO-101 arm pair (leader + follower), recording demos, training ACT, rolling out; and teaching it to a person who wants to do it themselves.

## Best current method

1. **Use the real tools.** Live MuJoCo viewer (`mjpython`), Rerun for time series and cameras, the `lerobot-*` CLIs; notebooks only for explanation and quick checks.
2. **Coach, don't operate.** When the person is learning, they type and run everything; the agent gives worked code with line-by-line explanation, the result they should see, a labelled picture and a small "try it" change ([coach mode](methods/coach-mode.md)).
3. **Have the next module ready** before the current one ends, checked the same way, so the learner never waits.
4. **Check the hardware before blaming the code:** supply voltage per arm, goal = present position before torque-on ([SO-101 bring-up](methods/so101-bring-up.md)).
5. **Clean demos make clean policies:** trim idle time from demo starts and check episode lengths after recording.

## Methods

- [Coach mode](methods/coach-mode.md): teaching a person robot learning with worked code, one module ahead.
- [SO-101 bring-up and first ACT policy](methods/so101-bring-up.md): checks, record, train, roll out with LeRobot.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Where this knowledge lives today

- The private project's robot-learning roadmap, runbook and notebooks (not yet harvested beyond these pages).
- [LeRobot docs](https://huggingface.co/docs/lerobot) and the Hugging Face robotics course.

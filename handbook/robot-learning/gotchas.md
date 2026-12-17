---
owner: program-manager
status: draft
last_reviewed: 2026-12-16
sources: [robot learning track records 2026-11-27 to 2026-12-08, LeRobot 0.7.1]
---

# Robot learning: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## MuJoCo on macOS

**Symptom:** rendering fails, the viewer won't open a model, or evaluation hangs.
**Cause:** macOS needs the GLFW backend and the main-thread viewer; relative paths fail under `mjpython`; async eval envs misbehave.
**Workaround:** `MUJOCO_GL=glfw`; `python -m mujoco.viewer --mjcf=<absolute path>` (or `mjpython`); `--eval.use_async_envs=false`.

## Rerun outside the venv

**Symptom:** `rr.spawn()` fails or opens a mismatched viewer.
**Cause:** it looks for the `rerun` executable on PATH, not in the venv.
**Workaround:** activate the venv, or point at the venv's `rerun` binary.

## Old LeRobot Hub checkpoints

**Symptom:** a pretrained policy from the Hub won't load.
**Cause:** the checkpoint format predates the installed LeRobot.
**Workaround:** download and run LeRobot's migration locally before loading.

## LeRobot 0.7.1 CLI differences

**Symptom:** `lerobot-train` rejects `--eval_freq` or `--wandb.enable`; the dataset repo_id gains a suffix.
**Cause:** flags renamed; `lerobot-record` appends a timestamp to `repo_id`.
**Workaround:** `--env_eval_freq=0 --policy.push_to_hub=false --policy.device=mps`; read the real dataset id from the recording output. Deploy with `lerobot-rollout --strategy.type=base` (`episodic` to record evals, `dagger` for corrections).

## Agent shell has no camera permission (macOS)

**Symptom:** camera capture from the agent's shell returns nothing.
**Cause:** macOS grants camera access per app; the agent's subprocess shell doesn't have it, a user terminal does.
**Workaround:** run camera scripts in a terminal the user has granted. Never scan every camera index: Continuity Camera exposes a nearby phone and lights it up; pin the index.

## Gripper grip is a position error

**Symptom:** the gripper reports a different position from the one commanded while holding.
**Cause:** grip force comes from the position error against the object.
**Workaround:** expected, not a fault; `max_relative_target` slew-limits large joint moves, so leave it set.

## Installing LeLab

**Symptom:** install fails on large files.
**Cause:** needs git-lfs.
**Workaround:** install git-lfs first.

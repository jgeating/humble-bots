from skeleton.sync_plan import new_state, plan, writes

DES = {"J2_act_z": (30.0, "mm"), "J2_act_clock": (0.0, "deg"), "J3_act_z": (25.0, "mm"), "J5_act_z": (1.0, "mm")}


def test_kinds():
    pushed = {"J2_act_z": 20.0, "J2_act_clock": 0.0, "J3_act_z": 25.0}
    current = {"J2_act_z": 20.0, "J2_act_clock": 0.0, "J3_act_z": 27.0, "hand_made": 5.0}
    kinds = {a.name: a.kind for a in plan(DES, pushed, current)}
    assert kinds == {"J2_act_z": "push", "J2_act_clock": "noop", "J3_act_z": "conflict",
                     "J5_act_z": "create", "hand_made": "orphan"}


def test_conflict_never_written_and_not_recorded_as_pushed():
    pushed = {"J3_act_z": 25.0}
    acts = plan(DES, pushed, {"J3_act_z": 27.0, "J2_act_z": 30.0, "J2_act_clock": 0.0, "J5_act_z": 1.0})
    assert "J3_act_z" not in writes(acts)
    assert new_state(pushed, acts)["J3_act_z"] == 25.0


def test_yaml_adopting_the_hand_value_clears_the_conflict():
    des = dict(DES, J3_act_z=(27.0, "mm"))
    acts = plan(des, {"J3_act_z": 25.0}, {"J3_act_z": 27.0})
    assert next(a for a in acts if a.name == "J3_act_z").kind == "noop"


def test_unknown_history_is_a_conflict():
    acts = plan({"J2_act_z": (30.0, "mm")}, {}, {"J2_act_z": 12.0})
    assert acts[0].kind == "conflict"

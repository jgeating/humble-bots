"""Offline tests for sim/sim.py: nothing here reaches the workstation (ssh and rsync are replaced)."""
import subprocess
import unittest
from pathlib import Path
from unittest import mock

import sim

CASE = str(Path(__file__).parent / "examples" / "poisson_smoke")


def no_remote(*args, **kwargs):
    raise AssertionError(f"tried to reach the workstation: {args}")


class SimTest(unittest.TestCase):
    def setUp(self):
        for name in ("ssh", "rsync"):
            patcher = mock.patch.object(sim, name, side_effect=no_remote)
            patcher.start()
            self.addCleanup(patcher.stop)

    def run_sim(self, *argv):
        with mock.patch("builtins.print") as out:
            rc = sim.main(list(argv))
        return rc, "\n".join(" ".join(map(str, c.args)) for c in out.call_args_list)

    def test_dry_run_with_options_before_the_command_never_submits(self):
        rc, text = self.run_sim("submit", CASE, "--cores", "4", "--mem", "4G", "--dry-run", "--",
                                "python3", "inputs/solve.py", "--refine", "0")
        self.assertEqual(rc, 0)
        self.assertIn("#SBATCH --cpus-per-task=4", text)
        self.assertIn("#SBATCH --mem=4G", text)
        self.assertIn("sim-exec geats -- python3 inputs/solve.py --refine 0", text)

    def test_solver_flags_after_double_dash_are_not_sim_options(self):
        rc, text = self.run_sim("submit", CASE, "--dry-run", "--", "python3", "x.py", "--dry-run", "--cores", "99")
        self.assertEqual(rc, 0)
        self.assertIn("#SBATCH --cpus-per-task=10", text)
        self.assertIn("python3 x.py --dry-run --cores 99", text)

    def test_submit_without_a_command_is_refused(self):
        self.assertEqual(self.run_sim("submit", CASE, "--dry-run")[0], 2)

    def test_mpi_shape(self):
        script = sim.sbatch_script("j", "paraview", 6, "8G", True, ["pvbatch", "a b.py"])
        self.assertIn("#SBATCH --ntasks=6", script)
        self.assertIn("#SBATCH --cpus-per-task=1", script)
        self.assertIn("sim-exec paraview --mpi -- pvbatch 'a b.py'", script)

    def test_bad_names_and_memory_are_refused(self):
        for bad in ("../etc", "a b", "-x", "a;rm", ""):
            with self.assertRaises(sim.SimError):
                sim.check_name("run_id", bad)
        self.assertEqual(self.run_sim("submit", CASE, "--mem", "4GB", "--dry-run", "--", "x")[0], 2)

    def test_fetch_excludes_raw_and_wait_passes_exit_code(self):
        sim.rsync.side_effect = None
        sim.do_fetch("run-1")
        args = sim.rsync.call_args.args[0]
        self.assertIn("--exclude=raw/", args)
        with mock.patch.object(subprocess, "run", return_value=subprocess.CompletedProcess([], 4, "", "")):
            self.assertEqual(self.run_sim("wait", "123", "--timeout", "5")[0], 4)

    def test_uploads_are_shared_with_the_group(self):
        snippet = sim.share_with_group("/srv/sim/runs/r-1")
        self.assertIn("-type d -exec chmod 2775 {} +", snippet)
        self.assertIn("-type f -exec chmod ug+rw,o+r {} +", snippet)

    def test_after_a_parent_slurm_has_forgotten(self):
        replies = {"squeue": "", "sacct": "COMPLETED"}
        sim.ssh.side_effect = lambda cmd, **kw: subprocess.CompletedProcess(
            [], 0, replies[cmd.split()[0]], "")
        self.assertEqual(sim.after_flag("39"), "")
        replies["sacct"] = "FAILED"
        with self.assertRaises(sim.SimError):
            sim.after_flag("39")
        replies["squeue"] = "39 main x simagent R"
        self.assertEqual(sim.after_flag("39"), "--dependency=afterok:39 ")

    def test_hifi_script_is_requeueable(self):
        s = sim.sbatch_script("hifi-x", "geats", 5, "60G", False, ["python3", "a.py"], hifi=True)
        self.assertIn("#SBATCH --requeue", s)
        self.assertNotIn("--requeue", sim.sbatch_script("x", "geats", 5, "60G", False, ["python3", "a.py"]))


if __name__ == "__main__":
    unittest.main()

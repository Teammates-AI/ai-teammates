"""Offline guard for the public registry release workflow. Requires yq 4 and bash."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest


WORKFLOWS = Path(__file__).resolve().parents[1] / ".github" / "workflows"
RELEASE = "publish-mcp-registry.yml"
KEY = "${{ secrets.MCP_REGISTRY_PRIVATE_KEY }}"


def read_workflow(path):
    return json.loads(subprocess.check_output(["yq", "-o=json", "explode(.)", path]))


class RegistryReleaseTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.workflow = read_workflow(WORKFLOWS / RELEASE)
        cls.preflight = cls.workflow["jobs"]["preflight"]
        cls.publish = cls.workflow["jobs"]["publish"]

    def test_credentials_are_restricted_to_login_on_main(self):
        self.assertEqual(self.workflow["permissions"], {})
        self.assertEqual(set(self.workflow["jobs"]), {"preflight", "publish"})
        self.assertEqual(self.preflight["if"], "github.repository == 'Teammates-AI/ai-teammates' && github.ref == 'refs/heads/main'")
        self.assertEqual(self.publish["needs"], "preflight")
        self.assertEqual(self.publish["if"], "needs.preflight.outputs.missing == 'true'")
        self.assertEqual(self.publish["environment"], "mcp-registry")
        self.assertNotIn("environment", self.preflight)
        for job in (self.publish, self.preflight):
            self.assertNotIn("permissions", job)
            self.assertNotIn("uses", job)
            for step in job["steps"]:
                self.assertNotIn("uses", step)
                self.assertNotIn("continue-on-error", step)
        self.assertEqual(json.dumps(self.workflow).count("secrets."), 1)
        self.assertEqual(self.preflight["steps"], self.publish["steps"][:2])
        _, _, login, publish, cleanup, verify = self.publish["steps"]
        self.assertEqual(login["env"]["MCP_PRIVATE_KEY"], KEY)
        self.assertEqual(login["if"], "steps.check.outputs.missing == 'true'")
        self.assertEqual(login["if"], publish["if"])
        self.assertEqual(login["run"].splitlines()[-1], 'exec "$RUNNER_TEMP/mcp-publisher" login http --domain teammates.ai')
        self.assertEqual(publish["run"], '"$RUNNER_TEMP/mcp-publisher" publish server.json')
        self.assertEqual(cleanup["if"], "always()")
        self.assertEqual(verify["env"]["VERIFY_PUBLISHED"], "true")
        self.assertEqual(verify["run"], self.preflight["steps"][1]["run"])

    def test_other_workflows_use_pinned_actions_without_the_registry_key(self):
        for path in WORKFLOWS.glob("*.y*ml"):
            if path.name == RELEASE:
                continue
            self.assertNotIn("MCP_REGISTRY_PRIVATE_KEY", path.read_text())
            for job in read_workflow(path)["jobs"].values():
                for step in job.get("steps", []):
                    if "uses" in step:
                        self.assertRegex(step["uses"], r"@[0-9a-f]{40}$")
                    if step.get("uses", "").startswith("actions/checkout@"):
                        self.assertIs(step["with"]["persist-credentials"], False)

    def test_bad_download_is_rejected_before_extraction(self):
        # Run the workflow's actual installer with no network or secrets.
        script = self.publish["steps"][0]["run"]
        self.assertRegex(script, r"[0-9a-f]{64}  publisher\.tar\.gz")
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            for command, body in {
                "curl": 'echo wrong-bytes > "${!#}"',
                "tar": "touch extracted",
            }.items():
                (root / command).write_text("#!/bin/bash\n" + body + "\n")
                (root / command).chmod(0o700)
            env = dict(PATH=f"{temp}:{os.defpath}", RUNNER_TEMP=temp, GITHUB_WORKSPACE=temp, GITHUB_SHA="fixture")
            result = subprocess.run(["bash", "-ec", script], cwd=temp, env=env, capture_output=True, text=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("publisher.tar.gz: FAILED", result.stdout)
            self.assertFalse((root / "extracted").exists())


if __name__ == "__main__":
    unittest.main()

import subprocess
import tempfile
import unittest
from pathlib import Path

import publish


class PublishTests(unittest.TestCase):
    repository = "ecooorg/Aether_Lab"

    def test_canonical_agents_is_generated_from_sources(self):
        self.assertEqual(publish.read("AGENTS.md"), publish.agents_document("ecooorg/Aether"))

    def test_every_mirror_gets_only_its_own_project_rules(self):
        for repository in publish.manifest()["repositories"]:
            text = publish.agents_document(repository)
            self.assertEqual(text.count("\n## Project rules"), 1, repository)
            self.assertNotIn("{repository}", text)

    def test_the_workflow_starts_for_every_input_and_for_no_other_document(self):
        workflow = publish.read(".github/workflows/publish-mirrors.yml")
        for path in publish.inputs():
            self.assertTrue(f"- {path}\n" in workflow or f"- '{path}/**'" in workflow, path)
        self.assertNotIn("'docs/**'", workflow)

    def test_publish_then_check_and_checker_detect_drift(self):
        with tempfile.TemporaryDirectory() as temporary:
            target = Path(temporary)
            self.assertTrue(publish.write_mirror(self.repository, target))
            self.assertEqual(publish.write_mirror(self.repository, target), [])
            self.assertEqual(publish.differences(self.repository, target), [])
            checker = ["node", str(target / publish.CHECKER), str(target / "AGENTS.md")]
            self.assertEqual(subprocess.run(checker, capture_output=True).returncode, 0)
            for name in ("AGENTS.md", "docs/SELF_IMPROVEMENT_SYNC.md"):
                original = (target / name).read_bytes()
                (target / name).write_bytes(original.replace(b"the", b"thx", 1))
                self.assertTrue(publish.differences(self.repository, target), name)
                self.assertEqual(subprocess.run(checker, capture_output=True).returncode, 1, name)
                (target / name).write_bytes(original)


if __name__ == "__main__":
    unittest.main()

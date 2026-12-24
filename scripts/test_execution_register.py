import copy
import hashlib
import tempfile
import unittest
from pathlib import Path

from sync_execution_register import build_view, data_manifest_for_tree, status_counts, validate_register


class ExecutionRegisterTests(unittest.TestCase):
    def sample(self):
        items = [
            {
                "id": "ECO-EC-01",
                "projectId": "ECO·EC-01",
                "owner": "Aether",
                "projects": ["Aether", "Aether_Genesis", "Aether_Reverse", "Aether_Lab", "Aether-data"],
                "task": "Shared task",
                "status": "in_progress",
                "evidence": [],
                "depends_on": [],
                "initial_status_provenance": {"kind": "legacy_snapshot", "revalidated_by_current_intake_gate": False},
            },
            {
                "id": "GEN-G1-01",
                "projectId": "GEN·G1-01",
                "owner": "Aether_Genesis",
                "projects": ["Aether_Genesis"],
                "task": "Genesis task",
                "status": "completed",
                "evidence": [],
                "depends_on": [],
                "initial_status_provenance": {"kind": "legacy_snapshot", "revalidated_by_current_intake_gate": False},
            },
            {
                "id": "INF-AETHER-DATA",
                "projectId": "INF·ecooorg/Aether-data",
                "owner": "Aether-data",
                "projects": ["Aether-data"],
                "task": "Private archive responsibility",
                "status": "queued",
                "evidence": [],
                "depends_on": [],
                "initial_status_provenance": {"kind": "legacy_snapshot", "revalidated_by_current_intake_gate": False},
            },
        ]
        return {
            "schemaVersion": "aether-execution-register@1",
            "registerVersion": "1.0.0",
            "canonical": {"repository": "ecooorg/Aether", "path": "AETHER_EXECUTION_REGISTER.json"},
            "statuses": {
                "queued": "Queued",
                "in_progress": "In progress",
                "blocked": "Blocked",
                "review_required": "Review required",
                "completed": "Completed",
            },
            "projects": {},
            "counts": status_counts(items),
            "items": items,
            "intakeReceipts": [],
            "processedUpdates": [],
            "title": "Test",
            "snapshotDate": "2026-12-23",
        }

    def test_valid_register(self):
        validate_register(self.sample())

    def test_duplicate_task_id_rejected(self):
        register = self.sample()
        register["items"].append(copy.deepcopy(register["items"][0]))
        register["counts"] = status_counts(register["items"])
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            validate_register(register)

    def test_status_counts_include_zero_states(self):
        counts = status_counts(self.sample()["items"])
        self.assertEqual(counts, {
            "queued": 1, "in_progress": 1, "blocked": 0,
            "review_required": 0, "completed": 1, "total": 3,
        })

    def test_genesis_view_contains_shared_and_owned_tasks(self):
        view = build_view(self.sample(), "ecooorg/Aether_Genesis", "a" * 40)
        self.assertEqual([item["id"] for item in view["items"]], ["ECO-EC-01", "GEN-G1-01"])
        self.assertEqual(view["canonicalRevision"], "a" * 40)

    def test_private_data_view_contains_only_data_owned_task(self):
        view = build_view(self.sample(), "ecooorg/Aether-data", "b" * 40)
        self.assertEqual([item["id"] for item in view["items"]], ["INF-AETHER-DATA"])
        self.assertEqual(view["viewScope"], "private-operational-summary")

    def test_data_manifest_refresh_counts_new_view_without_reading_jsonl(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            (root / "EXECUTION_REGISTER_VIEW.json").write_text("{}", encoding="utf-8")
            (root / "chat").mkdir()
            (root / "chat" / "messages.jsonl").write_text('{"private":"payload"}\n', encoding="utf-8")
            listing = hashlib.sha256()
            listing.update(b"EXECUTION_REGISTER_VIEW.json 2\n")
            listing.update(f"chat/messages.jsonl {(root / 'chat' / 'messages.jsonl').stat().st_size}\n".encode())
            stored = {
                "schema": "ecooorg.data-manifest/1",
                "depth": 1,
                "exclude": [],
                "total": {"files": 1, "bytes": 24, "jsonl_rows": 1},
                "listing_sha256": "old",
                "groups": {"chat": {"files": 1, "bytes": 24, "jsonl_rows": 1}},
            }
            actual = data_manifest_for_tree(root, stored)
            self.assertEqual(actual["total"]["files"], 2)
            self.assertEqual(actual["total"]["jsonl_rows"], 1)
            self.assertEqual(actual["groups"]["chat"]["jsonl_rows"], 1)
            self.assertEqual(actual["listing_sha256"], listing.hexdigest())


if __name__ == "__main__":
    unittest.main()

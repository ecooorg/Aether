from __future__ import annotations

import unittest

from scripts.siie.target_matrix import (
    MatrixError, expand_package, materialize_lane_package, matrix_digest,
)


class FourLaneMatrixTests(unittest.TestCase):
    def package(self):
        return {
            "manifest": {"package_id": "SIIE-TEST-001"},
            "items": [
                {"id": "SI-001", "target": "both", "title": "cross-cutting"},
                {"id": "SI-002", "target": "genesis", "title": "Genesis-specific"},
                {"id": "SI-003", "target": "reverse", "title": "Reverse-specific"},
            ],
        }

    def test_same_package_expands_into_four_executor_target_lanes(self):
        rows = expand_package(self.package())
        self.assertEqual(len(rows), 8)
        self.assertEqual(
            {(r["executor"], r["twin"]) for r in rows},
            {
                ("genesis", "twin_genesis"), ("genesis", "twin_revers"),
                ("reverse", "twin_genesis"), ("reverse", "twin_revers"),
            },
        )
        both = [r for r in rows if r["task_id"] == "SI-001"]
        self.assertEqual(len(both), 4)

    def test_target_specific_tasks_reach_the_matching_twin_for_both_executors(self):
        rows = expand_package(self.package())
        genesis = [r for r in rows if r["task_id"] == "SI-002"]
        reverse = [r for r in rows if r["task_id"] == "SI-003"]
        self.assertEqual({r["twin"] for r in genesis}, {"twin_genesis"})
        self.assertEqual({r["twin"] for r in reverse}, {"twin_revers"})
        self.assertEqual({r["executor"] for r in genesis}, {"genesis", "reverse"})
        self.assertEqual({r["executor"] for r in reverse}, {"genesis", "reverse"})

    def test_lane_package_is_one_task_with_explicit_executor_and_twin(self):
        package = self.package()
        row = next(
            r for r in expand_package(package)
            if r["task_id"] == "SI-001" and r["executor"] == "genesis"
            and r["twin"] == "twin_revers"
        )
        lane_package = materialize_lane_package(package, row)
        self.assertEqual(len(lane_package["items"]), 1)
        self.assertEqual(lane_package["items"][0]["id"], row["execution_id"])
        self.assertEqual(lane_package["items"][0]["source_task_id"], "SI-001")
        self.assertEqual(lane_package["items"][0]["target"], "reverse")
        self.assertEqual(lane_package["lane"]["executor"], "genesis")

    def test_execution_ids_are_unique_and_deterministic(self):
        first = expand_package(self.package())
        second = expand_package(self.package())
        self.assertEqual([r["execution_id"] for r in first], [r["execution_id"] for r in second])
        self.assertEqual(len({r["execution_id"] for r in first}), len(first))
        self.assertEqual(matrix_digest(first), matrix_digest(second))

    def test_every_lane_is_non_promoting_and_twin_only(self):
        for row in expand_package(self.package()):
            self.assertFalse(row["candidate_execution_allowed"])
            self.assertFalse(row["promotion_allowed"])
            self.assertFalse(row["live_source_write_allowed"])
            self.assertTrue(row["independent_lab_evaluation_required"])

    def test_duplicate_task_ids_fail_closed(self):
        package = self.package()
        package["items"].append(dict(package["items"][0]))
        with self.assertRaises(MatrixError):
            expand_package(package)

    def test_unknown_target_fails_closed(self):
        package = self.package()
        package["items"][0]["target"] = "live"
        with self.assertRaises(MatrixError):
            expand_package(package)


if __name__ == "__main__":
    unittest.main()

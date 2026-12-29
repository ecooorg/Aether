import json
import tempfile
import unittest
from pathlib import Path

import scoreboard


def life(name, arm, seed, rights, false=1, world="sequences", failed=None):
    right = rights[-1]
    exams = [{"right": r, "false": false} for r in rights]
    measures = None if failed else {"right": right, "value_of_memory": right - rights[0], "false_share": false / max(1, right + false)}
    return {"world": world, "participant": name, "arm": arm, "seed": seed, "life": 900.0, "exams": exams, "failed": failed, "measures": measures}


class ScoreboardTest(unittest.TestCase):
    def build(self, lives, label="round-1-77", old=None):
        with tempfile.TemporaryDirectory() as folder:
            place = Path(folder) / "lab" / "tournament" / label
            place.mkdir(parents=True)
            (place / "outcome.json").write_text(json.dumps(lives), encoding="utf-8")
            return scoreboard.build(Path(folder), old, "2026-12-28T12:00:00Z")

    def lives(self, **change):
        full = [life("laws", "full", s, [2, 50, 90, 150, 200 + s], **change) for s in (1, 2, 3)]
        return full + [life("laws", "without", s, [2, 10, 20, 30, 40]) for s in (1, 2, 3)]

    def test_a_prototype_that_proved_itself(self):
        made = self.build(self.lives())
        row = made["rounds"][0]["rows"][0]
        self.assertTrue(row["stays"])
        self.assertEqual((row["right"][-1], row["without"], row["seeds"]), (202, 40, 3))
        self.assertEqual(made["points"][-1]["right"], 202)
        self.assertEqual((made["rounds"][0]["label"], made["rounds"][0]["run"]), ("round-1", 77))

    def test_one_seed_that_does_not_need_the_idea_is_enough_to_go_out(self):
        lives = self.lives()
        lives[-1] = life("laws", "without", 3, [2, 10, 20, 30, 400])
        self.assertFalse(self.build(lives)["rounds"][0]["rows"][0]["stays"])

    def test_too_many_false_answers_are_neither_kept_nor_a_record(self):
        made = self.build(self.lives(false=150))
        self.assertFalse(made["rounds"][0]["rows"][0]["stays"])
        self.assertEqual(made["points"][-1]["who"], "champion")

    def test_a_failed_life_is_shown_and_does_not_count(self):
        lives = self.lives()
        lives[0] = life("laws", "full", 1, [0], failed="crash")
        row = self.build(lives)["rounds"][0]["rows"][0]
        self.assertEqual((row["seeds"], row["failed"]), (2, 1))
        self.assertEqual(self.build(lives)["points"][-1]["who"], "champion")

    def test_repeated_lives_of_a_participant_replace_the_first_ones(self):
        first = [life("repair", "full", 1, [0], failed="crash"), *self.lives()]
        again = [life("repair", "full", s, [2, 20, 30, 40, 50]) for s in (1, 2, 3)]
        with tempfile.TemporaryDirectory() as folder:
            for label, lives in (("round-1-77", first), ("round-1-again-78", again)):
                place = Path(folder) / "lab" / "tournament" / label
                place.mkdir(parents=True)
                (place / "outcome.json").write_text(json.dumps(lives), encoding="utf-8")
            made = scoreboard.build(Path(folder), None, "2026-12-28T12:00:00Z")
        self.assertEqual([r["label"] for r in made["rounds"]], ["round-1"])
        rows = {r["name"]: r for r in made["rounds"][0]["rows"]}
        self.assertEqual((rows["repair"]["failed"], rows["repair"]["right"][-1], rows["laws"]["seeds"]), (0, 50, 3))

    def test_a_prototype_of_the_line_beside_is_shown_with_its_round(self):
        beside = [life("compose", arm, s, [2, 3, 4, 5, 6]) for arm in ("full", "without") for s in (1, 2, 3)]
        with tempfile.TemporaryDirectory() as folder:
            for label, lives in (("round-1-77", self.lives()), ("round-1-plus-1-79", beside)):
                place = Path(folder) / "lab" / "tournament" / label
                place.mkdir(parents=True)
                (place / "outcome.json").write_text(json.dumps(lives), encoding="utf-8")
            made = scoreboard.build(Path(folder), None, "2026-12-28T12:00:00Z")
        self.assertEqual([r["label"] for r in made["rounds"]], ["round-1"])
        self.assertEqual({r["name"] for r in made["rounds"][0]["rows"]}, {"compose", "laws"})

    def test_a_run_started_again_under_the_same_name_replaces_the_stopped_one(self):
        with tempfile.TemporaryDirectory() as folder:
            for label, lives in (("round-1-70", [life("laws", "full", 1, [0], failed="stopped")]), ("round-1-77", self.lives())):
                place = Path(folder) / "lab" / "tournament" / label
                place.mkdir(parents=True)
                (place / "outcome.json").write_text(json.dumps(lives), encoding="utf-8")
            made = scoreboard.build(Path(folder), None, "2026-12-28T12:00:00Z")
        self.assertEqual([r["run"] for r in made["rounds"]], [77])

    def test_trials_are_left_out_and_the_time_of_a_round_stays(self):
        self.assertEqual(self.build(self.lives(), label="trial-5")["rounds"], [])
        old = {"rounds": [{"run": 77, "at": "2026-12-01T00:00:00Z"}]}
        self.assertEqual(self.build(self.lives(), old=old)["rounds"][0]["at"], "2026-12-01T00:00:00Z")


if __name__ == "__main__":
    unittest.main()


def test_research_lists_every_run_newest_first_and_a_relay_once(tmp_path: Path) -> None:
    def life(name: str, arm: str, right: int) -> dict:
        return {"participant": name, "world": "blocks", "arm": arm, "seed": 1, "failed": None,
                "measures": {"right": right, "false_share": 0.0}}

    def put(folder: str, rows: list[dict]) -> Path:
        path = tmp_path / folder / "outcome.json"
        path.parent.mkdir()
        path.write_text(json.dumps(rows), encoding="utf-8")
        return path

    folders = [put("probe-plus-1-10", [life("handbook", "full", 9), life("handbook", "without", 5)]),
               put("relay-goals-link1-20", [life("seeker", "full", 3)]),
               put("relay-goals-link2-30", [life("seeker", "full", 4)])]
    made = scoreboard.research(folders, {}, "2026-12-29T00:00:00Z")
    assert [(e["label"], e.get("link"), e["lines"][0]["verdict"]) for e in made] == [
        ("relay-goals", 2, "measured"), ("probe-plus-1", None, "helps")]

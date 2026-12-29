import json
import unittest

import render_execution_register as register
import state


class OneSourceTests(unittest.TestCase):
    """The plan's state has one source, AETHER_PROGRESS.json; what is made from it must agree with it."""

    def test_the_register_is_made_from_the_plan(self):
        progress = state.read("AETHER_PROGRESS.json")
        text = register.render(progress)
        self.assertEqual(register.MADE.read_text(encoding="utf-8"), text)
        for step in [*progress["steps"], *progress["ahead"]]:
            self.assertIn(f"**{step['id']}** ", text)

    def test_the_live_state_repeats_the_plan_and_the_marks(self):
        made = state.of_the_plan()
        progress = state.read("AETHER_PROGRESS.json")
        self.assertEqual(made["plan_updated"], progress["updated"])
        self.assertEqual({s["id"] for s in made["steps_open"]}, {s["id"] for s in progress["steps"] if s["state"] in ("now", "next", "later")})
        self.assertTrue(made["goals_held"])

    def test_the_plan_names_the_stages_and_no_document_repeats_their_state(self):
        plan = state.ROOT.joinpath("docs/DEVELOPMENT_PLAN.md").read_text(encoding="utf-8")
        for stage in state.read("AETHER_PROGRESS.json")["overview"]:
            self.assertIn(f"\n| {stage['phase']} | ", plan)
        self.assertNotIn("| State |", plan)

    def test_the_handover_says_where_the_plan_stands(self):
        text = state.HANDOVER.read_text(encoding="utf-8")
        self.assertEqual((text.count(state.BEGIN), text.count(state.END)), (1, 1))
        made = {**state.of_the_plan(), "island_runs": []}
        again = state.handed_over(text, made)
        for step in made["steps_open"]:
            self.assertIn(f"| {step['id']} ", again)
            self.assertTrue(step.get("how"), f"{step['id']}: a new conversation is not told how to go on")
        self.assertEqual(state.handed_over(again, made), again)

    def test_retired_second_sources_do_not_return(self):
        for name in ("AETHER_DEVELOPMENT_ROADMAP.md", "AETHER_EXECUTION_REGISTER.json", "control-center/board.json",
                     "control-center/ui/execution-register.json", "docs/EXECUTION_ARCHITECTURE.md"):
            self.assertFalse((state.ROOT / name).exists(), name)
        json.loads((state.ROOT / "AETHER_STATE.json").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()

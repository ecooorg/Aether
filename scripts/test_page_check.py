import calendar
import time
import unittest

from page_check import differences

TRUTH = {"aether": "a" * 40, "lab": "b" * 40, "passport": {"core": "New", "learner": "new"}, "page_code": ["c" * 40, "a" * 40]}


def page(**changed) -> dict:
    return {"commit": "c" * 40, "sources": {"aether": "a" * 40, "lab": "b" * 40}, "agent": {"name": "New", "learner": "new"},
            "shown": {"name": "New", "learner": "new", "from": "replacement"}, "tick_at": "2027-01-02T10:00:00.000Z", "trouble": None, **changed}


class PageCheckTests(unittest.TestCase):
    """The check from outside must notice each way in which the page was wrong before."""

    def test_a_page_that_is_right_passes(self):
        self.assertEqual(differences(page(), TRUTH), [])

    def test_an_old_agent_old_numbers_old_sources_and_old_code_are_noticed(self):
        old = {"name": "Old", "learner": "old", "from": "daily"}
        self.assertEqual(len(differences(page(agent=old, shown=old), TRUTH)), 2)
        self.assertEqual(len(differences(page(shown=old), TRUTH)), 1)
        self.assertEqual(len(differences(page(shown={"name": "New", "learner": "new", "from": None}), TRUTH)), 1)
        self.assertEqual(len(differences(page(sources={"aether": "a" * 40, "lab": "0" * 40}), TRUTH)), 1)
        self.assertEqual(len(differences(page(commit="0" * 40), TRUTH)), 1)
        self.assertEqual(len(differences(page(trouble="x: 503"), TRUTH)), 1)
        self.assertGreaterEqual(len(differences({"ok": True}, TRUTH)), 4)

    def test_a_silent_scheduler_is_noticed(self):
        at = calendar.timegm(time.strptime("2027-01-02T10:00:00", "%Y-%m-%dT%H:%M:%S"))
        self.assertEqual(differences(page(), TRUTH, at + 600), [])
        self.assertEqual(len(differences(page(), TRUTH, at + 3600)), 1)


if __name__ == "__main__":
    unittest.main()

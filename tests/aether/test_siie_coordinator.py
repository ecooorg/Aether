from __future__ import annotations

import hashlib
import hmac
import json
import tempfile
import unittest
from pathlib import Path

from scripts.siie.coordinator import (
    EventError, canonical_event, register,
)


class CoordinatorTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.secret = "test-only-secret"
        self.policy = self.root / "policy.json"
        self.ledger = self.root / "events.jsonl"
        self.policy.write_text(json.dumps({
            "schema": "siie-policy@1", "research_enabled": False,
            "qualified_models": [],
        }), encoding="utf-8")
        self.event = {
            "schema": "siie-access-event@1",
            "event_id": "evt-test-00000001",
            "session_id": "session-test-0001",
            "occurred_at": "2025-01-01T10:00:00+00:00",
            "actor": "integration-test",
            "model": {"provider": "example", "id": "strong-model"},
            "capability_tier": "strong",
            "access_scope": "read",
            "repositories": {"ecooorg/Aether": "a" * 40, "ecooorg/Aether-data": "b" * 40},
        }
        self.event["signature"] = hmac.new(
            self.secret.encode(), canonical_event(self.event), hashlib.sha256
        ).hexdigest()

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def test_registers_as_deferred_until_profile_qualified(self) -> None:
        result = register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)
        self.assertEqual(result["status"], "deferred")
        record = json.loads(self.ledger.read_text().strip())
        self.assertEqual(record["reason"], "no_matching_qualified_strong_model_profile")

    def test_qualified_model_stays_deferred_without_research_adapter(self) -> None:
        self.policy.write_text(json.dumps({
            "schema": "siie-policy@1",
            "research_enabled": True,
            "research_adapter_ready": False,
            "qualified_models": [{
                "provider": "example", "id": "strong-model",
                "capability_tier": "strong", "enabled": True,
            }],
        }), encoding="utf-8")
        result = register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)
        self.assertEqual(result["status"], "deferred")
        self.assertEqual(result["reason"], "strong_model_research_adapter_not_implemented")

    def test_duplicate_event_is_idempotent(self) -> None:
        first = register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)
        second = register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)
        self.assertEqual(first["status"], "deferred")
        self.assertEqual(second["status"], "duplicate")
        self.assertEqual(len(self.ledger.read_text().splitlines()), 1)

    def test_invalid_signature_fails_closed(self) -> None:
        self.event["signature"] = "0" * 64
        with self.assertRaises(EventError):
            register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)

    def test_event_id_cannot_be_reused_for_different_payload(self) -> None:
        register(self.event, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)
        changed = dict(self.event)
        changed["actor"] = "different-actor"
        changed["signature"] = hmac.new(
            self.secret.encode(), canonical_event(changed), hashlib.sha256
        ).hexdigest()
        with self.assertRaises(EventError):
            register(changed, secret=self.secret, policy_path=self.policy, ledger_path=self.ledger)


if __name__ == "__main__":
    unittest.main()

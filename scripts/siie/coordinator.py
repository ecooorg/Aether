#!/usr/bin/env python3
"""Validate and persist signed SIIE repository-access events.

This component records trustworthy access events only. It does not infer access
from file reads, call a model provider, create packages, or modify agent trees.
"""
from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCHEMA = "siie-access-event@1"
SHA_RE = re.compile(r"^[0-9a-f]{40}$")
ID_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:-]{7,127}$")
ALLOWED_REPOSITORIES = {
    "ecooorg/Aether",
    "ecooorg/Aether_Genesis",
    "ecooorg/Aether_Reverse",
    "ecooorg/Aether_Lab",
    "ecooorg/Aether-data",
}
TERMINAL = {"deferred", "failed_closed", "cancelled"}


class EventError(ValueError):
    """An event is malformed, unauthenticated, or not eligible."""


def canonical_event(event: dict[str, Any]) -> bytes:
    unsigned = {key: value for key, value in event.items() if key != "signature"}
    return json.dumps(
        unsigned, sort_keys=True, separators=(",", ":"), ensure_ascii=False
    ).encode("utf-8")


def verify_signature(event: dict[str, Any], secret: str) -> None:
    signature = event.get("signature")
    if not isinstance(signature, str) or not re.fullmatch(r"[0-9a-f]{64}", signature):
        raise EventError("missing_or_malformed_signature")
    expected = hmac.new(secret.encode("utf-8"), canonical_event(event), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(signature, expected):
        raise EventError("signature_verification_failed")


def validate_event(event: Any) -> dict[str, Any]:
    if not isinstance(event, dict):
        raise EventError("event_must_be_object")
    required = {
        "schema", "event_id", "session_id", "occurred_at", "actor",
        "model", "capability_tier", "access_scope", "repositories", "signature",
    }
    if not required.issubset(event):
        raise EventError("missing_required_fields")
    if event["schema"] != SCHEMA:
        raise EventError("unsupported_schema")
    if not isinstance(event["event_id"], str) or not ID_RE.fullmatch(event["event_id"]):
        raise EventError("invalid_event_id")
    if not isinstance(event["session_id"], str) or not ID_RE.fullmatch(event["session_id"]):
        raise EventError("invalid_session_id")
    if not isinstance(event["actor"], str) or not event["actor"].strip() or len(event["actor"]) > 200:
        raise EventError("invalid_actor")
    model = event["model"]
    if not isinstance(model, dict) or not isinstance(model.get("provider"), str) or not isinstance(model.get("id"), str):
        raise EventError("invalid_model_identity")
    if len(model["provider"]) > 100 or len(model["id"]) > 200:
        raise EventError("model_identity_too_long")
    if not isinstance(event["capability_tier"], str) or event["capability_tier"] not in {"strong", "frontier"}:
        raise EventError("unsupported_capability_tier")
    if not isinstance(event["access_scope"], str) or event["access_scope"] not in {"read", "read_write"}:
        raise EventError("unsupported_access_scope")
    try:
        timestamp = datetime.fromisoformat(str(event["occurred_at"]).replace("Z", "+00:00"))
    except ValueError as exc:
        raise EventError("invalid_occurred_at") from exc
    if timestamp.tzinfo is None:
        raise EventError("occurred_at_must_be_timezone_aware")
    repos = event["repositories"]
    if not isinstance(repos, dict) or not repos:
        raise EventError("repositories_must_be_nonempty_object")
    if set(repos) - ALLOWED_REPOSITORIES:
        raise EventError("repository_not_allowlisted")
    if any(not isinstance(sha, str) or not SHA_RE.fullmatch(sha) for sha in repos.values()):
        raise EventError("repository_head_must_be_exact_40_char_sha")
    # Reject timestamps more than 15 minutes in the future; old events remain
    # admissible for replay recovery and are deduplicated by event_id.
    now = datetime.now(timezone.utc)
    if timestamp.astimezone(timezone.utc).timestamp() > now.timestamp() + 900:
        raise EventError("event_timestamp_in_future")
    return event


def load_policy(path: Path) -> dict[str, Any]:
    try:
        policy = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise EventError("policy_unavailable_or_invalid") from exc
    if policy.get("schema") != "siie-policy@1":
        raise EventError("unsupported_policy_schema")
    qualified = policy.get("qualified_models", [])
    if not isinstance(qualified, list) or any(not isinstance(x, dict) for x in qualified):
        raise EventError("invalid_qualified_models")
    return policy


def register(event: dict[str, Any], *, secret: str, policy_path: Path, ledger_path: Path) -> dict[str, Any]:
    if not secret:
        raise EventError("SIIE_EVENT_HMAC_SECRET_not_configured")
    validate_event(event)
    verify_signature(event, secret)
    policy = load_policy(policy_path)
    model = event["model"]
    qualified = any(
        row.get("provider") == model["provider"]
        and row.get("id") == model["id"]
        and row.get("capability_tier") == event["capability_tier"]
        and row.get("enabled") is True
        for row in policy["qualified_models"]
    )
    adapter_ready = policy.get("research_adapter_ready") is True
    status = (
        "queued"
        if qualified and policy.get("research_enabled") is True and adapter_ready
        else "deferred"
    )
    if status == "queued":
        reason = ""
    elif not qualified:
        reason = "no_matching_qualified_strong_model_profile"
    elif not adapter_ready:
        reason = "strong_model_research_adapter_not_implemented"
    else:
        reason = "research_disabled_by_policy"
    ledger_path.parent.mkdir(parents=True, exist_ok=True)
    existing: dict[str, dict[str, Any]] = {}
    if ledger_path.exists():
        for line in ledger_path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            existing[row["event_id"]] = row
    if event["event_id"] in existing:
        prior = existing[event["event_id"]]
        if prior.get("event_sha256") != hashlib.sha256(canonical_event(event)).hexdigest():
            raise EventError("event_id_reused_with_different_payload")
        return {"status": "duplicate", "event_id": event["event_id"], "prior_status": prior["status"]}
    row = {
        "schema": "siie-event-record@1",
        "event_id": event["event_id"],
        "session_id": event["session_id"],
        "occurred_at": event["occurred_at"],
        "registered_at": datetime.now(timezone.utc).isoformat(),
        "model": model,
        "capability_tier": event["capability_tier"],
        "repositories": event["repositories"],
        "event_sha256": hashlib.sha256(canonical_event(event)).hexdigest(),
        "status": status,
        "reason": reason,
        "research_run_id": None,
        "package_ids": [],
    }
    with ledger_path.open("a", encoding="utf-8") as stream:
        stream.write(json.dumps(row, sort_keys=True, ensure_ascii=False) + "\n")
    return {"status": status, "event_id": event["event_id"], "reason": reason}


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--event", type=Path, required=True)
    parser.add_argument("--policy", type=Path, default=Path("config/siie-policy.json"))
    parser.add_argument("--ledger", type=Path, default=Path("state/siie/events.jsonl"))
    args = parser.parse_args(argv)
    try:
        event = json.loads(args.event.read_text(encoding="utf-8"))
        result = register(
            event, secret=os.environ.get("SIIE_EVENT_HMAC_SECRET", ""),
            policy_path=args.policy, ledger_path=args.ledger,
        )
    except (OSError, json.JSONDecodeError, EventError) as exc:
        print(json.dumps({"status": "failed_closed", "reason": str(exc)}, sort_keys=True))
        return 2
    print(json.dumps(result, sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())

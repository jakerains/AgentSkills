# Robust verification

Read this during phase 5 of `SKILL.md`. Get user approval before installing tools, pointing a QA agent at a shared environment, or adding CI jobs.

## Contents

- [QA agent against staging](#qa-agent-against-staging)
- [Property testing](#property-testing)
- [TLA+ model checking](#tla-model-checking)
- [Verified languages](#verified-languages)

## QA agent against staging

Give a computer-use agent a predictable environment, isolated accounts, and a written flow list. The agent clicks the same paths an engineer would, captures evidence, and reports or rolls back.

### Environment

- Staging database the team is willing to let an agent navigate
- Auth that can sign in as isolated test accounts
- Browser or computer-use tools that can screenshot and, when available, record
- Mocks or test-mode credentials for third parties (payments, email, chat)

Never point the agent at production data without explicit user approval.

Warp Factories is one optional harness for computer use and cloud sandboxing. Any agent with a browser and a staging URL can run this loop.

### Flows script

Write `QA_FLOWS.md` (or add a section to the repo's agent instructions) with the funnels from the audit:

```markdown
# QA flows

Environment: staging
Base URL: https://staging.example.com
Account: qa-agent@example.com (test account only)

## Signup
1. Open /signup
2. Create an account with the test inbox
3. Confirm the welcome or verify-email state
Evidence: screenshot of the post-submit page

## Pricing
1. Open /pricing
2. Confirm plan names and CTA destinations
Evidence: screenshot of the plan grid

## Checkout
1. Start checkout for the lowest paid plan
2. Use the payment provider's test card
3. Confirm the success state and that no live charge occurred
Evidence: screenshot of the receipt or success page
```

### Pre-merge and post-merge

- Pre-merge: local or preview environment with mocks is enough for UI and business-logic checks. Attach screenshots to the PR.
- Post-merge: run the same flows against live staging when logins and real integrations matter.
- On a show-stopper: open a report, and if the team allows it, a revert PR. Do not hot-patch production from the QA agent.

### Evidence the PR must include

- Flows attempted
- Pass/fail per flow
- Screenshot or recording paths
- Environment (local mock, preview, or staging)
- Rollback or follow-up if anything failed

## Property testing

Property tests state a rule that must hold for any input, then sample many inputs. Start with serializers, parsers, money math, and permission checks.

### fast-check (JS/TS)

After approval: `npm i -D fast-check`

Round-trip example modeled on the source article's Markdown serializer property. Adapt the functions to the real module.

```ts
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { htmlToMarkdown, markdownToHtml } from "../src/markdown";

describe("markdown round trip", () => {
  it("preserves content across Markdown -> HTML -> Markdown", () => {
    fc.assert(
      fc.property(fc.string({ maxLength: 200 }), (doc) => {
        const roundTrip = htmlToMarkdown(markdownToHtml(doc));
        expect(htmlToMarkdown(markdownToHtml(roundTrip))).toBe(roundTrip);
      }),
      { numRuns: 5000 },
    );
  });
});
```

The source article reports that a 5000-document run against one Markdown editor uncovered 8 edge cases, including a paragraph that started with a single `#`. Record this repo's failing seeds; do not copy that count as a result.

When a property fails, keep the seed and the shrunk counterexample in the test file or the PR report.

### Hypothesis (Python)

```python
from hypothesis import given, strategies as st

from app.markdown import html_to_markdown, markdown_to_html

@given(st.text(max_size=200))
def test_markdown_round_trip(doc: str) -> None:
    once = html_to_markdown(markdown_to_html(doc))
    twice = html_to_markdown(markdown_to_html(once))
    assert twice == once
```

Run with `pytest`. Hypothesis prints a failing example and a seed you can replay.

### Go native fuzzing

```go
func FuzzMarkdownRoundTrip(f *testing.F) {
    f.Add("# hello")
    f.Add("plain paragraph")
    f.Fuzz(func(t *testing.T, doc string) {
        once := HTMLToMarkdown(MarkdownToHTML(doc))
        twice := HTMLToMarkdown(MarkdownToHTML(once))
        if twice != once {
            t.Fatalf("round trip drifted: %q -> %q", once, twice)
        }
    })
}
```

```bash
go test -fuzz=FuzzMarkdownRoundTrip -fuzztime=30s
```

Commit the corpus under `testdata/fuzz/` when a crash or invariant break is found. Re-run the failing input with `go test -run=FuzzMarkdownRoundTrip/<hash>`.

## TLA+ model checking

Use TLA+ when the backend is mission-critical and the bug class is concurrent sequences: sync, locks, payments, queues. Skip it for CRUD apps with no shared mutable state.

Model checkers explore a bounded state graph. They prove the invariants you wrote, inside the bounds you set. They do not prove the production code unless you keep the spec in sync. The source article notes this drift risk and mentions TLA-ts as one experimental way to close it for TypeScript.

The source article's small-scope note: almost any concurrency bug shows up with 2-3 clients interacting at once. Start there.

### Tiny spec sketch

This sketch follows the source article's sync example. Invariant: syncing a note must not silently overwrite an unseen edit from another device; keep both versions in a conflict file.

Save as `Sync.tla`:

```tla
---- MODULE Sync ----
EXTENDS Naturals, FiniteSets

CONSTANTS Clients

VARIABLES server, local, conflicts

Vars == <<server, local, conflicts>>

Init ==
  /\ server = [content |-> "", version |-> 0]
  /\ local = [c \in Clients |-> [content |-> "", version |-> 0, dirty |-> FALSE]]
  /\ conflicts = {}

Edit(c) ==
  /\ local' = [local EXCEPT ![c].content = @ \o "+", ![c].dirty = TRUE]
  /\ UNCHANGED <<server, conflicts>>

SyncRead(c) ==
  /\ local[c].dirty = FALSE
  /\ local' = [local EXCEPT ![c].content = server.content, ![c].version = server.version]
  /\ UNCHANGED <<server, conflicts>>

SyncWrite(c) ==
  /\ local[c].dirty = TRUE
  /\ IF local[c].version = server.version
       THEN /\ server' = [content |-> local[c].content, version |-> server.version + 1]
            /\ local' = [local EXCEPT ![c].dirty = FALSE, ![c].version = server.version + 1]
            /\ UNCHANGED conflicts
       ELSE /\ conflicts' = conflicts \cup {local[c].content}
            /\ local' = [local EXCEPT ![c].dirty = FALSE]
            /\ UNCHANGED server

Next ==
  \E c \in Clients: Edit(c) \/ SyncRead(c) \/ SyncWrite(c)

Spec == Init /\ [][Next]_Vars

\* A finished client is either on the server content or preserved as a conflict.
NoSilentOverwrite ==
  \A c \in Clients:
    ~local[c].dirty =>
      \/ local[c].content = server.content
      \/ local[c].content \in conflicts
====
```

This sketch is a teaching model, not a drop-in spec for a real sync engine. Tighten the invariant to the product's actual conflict rule before treating a TLC pass as evidence.

`Sync.cfg`:

```text
SPECIFICATION Spec
CONSTANTS
  Clients = {c1, c2, c3}
INVARIANT NoSilentOverwrite
```

Run TLC (requires a Java runtime and `tla2tools.jar`):

```bash
java -jar tla2tools.jar -config Sync.cfg Sync.tla
```

If TLC finds a counterexample, save the trace, map it to a production sequence, and add a regression test for that sequence. The source article reports TLC exploring 46,826 states on one real sync-service model. That number belongs to that model.

Drawbacks to state in the PR:

- The spec can drift from production code
- The checker only guards the invariants you wrote

## Verified languages

Bend and Rattle (and similar proof-oriented languages such as Blood, as named in the source article) aim to check laws or proofs across all inputs. The source article treats full-scale migration as premature and expects teams to investigate these languages later.

Watch them. Do not recommend migrating a production codebase to Bend, Rattle, or similar languages as part of this skill. Prefer property tests and, for mission-critical concurrency, a TLA+ model of the current system.

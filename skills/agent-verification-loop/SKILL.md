---
name: agent-verification-loop
description: "Use when setting up or fixing testing for a repo agents work in, or when asked to \"fix my agent's verification loop\". Triggers: flaky, slow, or untrustworthy test suites; deleting implementation-coupled tests; adding Playwright E2E on critical funnels; Jest to Vitest migration; faster linting (eslint --cache, Oxlint, Biome); CI parallelization and speed; QA agents against staging; property-based testing (fast-check, Hypothesis, Go fuzzing); TLA+ model checking for race conditions; making agent PRs trustworthy to merge."
metadata:
  author: "Jake Rains (adapted from Ben Holmes, @BHolmesDev)"
  version: "1.0.0"
  source: "https://x.com/BHolmesDev/status/2138010573598032078"
---

# Agent verification loop

Audit a repository's tests, linting, type checks, CI, QA, property testing, and formal methods. Then execute a phased plan that makes those checks lean, fast, and robust enough that agent-written changes can be trusted at code review.

Adapted from Ben Holmes (@BHolmesDev), "It's time to fix your agent's verification loop" ([source](https://x.com/BHolmesDev/status/2138010573598032078)). Keep the workflow tool-agnostic. Use JS/TS as the primary worked example. Apply the Python and Go equivalents when the repo uses those stacks. Treat vendor products (Warp Factories, Matt Pocock's /tdd skill) as optional examples.

Resolve relative paths against this skill's directory.

## 0. Principles

- Agents copy the test patterns they see. Noisy, implementation-coupled tests spread into later PRs.
- Verification is the review bottleneck. A line such as "ran N tests, 100% passing" is rarely enough to merge.
- Test behavior, not implementation. Prefer user-visible outcomes and public APIs.
- Checks must be cheap enough to run every agent turn. Slow suites get skipped, and skipped checks cannot support a merge.

## 1. Audit (read-only first)

Do not delete tests, change CI, or install dependencies during the audit.

Copy `assets/VERIFICATION_AUDIT.template.md` to `VERIFICATION_AUDIT.md` in the target repo, or to the working directory the user named. Fill it as you go. Record the exact commands you ran.

Inventory:

1. Test runner(s) and scripts (`package.json`, `pyproject.toml`, `go.mod`, Makefile, CI YAML).
2. Test counts and runtime.
3. Lint and typecheck time, cold and cached.
4. CI wall-clock and parallelism.
5. E2E coverage of critical funnels (signup, pricing, checkout, onboarding, or the product's equivalents).
6. Implementation-coupled or snapshot-heavy tests.
7. Whether a staging environment exists.
8. High-risk concurrency or financial logic (sync, locks, payments, ledgers, queues).

Measure with the repo's actual commands. Time cold runs from a clean process. Repeat cached commands once so the second number is a true cache hit.

```bash
# JS/TS
time npx vitest run
time npx jest --ci
time npx eslint .
time npx eslint . --cache --cache-location node_modules/.cache/eslint/
time npx tsc --noEmit
npx vitest run --reporter=dot
npx jest --listTests | wc -l

# Python
time pytest -q
time ruff check .
time mypy .
pytest --collect-only -q | tail -n 1

# Go
time go test ./...
time go vet ./...
go test ./... -list '.*' | wc -l

# CI wall-clock (GitHub)
gh run list --limit 10
gh run view <run-id>
```

If `gh` is unavailable, read the CI provider's latest successful run duration from its UI or API and record the source.

Classify tests by sampling files across the suite:

- Behavior vs internals (private methods, CSS class names, exact HTML trees)
- Mock-everything setups that never exercise the real path
- Call-order assertions that are not part of the contract
- Snapshots of HTML, CSS, or full component trees
- Surfaces the team did not agree to test (internal playgrounds, throwaway tools)

Note missing E2E on critical funnels. Note whether agents currently have a documented verify command.

Produce `VERIFICATION_AUDIT.md` with timed baselines and a ranked fix list. Rank by: cheap wins that shorten the agent loop, then coverage of critical funnels, then robustness for high-risk logic.

Stop and show the audit before changing the repo unless the user already asked you to execute the plan.

## 2. Phase order

Work lowest-hanging fruit first, matching the source article's closing advice: Lean, then Fast, then Robust. Keep each phase in its own PR. Re-measure after each phase and write the numbers into `VERIFICATION_AUDIT.md`. Claim a speedup only after you measured it.

| Phase | Goal | Exit criterion |
|-------|------|----------------|
| Lean | Behavior-focused suite; weeds removed | User-approved deletions or rewrites done; critical funnels have E2E or a written gap; test count and runtime re-measured |
| Fast | Checks cheap enough for every agent turn | Cached lint and unit tests timed; CI wall-clock re-measured; agent verify commands documented |
| Robust | Remaining trust gaps covered | QA path defined; property tests on high-risk functions where they fit; TLA+ only if concurrency is mission-critical |

Do not start Fast while the suite is still full of tests the team agreed to delete. Do not start Robust while the per-turn loop is still too slow to run.

## 3. Lean

Read `references/lean-and-fast.md` before deleting or rewriting tests, adding Playwright, or running a /tdd-style audit.

Delete or rewrite a test when it:

- Reaches into internals instead of asserting external behavior
- Mocks everything, including the system under test's real collaborators, so the test cannot fail for real bugs
- Asserts call order that is not part of the contract
- Relies on brittle snapshots of HTML, CSS, or full component trees
- Covers a surface the team did not agree to test

Keep tests that lock user-visible behavior, public API contracts, regressions that already escaped, and critical funnel paths.

The source article reports that pruning a marketing-site suite from 340 tests to 122 cut CI time from 102 seconds to 17.5 seconds. Treat those figures as that article's result, not a target for this repo.

### /tdd-style audit

If Matt Pocock's /tdd skill is installed, use it to surface poor patterns. If it is not installed, run the same audit yourself: list tests that would still pass if the implementation changed but behavior stayed the same, and tests that would fail after a harmless refactor.

Present a deletion and rewrite list with file paths and reasons. Get user approval before deleting tests en masse. Do not delete on your own.

### Playwright E2E for critical funnels

For web apps, cover signup, pricing, and checkout (or the product's equivalent funnels) with Playwright. Replace mock-rendered "E2E" that stubs the page with global fakes.

Minimal config and a sample funnel test: see `references/lean-and-fast.md`.

Python: Playwright for Python, or pytest plus HTTP checks for API funnels. Go: `playwright-go`, or API-level tests against a running server.

Exit: re-measure test count and suite runtime. Record before and after in the audit.

## 4. Fast

Read `references/lean-and-fast.md` for the Jest-to-Vitest mapping, configs, lint setup, and CI YAML.

JS/TS:

1. If the runner is Jest, migrate to Vitest unless the repo has a hard Jest dependency (some React Native presets, custom Jest environments). Map APIs with the table in the reference.
2. Enable `eslint --cache` and persist the cache in CI.
3. Offload overlapping rules to Oxlint or Biome. Use `eslint-plugin-oxlint` so ESLint does not re-run rules Oxlint already covers. Keep ESLint for plugins Oxlint or Biome do not cover (React Compiler, Tailwind, custom internal plugins) unless you verified coverage.
4. Shard unit tests in CI. Parallelize jobs. Balance runner cost against wall-clock.

The source article reports ESLint caching cutting repeat runs from a minute-plus to under 2 seconds, and a hybrid Oxlint plus ESLint setup cutting one large codebase's cold lint from 1 minute 14 seconds to 50 seconds. Measure this repo; do not paste those numbers as yours.

Python: prefer `ruff` over a stack of flake8 plugins; use `pytest -n auto` with pytest-xdist when the suite is CPU-bound. Go: `go test ./...` already parallelizes packages; cache modules in CI.

### Hill-climb CI time

Change one variable per experiment (shard count, cache, runner size, lint tool). Measure wall-clock. Keep the change or revert it. Produce a comparison report and pick a baseline. Do not stack unmeasured tweaks.

Exit: timed local verify commands and CI wall-clock recorded. Cached lint and the unit suite should be fast enough that an agent can run them every turn.

## 5. Robust

Read `references/robust-verification.md` before setting up QA agents, property tests, or TLA+.

### QA agent against staging

Give a computer-use agent a staging environment, isolated test accounts, and a flows script. Capture evidence screenshots, and recordings when the harness supports them. On failure, report and roll back. Do not silently patch production.

Never point the agent at production data without explicit user approval.

Pre-merge: a local or preview environment with mocks is acceptable for UI and business-logic checks. Post-merge: run against live staging when logins and real integrations matter. Warp Factories is one optional harness for computer use and cloud sandboxing. Any computer-use agent with a browser is enough.

### Property testing

Define rules that must hold for any input. Start with serializers, parsers, money math, and permission checks.

- JS/TS: fast-check
- Python: Hypothesis
- Go: native fuzzing (`go test -fuzz`)

The source article reports that a 5000-document fast-check round-trip against a Markdown editor uncovered 8 edge cases. Use that as motivation, then record this repo's own findings.

### TLA+ for race conditions

Use when the backend is mission-critical and the failure mode is concurrent sequences (sync, locks, payments, queues). Skip for CRUD apps with no shared mutable state.

A tiny spec sketch and TLC run command: see `references/robust-verification.md`.

The source article reports TLC exploring 46,826 states on one sync-service model. That is that model's result, not a required state count.

### Verified languages

Bend and Rattle, and similar proof-oriented languages, are a frontier to watch. The source article treats full-scale migration as premature. Do not recommend migrating a production codebase to them as part of this skill.

## 6. Wire the loop into agent instructions

Add or update an `AGENTS.md` or `CLAUDE.md` section. Use the repo's real commands from the audit.

```markdown
## Verification

Each turn, run the fast checks:
- `<unit test command>`
- `<cached lint command>`
- `<typecheck command>`

Before handing off a PR, run the full suite, including E2E for touched funnels.

PR report:
- What was run (exact commands)
- Results (pass/fail, counts, durations)
- Evidence (screenshots, recordings, CI links)
```

Keep the per-turn command list short. Put slow E2E and full CI on the PR handoff path.

## 7. Guardrails

When acting in someone else's repo:

- Do not delete tests, change CI, or install dependencies without the user's approval.
- Keep each phase in its own PR.
- Do not claim speedups you did not measure.
- Do not run QA against production data without approval.
- Treat vendor tools (Warp Factories, /tdd) as optional examples.

## References

- Lean and Fast playbook (Vitest config, Jest-to-Vitest mapping, Playwright funnel test, ESLint cache, Oxlint/Biome, CI sharding, hill-climb): read `references/lean-and-fast.md` during phases 3 and 4.
- Robust verification (QA agent, property tests, TLA+, verified-language note): read `references/robust-verification.md` during phase 5.
- Audit report template: copy `assets/VERIFICATION_AUDIT.template.md` at the start of the audit.

# Verification audit

| Field | Value |
|-------|-------|
| Repository | |
| Audit date | |
| Auditor | |
| Stack | |
| Default branch | |
| Staging environment | yes / no / unknown |
| High-risk logic | |

## 1. Baselines

Record the exact command, whether the run was cold or cached, wall-clock time, and the result. Re-run cached commands once so the cached number is a cache hit.

| Check | Command | Cold time | Cached time | Result | Notes |
|-------|---------|-----------|-------------|--------|-------|
| Unit / integration tests | | | n/a | | count: |
| Lint | | | | | |
| Typecheck | | | n/a | | |
| E2E | | | n/a | | funnels covered: |
| Full local verify | | | | | |
| CI wall-clock | | | | | run URL: |

### CI

| Field | Value |
|-------|-------|
| Provider | |
| Workflow file(s) | |
| Parallel jobs / shards | |
| Latest successful run | |
| Duration source (`gh run view`, UI, API) | |

```bash
gh run list --limit 10
gh run view <run-id>
```

## 2. Inventory

### Test runners and scripts

| Surface | Tool | Config file | Script |
|---------|------|-------------|--------|
| Unit | | | |
| Integration | | | |
| E2E | | | |
| Lint | | | |
| Typecheck | | | |
| Format | | | |

### Critical funnels

| Funnel | Covered by E2E? | Notes |
|--------|-----------------|-------|
| Signup / onboarding | | |
| Pricing | | |
| Checkout / billing | | |
| Other: | | |

### Staging and high-risk logic

- Staging URL or "none":
- Isolated test accounts available? 
- Concurrency, sync, payments, ledgers, or queues that can lose data or money:

## 3. Findings

### Implementation-coupled or low-value tests

| File | Pattern | Why it is low value | Proposed action |
|------|---------|---------------------|-----------------|
| | internals / mocks / call order / snapshot / unagreed surface | | delete / rewrite / keep |

### Speed

- Lint cache enabled?
- Jest still in use?
- Oxlint or Biome already present?
- CI sharded?

### Trust gaps

- QA path for agents:
- Property tests present?
- Formal model present?

## 4. Ranked plan

Lowest-hanging fruit first. One phase per PR. Get approval before deleting tests, changing CI, or installing dependencies.

| Rank | Phase | Change | Expected effect | Approval needed? |
|------|-------|--------|-----------------|------------------|
| 1 | Lean | | | yes |
| 2 | Fast | | | yes |
| 3 | Robust | | | yes |

## 5. Re-measure

Fill this after each phase. Claim a speedup only from these numbers.

| Phase | Check | Before | After | Command | Kept or reverted |
|-------|-------|--------|-------|---------|------------------|
| Lean | test count | | | | |
| Lean | suite runtime | | | | |
| Fast | lint cold | | | | |
| Fast | lint cached | | | | |
| Fast | CI wall-clock | | | | |
| Robust | new checks added | | | | |

## 6. Agent loop wiring

Fast verify command(s) for each turn:

```bash

```

Full suite before PR handoff:

```bash

```

PR report must include: commands run, results, and evidence.

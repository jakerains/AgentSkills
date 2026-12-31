# Lean and Fast playbook

Read this during phases 3 and 4 of `SKILL.md`. Get user approval before deleting tests, changing CI, or installing dependencies.

## Contents

- [Lean: deletion and rewrite criteria](#lean-deletion-and-rewrite-criteria)
- [/tdd-style audit](#tdd-style-audit)
- [Playwright E2E for critical funnels](#playwright-e2e-for-critical-funnels)
- [Jest to Vitest migration](#jest-to-vitest-migration)
- [ESLint cache](#eslint-cache)
- [Oxlint and Biome](#oxlint-and-biome)
- [CI sharding](#ci-sharding)
- [Hill-climb procedure](#hill-climb-procedure)
- [Python and Go equivalents](#python-and-go-equivalents)

## Lean: deletion and rewrite criteria

Classify each candidate test. Prefer rewriting a valuable behavior check over deleting coverage of a real funnel.

| Pattern | Signal | Action |
|---------|--------|--------|
| Coupled to internals | Asserts private methods, CSS class names, exact HTML trees, or component structure | Rewrite against user-visible behavior, or delete if the behavior is already covered |
| Mock-everything | Stubs the system under test and its collaborators; the test cannot fail for a real bug | Replace with an integration or Playwright test of the real path |
| Call-order asserts | `toHaveBeenCalledTimes`, `nthCalledWith`, or mock invocation order that is not a published contract | Assert the outcome, not the call sequence |
| Brittle snapshots | HTML, CSS, or full-tree snapshots that churn on copy edits | Delete, or replace with a few role/text assertions |
| Unagreed surface | Internal playgrounds, throwaway tools, or pages the team did not ask to lock | Delete after approval |

Keep:

- Public API and user-visible behavior
- Regressions that already escaped to production
- Critical funnel paths (signup, pricing, checkout, or the product's equivalents)
- Tests that fail when the contract breaks and pass after a harmless refactor

Present the list with file paths. Wait for approval before deleting tests en masse.

## /tdd-style audit

If Matt Pocock's /tdd skill is installed, run it and fold its findings into `VERIFICATION_AUDIT.md`. If it is not installed, do this pass yourself:

1. List test files and group them by feature.
2. For each file, ask: would this still pass if the implementation changed but the user-visible behavior stayed the same?
3. Ask the inverse: would a real behavior bug fail this test?
4. Flag mock-rendered "E2E" that never opens a browser.
5. Write keep / rewrite / delete with a one-line reason.

Do not treat /tdd as a required install.

## Playwright E2E for critical funnels

Install only after approval:

```bash
npm init playwright@latest
# or, if the repo already uses Playwright:
npx playwright install --with-deps
```

Minimal `playwright.config.ts`:

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
```

Sample signup funnel (`e2e/signup.spec.ts`). Adapt selectors to the real app. Prefer roles and labels over CSS.

```ts
import { expect, test } from "@playwright/test";

test("visitor can open signup and submit the form", async ({ page }) => {
  await page.goto("/signup");
  await expect(page.getByRole("heading", { name: /sign up/i })).toBeVisible();
  await page.getByLabel(/email/i).fill("qa-agent@example.com");
  await page.getByLabel(/password/i).fill("correct-horse-battery");
  await page.getByRole("button", { name: /create account/i }).click();
  await expect(page.getByText(/check your email|welcome/i)).toBeVisible();
});
```

Add similar specs for pricing (plan cards, CTA destinations) and checkout (cart, payment form in test mode). Use test credentials. Do not hit live charges.

Python equivalent: `playwright` for Python with the same funnel split. Go equivalent: `playwright-go`, or HTTP-level funnel tests against a running server when a browser is unavailable.

## Jest to Vitest migration

Skip the migration when the repo has a hard Jest dependency you cannot replace (some React Native presets, custom Jest environments). Otherwise:

1. Record the Jest baseline: `time npx jest --ci`.
2. After approval, add Vitest: `npm i -D vitest @vitest/coverage-v8`.
3. Add `vitest.config.ts`.
4. Replace `jest` scripts with `vitest`.
5. Convert APIs using the table below.
6. Run the suite, fix remaining Jest globals, then re-measure: `time npx vitest run`.

Minimal `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node", // or "jsdom" / "happy-dom" for DOM tests
    globals: false,
    include: ["**/*.{test,spec}.{ts,tsx,js,jsx}"],
    coverage: { provider: "v8", reporter: ["text", "lcov"] },
  },
});
```

If the suite relied on Jest globals, either set `globals: true` and add `vitest/globals` to `tsconfig` types, or import from `vitest`.

### Jest-to-Vitest API mapping

| Jest | Vitest |
|------|--------|
| `jest.fn()` | `vi.fn()` |
| `jest.mock("mod")` | `vi.mock("mod")` |
| `jest.spyOn(obj, "m")` | `vi.spyOn(obj, "m")` |
| `jest.requireActual("mod")` | `vi.importActual("mod")` (async) |
| `jest.useFakeTimers()` | `vi.useFakeTimers()` |
| `jest.setSystemTime(d)` | `vi.setSystemTime(d)` |
| `jest.clearAllMocks()` | `vi.clearAllMocks()` |
| `jest.resetModules()` | `vi.resetModules()` |
| `@jest/globals` | `vitest` |
| `jest.config.js` | `vitest.config.ts` |
| `--coverage` | `--coverage` |
| `--runInBand` | `--no-file-parallelism` or `fileParallelism: false` |

`vi.mock` factories are hoisted. Keep factory bodies free of outer variables unless you use `vi.hoisted`.

## ESLint cache

Enable cache on the existing lint script. Do not change the rule set in the same PR as the cache flag.

```bash
# local
npx eslint . --cache --cache-location node_modules/.cache/eslint/

# measure
time npx eslint .
time npx eslint . --cache --cache-location node_modules/.cache/eslint/
time npx eslint . --cache --cache-location node_modules/.cache/eslint/
```

The third command is the cache-hit number. Put that in the audit.

CI cache example (GitHub Actions):

```yaml
- name: Cache ESLint
  uses: actions/cache@v4
  with:
    path: node_modules/.cache/eslint
    key: eslint-${{ runner.os }}-${{ hashFiles('**/eslint.config.*', '**/package-lock.json', '**/pnpm-lock.yaml', '**/yarn.lock') }}
    restore-keys: |
      eslint-${{ runner.os }}-

- name: Lint
  run: npx eslint . --cache --cache-location node_modules/.cache/eslint/
```

Add `node_modules/.cache/` to `.gitignore` if it is not already ignored.

## Oxlint and Biome

Use one primary fast linter. Keep ESLint only for rules the fast tool does not cover.

Oxlint drop-in path:

```bash
npm i -D oxlint eslint-plugin-oxlint
npx oxlint .
```

In ESLint flat config, turn off overlapping rules last:

```js
import oxlint from "eslint-plugin-oxlint";

export default [
  // existing ESLint config
  ...oxlint.configs["flat/recommended"],
];
```

Biome path (lint and format in one tool):

```bash
npm i -D --save-exact @biomejs/biome
npx @biomejs/biome init
npx @biomejs/biome check .
```

Keep ESLint for React Compiler rules, Tailwind CSS plugins, or custom internal plugins until you verify the replacement covers them. Type-aware Oxlint rules need a modern TypeScript version; check the Oxlint docs for the repo's TypeScript release.

Re-measure cold and cached lint after the change. The source article reports a hybrid Oxlint plus ESLint setup cutting one large codebase from 1 minute 14 seconds to 50 seconds cold. Record this repo's numbers.

## CI sharding

Shard unit tests. Keep E2E as a separate job. Start with 2 shards, then hill-climb.

Vitest matrix example:

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  unit:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx vitest run --shard=${{ matrix.shard }}/4

  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - uses: actions/cache@v4
        with:
          path: node_modules/.cache/eslint
          key: eslint-${{ runner.os }}-${{ hashFiles('**/eslint.config.*', '**/package-lock.json') }}
      - run: npx eslint . --cache --cache-location node_modules/.cache/eslint/

  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
```

Match the package manager and Node version already used in the repo. Get approval before changing CI.

## Hill-climb procedure

Goal: minimize CI wall-clock without hiding failures.

1. Record the baseline: `gh run list --limit 10` and `gh run view <run-id>`.
2. Change one variable: shard count, cache restore, lint tool, runner size, or job split.
3. Push the experiment on the Fast-phase branch.
4. Measure the new wall-clock from the same workflow.
5. Keep the change if time dropped and the suite still fails on a known-bad commit or a deliberate failing test. Revert otherwise.
6. Repeat until the next change does not pay for its runner cost.
7. Write a comparison table into `VERIFICATION_AUDIT.md` and pick the baseline.

Do not change two variables in one experiment. Do not claim a speedup from a local run that CI did not reproduce.

## Python and Go equivalents

| Goal | Python | Go |
|------|--------|----|
| Faster unit tests | `pytest -n auto` with pytest-xdist | `go test ./...` (packages already parallel) |
| Faster lint | `ruff check .` | `go vet ./...`; `golangci-lint run` with cache |
| Typecheck | `mypy .` or `pyright` | `go test ./...` compile step |
| Funnel E2E | Playwright for Python | `playwright-go` or HTTP tests against a running server |
| CI cache | pip/uv cache; ruff cache | module cache; build cache |

Measure with `time` the same way as the JS/TS commands in `SKILL.md`.

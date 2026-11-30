# react-headroom

`src/core.js` holds the behavior; `src/Headroom.js` (the `<Headroom>` component)
and `src/useHeadroom.js` (the hook) are views over it. `src/shouldUpdate.js`
decides what one animation frame does. The README documents every prop and
behavior; the oracle states each one as a law.

Needs Node 22.13 or later and pnpm 11 (`packageManager`); the Chrome run
also needs Google Chrome installed.

- `pnpm test`: the unit tests, the oracles and lint, as CI's test job runs
  them. `pnpm build` writes `dist/` (CommonJS) and `dist/esm/`.
- `pnpm unit-test`: the `shouldUpdate` unit tests.
- `pnpm test:oracles`: the oracles (`test/headroom.oracle.js`, the first
  render in `test/headroom-server.oracle.js`, and the packed package in
  `test/headroom-package.oracle.js`), under the React version installed (CI
  also runs them under React 16.9, 17 and 19). When you change an oracle or
  owned code, run them through the gap check instead (below).
- `pnpm test:oracles:chrome`: the behavior oracle with its histories played in
  Chrome through Playwright (the installed Chrome), instead of jsdom's
  stand-ins. The gap check runs in jsdom: `@tanstack/oracles` runs only in
  Node (TanStack/oracles#49).
- `pnpm lint`: ESLint, with the oracle rules for oracle files. `pnpm format`
  formats with Prettier; `pnpm format:check` checks it.
- `pnpm demo` and `pnpm demo:build`: the demo site in `demo/` (Vite), on the
  package's built `dist/`. `pnpm demo:deploy` publishes it to the `gh-pages`
  branch (https://kyleamathews.github.io/react-headroom/).
- Release, by hand: `npm version <version>` (commits and tags), then
  `pnpm release` (tests, publishes to npm, which builds first, and pushes the
  commit and tag).

<!-- BEGIN @tanstack/oracles (template 4) -->

## Oracle tests

This repository tests its design with `@tanstack/oracles`. An oracle
captures the code's design as laws and enforces them against an independent
model. Work oracle first, production second.

**Who owns what.** The laws belong to the people who maintain this
repository: what the code promises, the authority for each promise, and its
limits. Propose a law, but do not adopt or change one without their
approval. The production code that the oracles own is yours. Whenever you
change it, do a good job, not a minimal or lazy one: the fast, small,
elegant version, as an optimizing compiler for the oracle would write it.
Anything that keeps every oracle passing is allowed, so a big refactor is
fine when it makes the code better; the oracle is the review. Keep it in
proportion to the task: improve the code the work touches, and when you see
a larger win elsewhere, offer it instead of turning the task into a long
optimization project.

**How the work goes.**

- **Probe first.** Before you propose anything, call the real code with
  small scripts and show what they print. Every law and every finding comes
  with a probe that can be rerun.
- **Propose the laws, then build only the approved ones.** Each law is a
  "For every …" sentence with where its promise is written: the docs, a
  test, or a maintainer's decision. A question nobody has decided is fine:
  state it as a limit.
- **Red first, like TDD, but the oracle goes red.** A bug becomes a law and
  a history that fail on the unchanged code. Then fix production at once,
  and show the run going green.
- **Never weaken or quarantine an oracle:** no skip, no `test.fails`, no
  loosened expectation, no switch that turns a check off.
- **Build the strongest model the laws need.** Compare every observable
  result they speak about. The model states the rule a user relies on,
  never the code's algorithm, even when the docs describe that algorithm.
  Give each law a calibration: a wrong answer the check must reject.
- **Run the oracles only through the gap check, never Vitest alone.** It
  prints each test file's result first, then each gap as it is judged, and
  ends with one `oracle-gaps: done` line. A run
  can take minutes: start it in the background with output to a log at a
  path of its own (never a fixed path under `/tmp`), and read the new lines
  every few seconds, acting on a failure first. Stop a
  run only by the process ID you recorded, never by name.
- **Green is not done.** A gap is a change to the owned code that no law
  notices. There are no equivalent mutants: never call one equivalent.
  Widen the histories or the check until the oracle sees it, and keep going
  until a bug or a design question turns up.
- **Report classes of bugs:** the rule broken, and the measured share of
  generated inputs that break it. Never call one minor.

**Skills.**

- To explore an area of the code (or the whole repository), find where an
  oracle would help, or propose a new one, read
  `node_modules/@tanstack/oracles/skills/oracles-explore/SKILL.md` in full
  and follow it.
- Before you create or change an oracle, or change production code that an
  oracle owns, read `node_modules/@tanstack/oracles/skills/oracles-design/SKILL.md`
  in full and follow it.
- Before you review oracle work, read
  `node_modules/@tanstack/oracles/skills/oracles-review/SKILL.md` in full.
- Before you act on review findings, read
  `node_modules/@tanstack/oracles/skills/oracles-evaluate-review/SKILL.md` in
  full.
- Lint each oracle file and each changed production file after you edit it.
  Fix every report. Do not disable a rule.
- Oracle files: `test/**/*.oracle.js` (with the test-free harness
  `test/headroom-oracle-harness.js`, the drivers `test/oracle-driver.js`, the
  pages `test/oracle-page-jsdom.js` and `test/oracle-page-chrome.js`, and
  `test/oracle-*.js`). Gap check:
  `pnpm test:gaps`.

<!-- END @tanstack/oracles -->

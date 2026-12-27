# 01 — Checks gate the deploy

**What to build:** Every push and pull request runs the tests, the type check and data validation. The public site is deployed only from the default branch, and only when all of them pass. When one fails, the published site stays as it was and the run says which check failed.

The workflow actions move to their current major versions, because the ones in use target a retired Node version.

Spec: stories 72, 73, 76; "CI".

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] Tests, type check and data validation run on every push and pull request
- [ ] A pull request never deploys
- [ ] A failing test, type error or Validation Problem stops the deploy
- [ ] The test suite passes on the CI runner, including the tests that use real git
- [ ] A Sync that changes only data still goes through the same checks and is published
- [ ] Every workflow action is on its current major version (looked up at the time, not assumed), with no deprecation warning in the run

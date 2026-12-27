# 01 — Checks gate the deploy

**What to build:** Every push and pull request runs the tests, the type check and data validation. The public site is deployed only from the default branch, and only when all of them pass. When one fails, the published site stays as it was and the run says which check failed.

The workflow actions move to their current major versions, because the ones in use target a retired Node version.

Spec: stories 72, 73, 76; "CI".

**Blocked by:** None — can start immediately

**Status:** done

- [x] Tests, type check and data validation run on every push and pull request
- [x] A pull request never deploys
- [x] A failing test, type error or Validation Problem stops the deploy
- [x] The test suite passes on the CI runner, including the tests that use real git
- [x] A Sync that changes only data still goes through the same checks and is published
- [x] Every workflow action is on its current major version (looked up at the time, not assumed), with no deprecation warning in the run, apart from the one in the Comments that the curator accepted

## Comments

- **First real run** (2026-12-27, run 52044683782): checks, build and deploy all passed, and the published site has the new version.
- **First data-only Sync** (2026-12-27, run 52077019947): one Entry, `chrismdp/airskills`, was edited and Synced through the editor. The run did all three checks, then published it, and the change is on the site.
- **Deprecation warnings:** none about Node versions. GitHub's own deploy action, on its current major version, logs one about Node's `punycode` module. It comes from the action's code, doesn't affect the site, and can't be fixed in this repository. The curator decided on 2026-12-27 that it doesn't count.
- One workflow does both jobs, so the deploy can depend directly on the checks. It replaces the old deploy workflow and keeps its manual start, which ticket 09 needs.
- Each check is its own named step and runs even if an earlier one failed, so one run reports everything that is wrong.
- Runs are one at a time per branch or pull request, and a push can lose its own run to a newer one. The newer one contains its changes, so they are still checked. The cost: if a valid Sync is waiting and a broken code change replaces it, the Sync is published only once the code is fixed.
- Only the jobs that need Pages access get it. The checks can only read the repository.
- Versions looked up on 2026-12-27: checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5. All run on Node 24, directly or through the action they wrap. None of their breaking changes affect this workflow.
- Tried in a Linux container (Node 22) before any push:
  - The suite first failed with an unhandled `EPIPE`, although every test passed: git could exit before its input was closed. Windows never showed it. Fixed in Sync's git calls, then six runs in a row passed.
  - An unknown Category, a type error and a wrong sort order each failed their own check and only that one.
  - The site built with the project's base path.

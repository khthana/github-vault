# GitHub Facts are refreshed weekly by a second writer, in a file of their own

The first version of the Vault showed only what the curator wrote, and nothing live from GitHub. That kept it simple, but stars and activity written into Descriptions went stale, and nobody noticed when a repository was archived, renamed or deleted. So a scheduled GitHub Actions run now asks GitHub about every repository once a week, records the answers in `github-facts.json`, commits that file and starts a deploy. "Live" is meant loosely: the facts are usually up to a week old, older when GitHub could not be reached, and always carry the date they were checked. We rejected asking GitHub from the reader's browser, because visitors without a token would run into the limit of 60 requests an hour, and it would send every reader's address to GitHub.

This gives the repository a second writer beside the curator. The two never write the same file: the refresh writes only the facts file, and Sync publishes only Entries and Categories. So the refresh can't damage an Entry, a pull that brings in new facts merges with any local edit, and the facts are never an Unsynced Change. The facts are matched to an Entry when it is read, by the repository's name in its URL or by the name GitHub gave, so that they still apply after a renamed URL is corrected.

That holds only while the curator's machine never writes the file, so the refresh command refuses to write it anywhere but in the workflow; elsewhere it offers a dry run.

The file is generated and can be replaced at any time, which decides how failures are handled:

- **Only "not found" is recorded as missing.** Any other failure keeps that repository's previous facts, with their old date. When more than a quarter of the repositories fail, it is an outage and not news, so nothing is written and the run fails.
- **An unreadable file counts as no facts, with a warning.** It is not a Validation Problem and doesn't stop a deploy.

The refresh never changes an Entry, also when it finds that a repository was renamed or is gone. What to do about that is the curator's decision.

A push made with the workflow's own token starts no other workflow, so the refresh starts the deploy itself, and needs permission to do so beside permission to push. We preferred that to a personal token, which would have to be stored, renewed and kept secret.

# One Markdown file per Entry

Each Entry is stored as `entries/<owner>__<repo>.md`: fields in YAML frontmatter, the Description as the Markdown body. Categories live in `categories.yml`. The build bundles everything into a single JSON for the Pages site. We rejected a single `entries.json` because Markdown inside JSON strings is unreadable to hand-edit, diffs are noisy, and concurrent edits from different machines conflict far more often; per-file storage lets `pull --rebase` merge edits to different Entries cleanly.

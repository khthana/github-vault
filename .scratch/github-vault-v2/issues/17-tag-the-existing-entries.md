# 17 — [Human] Tag the existing Entries

**What to build:** The 158 existing Entries get Tags, and the few without a Summary or Description get one. Related Entries and browsing by Tag only become useful after this.

It is curation: Claude Code proposes batches with the command from ticket 14, and the curator approves each one.

Spec: story 20; "Further Notes" lists the Entries with no Summary (4) or Description (5).

**Blocked by:** 14 — Fill gaps from Claude Code

**Status:** done

- [x] The first batch settles the naming style for Tags before the rest are done
- [x] Every Entry has Tags, or was left without on purpose
- [x] Every Entry has a Summary and a Description, or was left without on purpose
- [x] Near-duplicate Tags are merged (ticket 11 makes this one action)
- [x] The Vault is valid and Synced

## Comments

- Done in batches of at most 20 Entries for Tags and two for Descriptions. The curator approved each batch in chat before it was saved.
- Naming style for Tags: lowercase English, plural for things that can be counted; `ai-agents` for agents in general and `coding-agents` for coding ones; `awesome-list`, `course`, `guide` and `tutorials` for kinds of repository. No words that fit almost every Entry, such as `ai` or `llm`.
- All 158 Entries have Tags, a Summary and a Description. The missing Summaries and Descriptions were written from each repository's README, which was cut short for some of the longer ones.
- Merged: `long-term-memory` into `agent-memory`, `vision-models` into `visual-rag`, `epub` into `ebooks`, `whisper` into `transcription`, `visual-builders` into `low-code`, `testing` into `tdd`. 185 Tags remain. Four Entries have two Tags after this.
- Synced on 2026-12-27 with the curator's yes. The published data has 158 Entries, none without Tags, a Summary or a Description, and none of the merged Tags.

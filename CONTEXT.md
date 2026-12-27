# GitHub Vault

A personal catalogue of GitHub repositories worth remembering, published as a read-only site and curated locally.

## Language

**Entry**:
One record in the vault describing a single GitHub repository (anyone's, not only the owner's).
_Avoid_: Item, record, bookmark, repo (when meaning the record)

**Repo Slug**:
The identity of what an Entry describes: `owner/repo`, optionally followed by a path inside the repository (e.g. `owner/repo/plugins/playground`) when the Entry is about one plugin, skill or folder rather than the whole repository. Branch markers such as `tree/main` or `blob/main` are not part of it. Compared case-insensitively; no two Entries share a Repo Slug, so one repository may have several Entries only for different paths. Correcting an Entry's URL (e.g. after a rename upstream) changes its Repo Slug but keeps it the same Entry.
_Avoid_: ID, key, URL (when meaning identity)

**Display Name**:
The human-friendly label shown for an Entry; defaults to the repository name but may be edited freely. Not an identity.
_Avoid_: Title, repo name

**Summary**:
A one-line plain-text blurb about an Entry, shown in listings. Seeded from the repository's GitHub "About" text, then owned by the curator.
_Avoid_: Short description, tagline

**Description**:
The curator's full Markdown notes about an Entry, shown on its detail view.
_Avoid_: Full description, notes, README

**Added Date**:
The date the curator first recorded an Entry, set automatically and never edited. For Entries imported from earlier notes it is the original note's creation date (the earliest one when notes were merged).
_Avoid_: Created at, timestamp

**Category**:
The single classification an Entry belongs to, chosen from a curated list maintained in the Vault. Every Entry always has exactly one Category; a Category in use cannot be removed. The list is flat; names may read hierarchically by convention (e.g. `AI-Coding :: Tools & Frameworks`), but the Vault does not treat the parts as separate levels.
_Avoid_: Type, tag, group, subcategory

**Tag**:
A free-form word or phrase on an Entry that says what it is about, such as `agent-memory`; an Entry has any number of them, or none. Unlike a Category, it is not picked from a curated list: it exists for as long as an Entry has it, and it cuts across Categories. `Agent Memory`, `#agent-memory` and `agent-memory` are the same Tag: it is saved in lowercase, with hyphens for spaces and without a leading `#`.
_Avoid_: Label, keyword, topic (GitHub's own "topics" are not Tags), Category

**Gap**:
A Summary, Description or Tags that an Entry doesn't have yet. An Entry with Gaps is still valid.
_Avoid_: Missing field, Validation Problem (which stops a deploy)

**Related Entry**:
Another Entry the Vault works out to be close to one, always with the reason: one Description links to the other's repository, both are about the same repository, or they share Tags. Sharing a Category is not a reason. The curator relates two Entries by writing a link, not by picking from a list.
_Avoid_: Similar Entry, recommendation, see also

**GitHub Facts**:
What GitHub reported about an Entry's repository at the last refresh, such as its stars and last push, with the date it was checked. Derived, never edited by the curator. An Entry whose repository was not checked yet has none, which is no sign of a problem.
_Avoid_: Metadata, stats, live data

**Upstream Status**:
What became of an Entry's repository, worked out from its GitHub Facts: *missing* (GitHub did not find the repository, or the Entry's folder in it), *renamed*, *archived* or otherwise *active*, the first of these that applies. An Entry without GitHub Facts has none. All but *active* need the curator's attention; nothing is changed or deleted automatically.
_Avoid_: Dead, broken, deleted (GitHub answers the same for a deleted and a private repository)

**Unsynced Change**:
A local edit to the Vault (add, edit or delete of an Entry or Category) not yet published to GitHub.
_Avoid_: Draft, pending change, dirty

**Sync**:
The explicit, user-triggered act of publishing all Unsynced Changes to GitHub and pulling in changes made elsewhere. Stops on conflict rather than overwriting.
_Avoid_: Save, upload, push, deploy

**Snapshot**:
The whole Vault frozen into a small set of read-only files at deploy time, always built together: a listing, with everything but the Descriptions, and the Descriptions, which the public website loads after it. The website reads only these. Built only from valid data.
_Avoid_: Export, dump

**Validation Problem**:
One thing wrong with a data file (bad frontmatter, unknown Category, duplicate Repo Slug, …), naming the file, that stops a deploy.
_Avoid_: Lint error, warning

**Vault**:
The whole collection of Entries, together with the GitHub repository that stores and publishes it.
_Avoid_: Database, list

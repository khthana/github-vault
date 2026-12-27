/** Vault types and rules shared with the browser UI (no Node imports here). */

export interface Entry {
  /** `owner/repo[/folder…]` in its original casing; compare case-insensitively. */
  repoSlug: string;
  url: string;
  displayName: string;
  category: string;
  /** In normal form (see `normalTag`) and without repeats; empty when there are none. */
  tags: string[];
  summary: string;
  addedDate: string;
  description: string;
}

export interface NewEntry {
  url: string;
  displayName?: string;
  summary?: string;
  category: string;
  tags?: string[];
  description?: string;
}

/** Fields an edit may change; anything left out stays as it was. */
export type EntryChanges = Partial<Pick<Entry, "url" | "displayName" | "summary" | "category" | "tags" | "description">>;

/** A Category (its name) together with how many Entries use it. */
export interface CategoryUsage {
  name: string;
  entryCount: number;
}

/** A Tag together with how many Entries have it. */
export interface TagUsage {
  name: string;
  entryCount: number;
}

/** "1 Entry", "2 Entries". */
export function entryCountText(count: number): string {
  return `${count} ${count === 1 ? "Entry" : "Entries"}`;
}

export const SUMMARY_MAX = 300;

export const VAULT_ERROR_CODES = [
  "invalid-url",
  "duplicate-entry",
  "unknown-category",
  "summary-too-long",
  "tag-too-long",
  "entry-not-found",
  "field-not-empty",
  "invalid-category-name",
  "duplicate-category",
  "category-in-use",
  "invalid-vault",
  "invalid-date",
  "repository-not-found",
  "folder-not-found",
  "github-rate-limited",
  "github-unavailable",
] as const;
export type VaultErrorCode = (typeof VAULT_ERROR_CODES)[number];

/**
 * One Unsynced Change, compared with the Vault as last pulled from GitHub. A URL correction shows
 * as the old Repo Slug deleted and the new one added.
 */
export type UnsyncedChange =
  | { kind: "entry"; action: "add" | "edit" | "delete"; repoSlug: string }
  | { kind: "category"; action: "add" | "remove"; name: string }
  /** The Category list changed in another way, e.g. reordered or hand-edited beyond reading. */
  | { kind: "category-list" };

/** How a Sync ended. Every outcome except "synced" leaves the Unsynced Changes in place. */
export type SyncResult =
  /**
   * `published`: Unsynced Changes published. `pulled`: data files changed by the pull.
   * `warning`: Sync succeeded but other local work needs attention.
   */
  | { status: "synced"; published: number; pulled: number; warning?: string }
  | { status: "conflict"; files: string[]; message: string }
  | { status: "no-remote" | "auth-failed" | "network-failed" | "failed"; message: string };

/** One line per change, as used in commit messages: `Add facebook/react`, `Remove Category "RAG"`. */
export function describeChange(change: UnsyncedChange): string {
  switch (change.kind) {
    case "entry":
      return `${capitalised(change.action)} ${change.repoSlug}`;
    case "category":
      return `${capitalised(change.action)} Category "${change.name}"`;
    case "category-list":
      return "Edit the Category list";
  }
}

function capitalised(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** Something wrong in a data file (e.g. after a hand edit on github.com). */
export interface ValidationProblem {
  /** The data file, e.g. `entries/facebook__react.md` or `categories.yml`. */
  file: string;
  message: string;
}

/** Everything the public read-only site shows, as one JSON document built at deploy time. */
export interface VaultSnapshot {
  categories: CategoryUsage[];
  entries: Entry[];
}

/** The snapshot's file name, next to index.html in the published site. */
export const SNAPSHOT_FILE = "vault.json";

/** Category names are unique ignoring letter case. */
export function sameCategory(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

/** Shortens to at most `max` characters (not UTF-16 units), ending with "…" when cut. */
export function shortenTo(max: number, text: string): string {
  const characters = [...text];
  return characters.length > max ? `${characters.slice(0, max - 1).join("")}…` : text;
}

/** Line breaks (and the spaces around them) become single spaces. */
export function oneLine(text: string): string {
  return text.replace(/\s*[\r\n]+\s*/g, " ").trim();
}

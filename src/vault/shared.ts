/** Vault types and rules shared with the browser UI (no Node imports here). */

export interface Entry {
  /** `owner/repo[/folder…]` in its original casing; compare case-insensitively. */
  repoSlug: string;
  url: string;
  displayName: string;
  category: string;
  summary: string;
  addedDate: string;
  description: string;
}

export interface NewEntry {
  url: string;
  displayName?: string;
  summary?: string;
  category: string;
  description?: string;
}

/** Fields an edit may change; anything left out stays as it was. */
export type EntryChanges = Partial<Pick<Entry, "url" | "displayName" | "summary" | "category" | "description">>;

/** A Category (its name) together with how many Entries use it. */
export interface CategoryUsage {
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
  "entry-not-found",
  "invalid-category-name",
  "duplicate-category",
  "category-in-use",
] as const;
export type VaultErrorCode = (typeof VAULT_ERROR_CODES)[number];

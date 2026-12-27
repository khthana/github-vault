import type { CategoryUsage, Entry, EntryChanges, EntryWithFacts, NewEntry, SyncResult, TagUsage, UnsyncedChange, VaultErrorCode } from "../vault/shared";

/** An error from the local server; `code` is set when a Vault rule was broken. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly code?: VaultErrorCode,
  ) {
    super(message);
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const payload = await response.json();
  if (!response.ok) throw new ApiError(payload.error ?? response.statusText, payload.code);
  return payload as T;
}

export const api = {
  listEntries: () => request<EntryWithFacts[]>("GET", "/api/entries"),
  listCategories: () => request<CategoryUsage[]>("GET", "/api/categories"),
  addCategory: (name: string) => request<CategoryUsage>("POST", "/api/categories", { name }),
  renameCategory: (from: string, to: string) =>
    request<CategoryUsage>("PUT", `/api/categories/${encodeURIComponent(from)}`, { name: to }),
  removeCategory: (name: string) => request<object>("DELETE", `/api/categories/${encodeURIComponent(name)}`),
  /** `merge`: the new name is known to be in use; otherwise that is refused. */
  renameTag: (from: string, to: string, merge: boolean) =>
    request<TagUsage>("PUT", `/api/tags/${encodeURIComponent(from)}`, { name: to, merge }),
  removeTag: (tag: string) => request<object>("DELETE", `/api/tags/${encodeURIComponent(tag)}`),
  knownTopics: (repoSlug: string) => request<string[]>("GET", `/api/topics/${encodeURIComponent(repoSlug)}`),
  addEntry: (entry: NewEntry) => request<Entry>("POST", "/api/entries", entry),
  editEntry: (repoSlug: string, changes: EntryChanges) =>
    request<Entry>("PUT", `/api/entries/${encodeURIComponent(repoSlug)}`, changes),
  deleteEntry: (repoSlug: string) => request<object>("DELETE", `/api/entries/${encodeURIComponent(repoSlug)}`),
  unsyncedChanges: () => request<UnsyncedChange[]>("GET", "/api/unsynced"),
  sync: () => request<SyncResult>("POST", "/api/sync"),
};

import { useState, type FormEvent } from "react";
import { SUMMARY_MAX, type Entry, type TagUsage, type VaultErrorCode } from "../vault/shared";
import { api, ApiError } from "./api";
import { Markdown } from "./Markdown";
import { TagsField, tagsIn, type TagsDraft } from "./TagsField";

/** Errors shown next to their field; any other error is shown above the buttons. */
const SHOWN_BY_A_FIELD = new Set<VaultErrorCode>([
  "invalid-url",
  "duplicate-entry",
  "unknown-category",
  "summary-too-long",
  "tag-too-long",
]);

interface Props {
  categories: string[];
  /** Every Tag in the Vault, most used first. */
  tagsInUse: TagUsage[];
  /** The Entry being edited; absent when adding a new one. */
  entry?: Entry;
  onSaved: (saved: Entry) => void;
  onDeleted: () => void;
  onCancel: () => void;
}

/** The add form and the edit form: same fields, prefilled when editing. */
export function EntryForm({ categories, tagsInUse, entry, onSaved, onDeleted, onCancel }: Props) {
  const editing = entry !== undefined;
  const [url, setUrl] = useState(entry?.url ?? "");
  const [displayName, setDisplayName] = useState(entry?.displayName ?? "");
  const [category, setCategory] = useState(entry?.category ?? "");
  const [tags, setTags] = useState<TagsDraft>({ tags: entry?.tags ?? [], typed: "" });
  const [summary, setSummary] = useState(entry?.summary ?? "");
  const [description, setDescription] = useState(entry?.description ?? "");
  const [error, setError] = useState<ApiError | undefined>();
  const [saving, setSaving] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  async function callApi(action: () => Promise<void>) {
    setSaving(true);
    setError(undefined);
    try {
      await action();
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError((e as Error).message));
    } finally {
      setSaving(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const fields = { url, displayName, category, tags: tagsIn(tags), summary, description };
    void callApi(async () => {
      onSaved(await (editing ? api.editEntry(entry.repoSlug, fields) : api.addEntry(fields)));
    });
  }

  function remove() {
    if (!editing) return;
    void callApi(async () => {
      await api.deleteEntry(entry.repoSlug);
      onDeleted();
    });
  }

  const fieldError = (code: ApiError["code"]) => (error && error.code === code ? error.message : undefined);
  const generalError = error !== undefined && (error.code === undefined || !SHOWN_BY_A_FIELD.has(error.code));
  const summaryLength = [...summary].length;

  return (
    <form className="panel" onSubmit={submit}>
      <h2>{editing ? `Edit ${entry.displayName}` : "Add Entry"}</h2>

      <label>
        GitHub URL
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://github.com/owner/repo"
          required
          autoFocus={!editing}
        />
        {editing && <span className="hint">Change this if the repository was renamed or moved.</span>}
        <FieldError message={fieldError("invalid-url") ?? fieldError("duplicate-entry")} />
      </label>

      <label>
        Display Name
        <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Defaults to the repository name" />
      </label>

      <label>
        Category
        {categories.length === 0 ? (
          <p className="hint">No Categories yet — add one under Categories first.</p>
        ) : (
          <select value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="" disabled>
              Choose a Category
            </option>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        )}
        <FieldError message={fieldError("unknown-category")} />
      </label>

      <TagsField draft={tags} onChange={setTags} inUse={tagsInUse} error={fieldError("tag-too-long")} />

      <label>
        Summary
        <input
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder={editing ? "One line about the repository" : "Leave blank to use the repository's GitHub About text"}
        />
        <span className={`hint ${summaryLength > SUMMARY_MAX ? "error" : ""}`}>
          {summaryLength}/{SUMMARY_MAX}
        </span>
        <FieldError message={fieldError("summary-too-long")} />
      </label>

      <div className="description-editor">
        <label>
          Description (Markdown)
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={12} />
        </label>
        <div className="preview">
          <span className="hint">Preview</span>
          <Markdown source={description} />
        </div>
      </div>

      {generalError && <p className="error">{error?.message}</p>}

      {confirmingDelete && editing ? (
        <div className="confirm-delete" role="alertdialog" aria-label="Confirm delete">
          <p>
            Delete <strong>{entry.displayName}</strong> ({entry.repoSlug})? Its file is removed from the Vault.
          </p>
          <button type="button" className="danger confirm" onClick={remove} disabled={saving} autoFocus>
            {saving ? "Deleting…" : "Delete"}
          </button>
          <button type="button" className="secondary" onClick={() => setConfirmingDelete(false)} disabled={saving}>
            Keep it
          </button>
        </div>
      ) : (
        <div className="actions">
          <button type="submit" disabled={saving || categories.length === 0}>
            {saving ? "Saving…" : editing ? "Save changes" : "Add Entry"}
          </button>
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
          {editing && (
            <button type="button" className="danger push-right" onClick={() => setConfirmingDelete(true)}>
              Delete…
            </button>
          )}
        </div>
      )}
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="error">{message}</span> : null;
}

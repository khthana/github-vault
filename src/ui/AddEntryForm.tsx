import { useState, type FormEvent } from "react";
import { SUMMARY_MAX, VAULT_ERROR_CODES, type Entry, type VaultErrorCode } from "../vault/shared";
import { api, ApiError } from "./api";
import { Markdown } from "./Markdown";

interface Props {
  categories: string[];
  onAdded: (entry: Entry) => void;
  onCancel: () => void;
}

export function AddEntryForm({ categories, onAdded, onCancel }: Props) {
  const [url, setUrl] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [category, setCategory] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<ApiError | undefined>();
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(undefined);
    try {
      onAdded(await api.addEntry({ url, displayName, category, summary, description }));
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError((e as Error).message));
    } finally {
      setSaving(false);
    }
  }

  const fieldError = (code: ApiError["code"]) => (error && error.code === code ? error.message : undefined);
  const generalError = error !== undefined && !(VAULT_ERROR_CODES as readonly (VaultErrorCode | undefined)[]).includes(error.code);
  const summaryLength = [...summary].length;

  return (
    <form className="entry-form" onSubmit={submit}>
      <h2>Add Entry</h2>

      <label>
        GitHub URL
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://github.com/owner/repo"
          required
          autoFocus
        />
        <FieldError message={fieldError("invalid-url") ?? fieldError("duplicate-entry")} />
      </label>

      <label>
        Display Name
        <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Defaults to the repository name" />
      </label>

      <label>
        Category
        {categories.length === 0 ? (
          <p className="hint">No Categories yet — add one to categories.yml first.</p>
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

      <label>
        Summary
        <input
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Leave blank to use the repository's GitHub About text"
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

      <div className="actions">
        <button type="submit" disabled={saving || categories.length === 0}>
          {saving ? "Adding…" : "Add Entry"}
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="error">{message}</span> : null;
}

import { useEffect, useMemo, useRef, useState, type FormEvent, type Ref } from "react";
import { BLANK_FIELDS, changedFields, type EntryFields } from "../vault/entryForm";
import { sameCategory, SUMMARY_MAX, type Entry, type VaultErrorCode } from "../vault/shared";
import { tagsInUse } from "../vault/tags";
import { AlreadyInVault } from "./AlreadyInVault";
import { api, ApiError } from "./api";
import { Bookmarklet } from "./Bookmarklet";
import { FieldError } from "./FieldError";
import { Markdown } from "./Markdown";
import { TagsField, tagsIn, type TagsDraft } from "./TagsField";
import { useKnownTopics } from "./useKnownTopics";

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
  /** Every Entry of the Vault. */
  entries: Entry[];
  /** The Entry being edited; absent when adding a new one. */
  entry?: Entry;
  /** For a new Entry, the URL to start with. */
  url?: string;
  /** The form's heading, which can take the focus. */
  heading?: Ref<HTMLHeadingElement>;
  onSaved: (saved: Entry) => void;
  onDeleted: () => void;
  onCancel: () => void;
}

/** The add form and the edit form: same fields, prefilled when editing. */
export function EntryForm({ categories, entries, entry, url: startUrl = "", heading, onSaved, onDeleted, onCancel }: Props) {
  const editing = entry !== undefined;
  // Kept from when the form opened: the Entry may be passed again after a change made elsewhere, which is not the curator's.
  const [before] = useState<EntryFields>(() => entry ?? { ...BLANK_FIELDS, url: startUrl });
  const [url, setUrl] = useState(before.url);
  const [displayName, setDisplayName] = useState(before.displayName);
  const [category, setCategory] = useState(before.category);
  const [tags, setTags] = useState<TagsDraft>({ tags: before.tags, typed: "" });
  const [summary, setSummary] = useState(before.summary);
  const [description, setDescription] = useState(before.description);
  const [error, setError] = useState<ApiError | undefined>();
  const [saving, setSaving] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const form = useRef<HTMLFormElement>(null);

  // The form is long: after a refusal, go to the field it is about, or else to the message itself.
  useEffect(() => {
    if (!error) return;
    const message = form.current?.querySelector<HTMLElement>("[role=alert]");
    const field = message?.closest("label, .field")?.querySelector<HTMLElement>("input, select");
    (field ?? message)?.focus();
    message?.scrollIntoView({ block: "nearest" });
  }, [error]);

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

  const fields: EntryFields = { url, displayName, category, tags: tagsIn(tags), summary, description };

  function submit(event: FormEvent) {
    event.preventDefault();
    void callApi(async () => {
      onSaved(await (editing ? api.editEntry(entry.repoSlug, changedFields(before, fields)) : api.addEntry(fields)));
    });
  }

  /** The form makes way for the Entry, unless that would lose something typed. */
  function leaveForEntry() {
    const { url: _, ...typed } = changedFields(before, fields);
    if (Object.keys(typed).length === 0) onCancel();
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
  const topics = useKnownTopics(url);
  const allTags = useMemo(() => tagsInUse(entries), [entries]);
  // Renamed or removed elsewhere, the chosen Category still has to show as the chosen one.
  const knownCategory = categories.find((name) => sameCategory(name, category));
  const categoriesOffered = category === "" || knownCategory ? categories : [category, ...categories];
  const summaryLength = [...summary].length;

  return (
    <form className="panel" onSubmit={submit} ref={form}>
      <h2 ref={heading} tabIndex={-1}>
        {editing ? `Edit ${entry.displayName}` : "Add Entry"}
      </h2>

      <label>
        GitHub URL
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://github.com/owner/repo"
          required
          autoFocus={!editing && startUrl === ""}
        />
        {editing && <span className="hint">Change this if the repository was renamed or moved.</span>}
        <FieldError message={fieldError("invalid-url") ?? fieldError("duplicate-entry")} />
      </label>
      {!editing && <AlreadyInVault url={url} entries={entries} onOpen={leaveForEntry} />}

      <label>
        Display Name
        <input
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Defaults to the repository name"
          autoFocus={startUrl !== ""}
        />
      </label>

      <label>
        Category
        {categories.length === 0 ? (
          <p className="hint">No Categories yet — add one under Categories first.</p>
        ) : (
          <select value={knownCategory ?? category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="" disabled>
              Choose a Category
            </option>
            {categoriesOffered.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        )}
        <FieldError message={fieldError("unknown-category")} />
      </label>

      <TagsField draft={tags} onChange={setTags} inUse={allTags} topics={topics} error={fieldError("tag-too-long")} />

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

      {generalError && (
        <p className="error" role="alert" tabIndex={-1}>
          {error?.message}
        </p>
      )}

      {confirmingDelete && editing ? (
        <div className="confirm-delete" role="alertdialog" aria-label="Confirm delete">
          <p>
            Delete <strong>{entry.displayName}</strong> ({entry.repoSlug})? Its file is removed from the Vault.
          </p>
          <button type="button" className="danger confirm" onClick={remove} disabled={saving}>
            {saving ? "Deleting…" : "Delete"}
          </button>
          {/* Takes the place of "Delete…" in React's eyes, and with it the focus: the safe answer. */}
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
      {!editing && <Bookmarklet />}
    </form>
  );
}

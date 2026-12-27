import { useState } from "react";
import { DEFAULT_BROWSE, routeHash } from "../vault/browse";
import { alreadyInVault } from "../vault/entryForm";
import type { Entry, EntryWithFacts } from "../vault/shared";
import { correctedUrl } from "../vault/upstream";
import { api, ApiError } from "./api";

interface Props {
  entry: EntryWithFacts;
  /** Every Entry of the Vault. */
  entries: Entry[];
  /** Whether the Entry is open in the form, which has a URL field of its own. */
  editing: boolean;
  onEdit: () => void;
  onCorrected: (corrected: Entry) => void;
}

/** The editor's buttons for one Entry: Edit and, if its repository was renamed, one that puts the new name in its URL. */
export function EntryActions({ entry, entries, editing, onEdit, onCorrected }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<Error>();
  const url = correctedUrl(entry);

  async function correct() {
    if (saving || url === undefined) return;
    setSaving(true);
    setError(undefined);
    try {
      onCorrected(await api.editEntry(entry.repoSlug, { url }));
    } catch (e) {
      setError(e as Error);
    } finally {
      setSaving(false);
    }
  }

  const other = url !== undefined && error instanceof ApiError && error.code === "duplicate-entry" ? alreadyInVault(url, entries).same : undefined;
  return (
    <>
      {url !== undefined && (
        <button
          type="button"
          className="secondary"
          onClick={() => void correct()}
          // Not `disabled` while saving: that would take the focus away from the button.
          aria-disabled={saving}
          disabled={editing}
          aria-label={`Update the URL of ${entry.displayName} to ${entry.gitHubFacts?.fullName}`}
        >
          {saving ? "Updating…" : "Update URL"}
        </button>
      )}
      <button
        type="button"
        className="secondary edit-entry"
        // The form would open on the old URL, and could not be saved once that is gone.
        onClick={() => !saving && onEdit()}
        aria-disabled={saving}
        aria-label={`Edit ${entry.displayName}`}
      >
        Edit
      </button>
      {error && (
        <p className="error action-error" role="alert">
          {other ? (
            <>
              {other.repoSlug} is already in the Vault as{" "}
              <a href={routeHash({ view: "entry", repoSlug: other.repoSlug, browse: DEFAULT_BROWSE })}>{other.displayName}</a>. Nothing was changed.
            </>
          ) : (
            error.message
          )}
        </p>
      )}
    </>
  );
}

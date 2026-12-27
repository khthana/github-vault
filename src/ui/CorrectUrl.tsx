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
  /** While the Entry is open in the form, which has a URL field of its own. */
  disabled: boolean;
  onCorrected: (corrected: Entry) => void;
}

/** For an Entry whose repository was renamed: a button that puts the new name in its URL. */
export function CorrectUrl({ entry, entries, disabled, onCorrected }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<Error>();
  const url = correctedUrl(entry);
  if (url === undefined) return null;

  async function correct() {
    if (saving) return;
    setSaving(true);
    setError(undefined);
    try {
      onCorrected(await api.editEntry(entry.repoSlug, { url }));
      // Still saving, as far as this button goes: it disappears once the Vault is read again.
    } catch (e) {
      setError(e as Error);
      setSaving(false);
    }
  }

  const other = error instanceof ApiError && error.code === "duplicate-entry" ? alreadyInVault(url, entries).same : undefined;
  return (
    <>
      <button
        type="button"
        className="secondary"
        onClick={() => void correct()}
        // Not `disabled` while saving: that would take the focus away from the button.
        aria-disabled={saving}
        disabled={disabled}
        aria-label={`Update the URL of ${entry.displayName} to ${entry.gitHubFacts?.fullName}`}
      >
        {saving ? "Updating…" : "Update URL"}
      </button>
      {error && (
        <p className="error action-error" role="alert">
          {other ? (
            <>
              The new name is already in the Vault as{" "}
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

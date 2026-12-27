import { useState } from "react";

/**
 * Saving changes one at a time. After each, `onChanged` reads the Vault again: also after a failure, which may have
 * come part-way or because the page was out of date. The error is kept to show.
 */
export function useSaving(onChanged: () => void) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | undefined>();

  /** Whether the change was saved. */
  async function save(action: () => Promise<unknown>): Promise<boolean> {
    setSaving(true);
    setError(undefined);
    try {
      await action();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      onChanged();
      setSaving(false);
    }
  }

  return { saving, error, save, clearError: () => setError(undefined) };
}

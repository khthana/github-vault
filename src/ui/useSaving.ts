import { useState } from "react";

/** Saving changes one at a time: after each, `onChanged` reads the Vault again; a refusal is kept to show instead. */
export function useSaving(onChanged: () => void) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | undefined>();

  /** Whether the change was saved. */
  async function save(action: () => Promise<unknown>): Promise<boolean> {
    setSaving(true);
    setError(undefined);
    try {
      await action();
      onChanged();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      setSaving(false);
    }
  }

  return { saving, error, save, clearError: () => setError(undefined) };
}

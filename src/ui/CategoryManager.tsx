import { useState, type FormEvent } from "react";
import { entryCountText, type CategoryUsage } from "../vault/shared";
import { api } from "./api";

interface Props {
  categories: CategoryUsage[];
  /** Called after any change, so the Vault is read again. */
  onChanged: () => void;
  onClose: () => void;
}

/** The Category list with Entry counts: add, rename and remove. */
export function CategoryManager({ categories, onChanged, onClose }: Props) {
  const [newName, setNewName] = useState("");
  const [renaming, setRenaming] = useState<{ from: string; to: string } | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  /** Saves one change, then reloads the Vault; a refusal is shown instead. */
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

  async function add(event: FormEvent) {
    event.preventDefault();
    if (await save(() => api.addCategory(newName))) setNewName("");
  }

  async function rename(event: FormEvent) {
    event.preventDefault();
    if (renaming && (await save(() => api.renameCategory(renaming.from, renaming.to)))) setRenaming(undefined);
  }

  return (
    <section className="panel" aria-label="Categories">
      <div className="masthead">
        <h2>Categories</h2>
        <button type="button" className="secondary push-right" onClick={onClose}>
          Done
        </button>
      </div>

      <form className="inline-form" onSubmit={add}>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New Category, e.g. AI-Coding :: Tools & Frameworks"
          aria-label="New Category name"
          required
          autoFocus
        />
        <button type="submit" disabled={saving}>
          Add Category
        </button>
      </form>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {categories.length === 0 ? (
        <p className="hint">No Categories yet.</p>
      ) : (
        <ul className="category-list">
          {categories.map((category) =>
            renaming && renaming.from === category.name ? (
              <li key={category.name}>
                <form className="inline-form" onSubmit={rename}>
                  <input
                    value={renaming.to}
                    onChange={(e) => setRenaming({ from: category.name, to: e.target.value })}
                    aria-label={`New name for ${category.name}`}
                    required
                    autoFocus
                  />
                  <button type="submit" disabled={saving}>
                    Rename
                  </button>
                  <button type="button" className="secondary" onClick={() => setRenaming(undefined)}>
                    Cancel
                  </button>
                </form>
                <span className="hint">
                  {category.entryCount === 0
                    ? "No Entries use it."
                    : `${entryCountText(category.entryCount)} will move to the new name.`}
                </span>
              </li>
            ) : (
              <li key={category.name}>
                <span className="category-name">{category.name}</span>
                <span className="hint">{entryCountText(category.entryCount)}</span>
                <span className="push-right row-actions">
                  <button
                    type="button"
                    className="secondary"
                    disabled={saving}
                    onClick={() => {
                      setError(undefined);
                      setRenaming({ from: category.name, to: category.name });
                    }}
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    className="danger"
                    disabled={saving}
                    onClick={() => void save(() => api.removeCategory(category.name))}
                  >
                    Remove
                  </button>
                </span>
              </li>
            ),
          )}
        </ul>
      )}
    </section>
  );
}

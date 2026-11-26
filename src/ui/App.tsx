import { useCallback, useEffect, useState } from "react";
import type { Entry } from "../vault/shared";
import { api } from "./api";
import { EntryForm } from "./EntryForm";

type LoadState =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; entries: Entry[]; categories: string[] };

/** Which form is open: none, the add form, or the edit form for one Entry. */
type OpenForm = { kind: "none" } | { kind: "add" } | { kind: "edit"; entry: Entry };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });
  const [form, setForm] = useState<OpenForm>({ kind: "none" });

  const reload = useCallback(() => {
    Promise.all([api.listEntries(), api.listCategories()])
      .then(([entries, categories]) => setLoad({ state: "ready", entries, categories }))
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
  }, []);

  useEffect(reload, [reload]);

  const closeAndReload = () => {
    setForm({ kind: "none" });
    reload();
  };

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.entries.length} Entries</p>}
        {load.state === "ready" && form.kind === "none" && (
          <button className="push-right" onClick={() => setForm({ kind: "add" })}>
            Add Entry
          </button>
        )}
      </header>
      <VaultView
        load={load}
        form={form}
        onEdit={(entry) => setForm({ kind: "edit", entry })}
        onDone={closeAndReload}
        onCancel={() => setForm({ kind: "none" })}
      />
    </main>
  );
}

function VaultView({
  load,
  form,
  onEdit,
  onDone,
  onCancel,
}: {
  load: LoadState;
  form: OpenForm;
  onEdit: (entry: Entry) => void;
  onDone: () => void;
  onCancel: () => void;
}) {
  switch (load.state) {
    case "loading":
      return <p className="status">Loading…</p>;
    case "error":
      return <p className="status error">Could not load the Vault: {load.message}</p>;
    case "ready":
      return (
        <>
          {form.kind !== "none" && (
            <EntryForm
              // A fresh form per Entry, so switching Entries resets the fields.
              key={form.kind === "edit" ? form.entry.repoSlug.toLowerCase() : "add"}
              categories={load.categories}
              entry={form.kind === "edit" ? form.entry : undefined}
              onSaved={onDone}
              onDeleted={onDone}
              onCancel={onCancel}
            />
          )}
          {load.entries.length === 0 ? (
            <p className="status">The Vault is empty.</p>
          ) : (
            <ul className="cards">
              {load.entries.map((entry) => (
                <EntryCard key={entry.repoSlug.toLowerCase()} entry={entry} onEdit={() => onEdit(entry)} />
              ))}
            </ul>
          )}
        </>
      );
  }
}

function EntryCard({ entry, onEdit }: { entry: Entry; onEdit: () => void }) {
  return (
    <li className="card">
      <span className="category">{entry.category}</span>
      <h2>{entry.displayName}</h2>
      <a className="slug" href={entry.url} target="_blank" rel="noreferrer">
        {entry.repoSlug}
      </a>
      {entry.summary && <p className="summary">{entry.summary}</p>}
      <div className="card-actions">
        <button type="button" className="secondary" onClick={onEdit} aria-label={`Edit ${entry.displayName}`}>
          Edit
        </button>
      </div>
    </li>
  );
}

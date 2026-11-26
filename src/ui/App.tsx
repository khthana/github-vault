import { useCallback, useEffect, useState } from "react";
import type { CategoryUsage, Entry } from "../vault/shared";
import { api } from "./api";
import { CategoryManager } from "./CategoryManager";
import { EntryForm } from "./EntryForm";

type LoadState =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; entries: Entry[]; categories: CategoryUsage[] };

/** The panel open above the cards: none, the add form, the edit form for one Entry, or Categories. */
type Panel = { kind: "none" } | { kind: "add" } | { kind: "edit"; entry: Entry } | { kind: "categories" };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });
  const [panel, setPanel] = useState<Panel>({ kind: "none" });

  const reload = useCallback(() => {
    Promise.all([api.listEntries(), api.listCategories()])
      .then(([entries, categories]) => setLoad({ state: "ready", entries, categories }))
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
  }, []);

  useEffect(reload, [reload]);

  const closeAndReload = () => {
    setPanel({ kind: "none" });
    reload();
  };

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.entries.length} Entries</p>}
        {load.state === "ready" && panel.kind === "none" && (
          <span className="push-right row-actions">
            <button className="secondary" onClick={() => setPanel({ kind: "categories" })}>
              Categories
            </button>
            <button onClick={() => setPanel({ kind: "add" })}>Add Entry</button>
          </span>
        )}
      </header>
      <VaultView
        load={load}
        panel={panel}
        onEdit={(entry) => setPanel({ kind: "edit", entry })}
        onDone={closeAndReload}
        onCancel={() => setPanel({ kind: "none" })}
        onChanged={reload}
      />
    </main>
  );
}

function VaultView({
  load,
  panel,
  onEdit,
  onDone,
  onCancel,
  onChanged,
}: {
  load: LoadState;
  panel: Panel;
  onEdit: (entry: Entry) => void;
  onDone: () => void;
  onCancel: () => void;
  onChanged: () => void;
}) {
  switch (load.state) {
    case "loading":
      return <p className="status">Loading…</p>;
    case "error":
      return <p className="status error">Could not load the Vault: {load.message}</p>;
    case "ready":
      return (
        <>
          {panel.kind === "categories" && (
            <CategoryManager categories={load.categories} onChanged={onChanged} onClose={onCancel} />
          )}
          {(panel.kind === "add" || panel.kind === "edit") && (
            <EntryForm
              // A fresh form per Entry, so switching Entries resets the fields.
              key={panel.kind === "edit" ? panel.entry.repoSlug.toLowerCase() : "add"}
              categories={load.categories.map((category) => category.name)}
              entry={panel.kind === "edit" ? panel.entry : undefined}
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

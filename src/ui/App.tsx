import { useCallback, useEffect, useState } from "react";
import type { CategoryUsage, Entry, UnsyncedChange } from "../vault/shared";
import { api } from "./api";
import { CategoryManager } from "./CategoryManager";
import { EntryForm } from "./EntryForm";
import { SyncPanel } from "./SyncPanel";

type LoadState =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; entries: Entry[]; categories: CategoryUsage[] };

/** The panel open above the cards: none, the add form, the edit form for one Entry, Categories, or Sync. */
type Panel =
  | { kind: "none" }
  | { kind: "add" }
  | { kind: "edit"; entry: Entry }
  | { kind: "categories" }
  | { kind: "sync" };

/** Unsynced Changes, or why they can't be read (e.g. the folder is not a git repository). */
type UnsyncedState = { changes: UnsyncedChange[] } | { problem: string };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });
  const [panel, setPanel] = useState<Panel>({ kind: "none" });
  const [unsynced, setUnsynced] = useState<UnsyncedState>({ changes: [] });

  const reload = useCallback(() => {
    Promise.all([api.listEntries(), api.listCategories()])
      .then(([entries, categories]) => setLoad({ state: "ready", entries, categories }))
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
    // Browsing and editing still work when git can't be read; only Sync is unavailable.
    api
      .unsyncedChanges()
      .then((changes) => setUnsynced({ changes }))
      .catch((e: Error) => setUnsynced({ problem: e.message }));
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
            <UnsyncedIndicator unsynced={unsynced} onOpen={() => setPanel({ kind: "sync" })} />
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
        unsyncedChanges={"changes" in unsynced ? unsynced.changes : []}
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
  unsyncedChanges,
}: {
  load: LoadState;
  panel: Panel;
  onEdit: (entry: Entry) => void;
  onDone: () => void;
  onCancel: () => void;
  onChanged: () => void;
  unsyncedChanges: UnsyncedChange[];
}) {
  switch (load.state) {
    case "loading":
      return <p className="status">Loading…</p>;
    case "error":
      return <p className="status error">Could not load the Vault: {load.message}</p>;
    case "ready":
      return (
        <>
          {panel.kind === "sync" && <SyncPanel changes={unsyncedChanges} onSynced={onChanged} onClose={onCancel} />}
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

function UnsyncedIndicator({ unsynced, onOpen }: { unsynced: UnsyncedState; onOpen: () => void }) {
  if ("problem" in unsynced) {
    return (
      <span className="hint error" title={unsynced.problem}>
        Sync unavailable
      </span>
    );
  }
  const count = unsynced.changes.length;
  return (
    <button className={count > 0 ? "unsynced" : "secondary"} onClick={onOpen}>
      {count === 0 ? "Synced" : `${count} Unsynced ${count === 1 ? "Change" : "Changes"}`}
    </button>
  );
}

import { useCallback, useEffect, useState } from "react";
import type { Entry } from "../vault/shared";
import { AddEntryForm } from "./AddEntryForm";
import { api } from "./api";

type LoadState =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; entries: Entry[]; categories: string[] };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });
  const [adding, setAdding] = useState(false);

  const reload = useCallback(() => {
    Promise.all([api.listEntries(), api.listCategories()])
      .then(([entries, categories]) => setLoad({ state: "ready", entries, categories }))
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
  }, []);

  useEffect(reload, [reload]);

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.entries.length} Entries</p>}
        {load.state === "ready" && !adding && (
          <button className="push-right" onClick={() => setAdding(true)}>
            Add Entry
          </button>
        )}
      </header>
      <VaultView
        load={load}
        adding={adding}
        onAdded={() => {
          setAdding(false);
          reload();
        }}
        onCancel={() => setAdding(false)}
      />
    </main>
  );
}

function VaultView({
  load,
  adding,
  onAdded,
  onCancel,
}: {
  load: LoadState;
  adding: boolean;
  onAdded: () => void;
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
          {adding && <AddEntryForm categories={load.categories} onAdded={onAdded} onCancel={onCancel} />}
          {load.entries.length === 0 ? (
            <p className="status">The Vault is empty.</p>
          ) : (
            <ul className="cards">
              {load.entries.map((entry) => (
                <EntryCard key={entry.repoSlug.toLowerCase()} entry={entry} />
              ))}
            </ul>
          )}
        </>
      );
  }
}

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <li className="card">
      <span className="category">{entry.category}</span>
      <h2>{entry.displayName}</h2>
      <a className="slug" href={entry.url} target="_blank" rel="noreferrer">
        {entry.repoSlug}
      </a>
      {entry.summary && <p className="summary">{entry.summary}</p>}
    </li>
  );
}

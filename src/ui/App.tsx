import { useEffect, useState } from "react";
import type { Entry } from "../vault/vault";

type LoadState = { state: "loading" } | { state: "error"; message: string } | { state: "ready"; entries: Entry[] };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });

  useEffect(() => {
    fetch("/api/entries")
      .then(async (r) => {
        const body = await r.json();
        if (!r.ok) throw new Error(body.error ?? r.statusText);
        setLoad({ state: "ready", entries: body as Entry[] });
      })
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
  }, []);

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.entries.length} Entries</p>}
      </header>
      {load.state === "loading" && <p className="status">Loading…</p>}
      {load.state === "error" && <p className="status error">Could not load the Vault: {load.message}</p>}
      {load.state === "ready" && load.entries.length === 0 && <p className="status">The Vault is empty.</p>}
      {load.state === "ready" && (
        <ul className="cards">
          {load.entries.map((e) => (
            <EntryCard key={e.repoSlug} entry={e} />
          ))}
        </ul>
      )}
    </main>
  );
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

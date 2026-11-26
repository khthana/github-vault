import type { ReactNode } from "react";
import type { Entry } from "../vault/shared";

/** The card list both the editor and the public site show; the editor adds its own actions to each card. */
export function EntryCards({ entries, actions }: { entries: Entry[]; actions?: (entry: Entry) => ReactNode }) {
  if (entries.length === 0) return <p className="status">The Vault is empty.</p>;
  return (
    <ul className="cards">
      {entries.map((entry) => (
        <li className="card" key={entry.repoSlug.toLowerCase()}>
          <span className="category">{entry.category}</span>
          <h2>{entry.displayName}</h2>
          <a className="slug" href={entry.url} target="_blank" rel="noreferrer">
            {entry.repoSlug}
          </a>
          {entry.summary && <p className="summary">{entry.summary}</p>}
          {actions && <div className="card-actions">{actions(entry)}</div>}
        </li>
      ))}
    </ul>
  );
}

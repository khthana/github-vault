import type { ReactNode } from "react";
import type { Entry } from "../vault/shared";

interface Props {
  entries: Entry[];
  emptyText: string;
  /** The link that opens an Entry's detail view. */
  detailHref: (entry: Entry) => string;
  /** Extra controls on each card (the editor's Edit button). */
  actions?: (entry: Entry) => ReactNode;
}

/** The card list both the editor and the public site show. */
export function EntryCards({ entries, emptyText, detailHref, actions }: Props) {
  if (entries.length === 0) return <p className="status">{emptyText}</p>;
  return (
    <ul className="cards">
      {entries.map((entry) => (
        <li className="card" key={entry.repoSlug.toLowerCase()}>
          <span className="category">{entry.category}</span>
          <h2>
            <a className="card-link" href={detailHref(entry)}>
              {entry.displayName}
            </a>
          </h2>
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

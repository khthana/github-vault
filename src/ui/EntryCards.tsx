import type { ReactNode } from "react";
import type { FoundEntry } from "../vault/browse";
import type { Entry } from "../vault/shared";
import { TagList } from "./TagList";

interface Props {
  found: FoundEntry[];
  emptyText: string;
  /** The link that opens an Entry's detail view. */
  detailHref: (entry: Entry) => string;
  /** The list with a Tag added to its filter, or taken out if it is there. */
  tagHref: (tag: string) => string;
  /** Tags the list is filtered by. */
  chosenTags: string[];
  /** Extra controls on each card (the editor's Edit button). */
  actions?: (entry: Entry) => ReactNode;
}

/** The card list both the editor and the public site show. */
export function EntryCards({ found, emptyText, detailHref, tagHref, chosenTags, actions }: Props) {
  if (found.length === 0) return <p className="status">{emptyText}</p>;
  return (
    <ul className="cards">
      {found.map(({ entry, passage }) => (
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
          {passage && (
            <p className="passage">
              {passage.map(({ text, matched }, i) => (matched ? <mark key={i}>{text}</mark> : text))}
            </p>
          )}
          <TagList tags={entry.tags} tagHref={tagHref} chosen={chosenTags} />
          {actions && <div className="card-actions">{actions(entry)}</div>}
        </li>
      ))}
    </ul>
  );
}

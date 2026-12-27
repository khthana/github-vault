import type { ReactNode } from "react";
import type { FoundEntry } from "../vault/browse";
import type { ListedEntry } from "../vault/shared";
import { FactsLine } from "./FactsLine";
import { TagList } from "./TagList";
import { UpstreamMark } from "./UpstreamMark";

interface Props<E extends ListedEntry> {
  found: FoundEntry<E>[];
  emptyText: string;
  /** The link that opens an Entry's detail view. */
  detailHref: (entry: E) => string;
  /** The list with a Tag added to its filter, or taken out if it is there. */
  tagHref: (tag: string) => string;
  /** Tags the list is filtered by. */
  chosenTags: string[];
  /** Extra controls on each card (the editor's Edit button). */
  actions?: (entry: E) => ReactNode;
}

/** The card list both the editor and the public site show. */
export function EntryCards<E extends ListedEntry>({ found, emptyText, detailHref, tagHref, chosenTags, actions }: Props<E>) {
  if (found.length === 0) return <p className="status">{emptyText}</p>;
  return (
    <ul className="cards">
      {found.map(({ entry, passage }) => (
        <li className="card" key={entry.repoSlug.toLowerCase()} data-repo-slug={entry.repoSlug}>
          <span className="category">{entry.category}</span>
          <h2>
            <a className="card-link" href={detailHref(entry)}>
              {entry.displayName}
            </a>
          </h2>
          <a className="slug" href={entry.url} target="_blank" rel="noreferrer">
            {entry.repoSlug}
          </a>
          <UpstreamMark entry={entry} />
          <FactsLine entry={entry} form="short" />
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

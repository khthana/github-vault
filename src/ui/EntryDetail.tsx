import { useEffect, useRef, type ReactNode } from "react";
import type { Entry } from "../vault/shared";
import { Markdown } from "./Markdown";
import { TagList } from "./TagList";

interface Props {
  entry: Entry;
  /** The list as it was (search, filter, sort) before this Entry was opened. */
  backHref: string;
  /** The list of every Entry that has the Tag. */
  tagHref: (tag: string) => string;
  actions?: (entry: Entry) => ReactNode;
}

/** One Entry in full: its Description rendered as sanitised Markdown, and a way to the repository. */
export function EntryDetail({ entry, backHref, tagHref, actions }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);

  // A new view: start at its top, and tell keyboard and screen-reader users where they are.
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
  }, [entry.repoSlug]);

  return (
    <article className="detail">
      <a className="back" href={backHref}>
        ← All Entries
      </a>
      <span className="category">{entry.category}</span>
      <h2 ref={heading} tabIndex={-1}>
        {entry.displayName}
      </h2>
      <p className="slug">{entry.repoSlug}</p>
      {entry.summary && <p className="detail-summary">{entry.summary}</p>}
      <TagList tags={entry.tags} tagHref={tagHref} />
      <div className="row-actions">
        <a className="button" href={entry.url} target="_blank" rel="noreferrer">
          Open on GitHub
        </a>
        {actions?.(entry)}
        <span className="hint push-right">Added {entry.addedDate}</span>
      </div>
      {entry.description.trim() ? <Markdown source={entry.description} /> : <p className="hint">No Description yet.</p>}
    </article>
  );
}

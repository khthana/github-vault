import { useEffect, useRef, type ReactNode } from "react";
import type { ListedEntry } from "../vault/shared";
import { DescriptionsStatus } from "./DescriptionsStatus";
import { FactsLine } from "./FactsLine";
import { Markdown } from "./Markdown";
import { TagList } from "./TagList";
import { UpstreamMark } from "./UpstreamMark";
import type { DescriptionsState } from "./useSnapshot";

interface Props<E extends ListedEntry> {
  entry: E;
  descriptions: DescriptionsState;
  /** The list of Related Entries; above the Description, so that it stays in place when that arrives. */
  related: ReactNode;
  /** The list as it was (search, filter, sort) before this Entry was opened. */
  backHref: string;
  /** The list of every Entry that has the Tag. */
  tagHref: (tag: string) => string;
  actions?: (entry: E) => ReactNode;
}

/** One Entry in full: its Description rendered as sanitised Markdown, and a way to the repository. */
export function EntryDetail<E extends ListedEntry>({ entry, descriptions, related, backHref, tagHref, actions }: Props<E>) {
  const heading = useRef<HTMLHeadingElement>(null);

  // A new view: start at its top, and tell keyboard and screen-reader users where they are.
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus();
  }, [entry.repoSlug]);

  return (
    <article className="detail" data-repo-slug={entry.repoSlug}>
      <a className="back" href={backHref}>
        ← All Entries
      </a>
      <span className="category">{entry.category}</span>
      <h2 ref={heading} tabIndex={-1}>
        {entry.displayName}
      </h2>
      <p className="slug">{entry.repoSlug}</p>
      <UpstreamMark entry={entry} />
      {entry.gitHubFacts?.notFound === "repository" && (
        <p className="hint">It may be deleted, moved or private: GitHub answers the same for all of these.</p>
      )}
      <FactsLine entry={entry} form="full" />
      {entry.summary && <p className="detail-summary">{entry.summary}</p>}
      <TagList tags={entry.tags} tagHref={tagHref} />
      <div className="row-actions">
        <a className="button" href={entry.url} target="_blank" rel="noreferrer">
          Open on GitHub
        </a>
        {actions?.(entry)}
        <span className="hint push-right">Added {entry.addedDate}</span>
      </div>
      {related}
      <DescriptionsStatus descriptions={descriptions} loadingText="Loading the Description…" failedText="Could not load the Description." />
      {entry.description !== undefined &&
        (entry.description.trim() ? <Markdown source={entry.description} /> : <p className="hint">No Description yet.</p>)}
    </article>
  );
}

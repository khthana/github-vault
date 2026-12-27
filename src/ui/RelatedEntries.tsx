import { useMemo } from "react";
import { relatedEntries } from "../vault/related";
import type { ListedEntry, RelatedEntry } from "../vault/shared";

interface Props {
  entry: ListedEntry;
  /** Every Entry of the Vault. */
  entries: ListedEntry[];
  detailHref: (entry: RelatedEntry) => string;
}

/** The Entries related to one, each with the reasons; nothing when there are none. */
export function RelatedEntries({ entry, entries, detailHref }: Props) {
  const related = useMemo(() => entry.related ?? relatedEntries(entry, entries), [entry, entries]);
  if (related.length === 0) return null;
  return (
    <section className="related" aria-labelledby="related-heading">
      <h3 id="related-heading">Related Entries</h3>
      <ul>
        {related.map((other) => (
          <li key={other.repoSlug.toLowerCase()}>
            <a href={detailHref(other)}>{other.displayName}</a> <span className="hint">{other.reasons.join(" · ")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { browseEntries, routeHash, sortInEffect, sortsOffered, toggleTag, toSort, type BrowseState, type Route, type Sort } from "../vault/browse";
import { sameRepoSlug } from "../vault/repoSlug";
import { sameCategory, type CategoryUsage, type ListedEntry } from "../vault/shared";
import { needsAttention } from "../vault/upstream";
import { DescriptionsStatus } from "./DescriptionsStatus";
import { EntryCards } from "./EntryCards";
import { EntryDetail } from "./EntryDetail";
import { focusCard } from "./entryFocus";
import { RelatedEntries } from "./RelatedEntries";
import { RemovableTag } from "./TagList";
import { useRoute, type NavigateOptions } from "./useRoute";
import type { DescriptionsState } from "./useSnapshot";

/** Changes the list's search, filters or sort. */
type UpdateBrowse = (changes: Partial<BrowseState>, options?: NavigateOptions) => void;

interface Props<E extends ListedEntry> {
  entries: E[];
  categories: CategoryUsage[];
  /** Given when the Descriptions load after the list; otherwise the Entries already have them. */
  descriptions?: DescriptionsState;
  /** Extra controls for one Entry, on its card and its detail view (the editor's Edit button). */
  actions?: (entry: E) => ReactNode;
}

/** Search, filters, sort and Entry detail, the same in the editor and on the public site. */
export function VaultBrowser<E extends ListedEntry>({ entries, categories, descriptions = { state: "ready" }, actions }: Props<E>) {
  const [route, navigate] = useRoute();
  useReturnToCard(route);
  const { browse } = route;
  // Not while one Entry is shown: searching for a list nobody sees would only delay it.
  const listed = route.view === "list";
  const shown = useMemo(() => (listed ? browseEntries(entries, browse) : []), [listed, entries, browse]);

  const attentionCount = useMemo(() => entries.filter(needsAttention).length, [entries]);

  const detailHref = ({ repoSlug }: { repoSlug: string }) => routeHash({ view: "entry", repoSlug, browse });

  if (route.view === "entry") {
    const entry = entries.find((candidate) => sameRepoSlug(candidate.repoSlug, route.repoSlug));
    const backHref = routeHash({ view: "list", browse });
    if (!entry) {
      return (
        <p className="status">
          {route.repoSlug} is not in the Vault. <a href={backHref}>Back to the list</a>
        </p>
      );
    }
    // From one Entry a Tag leads to all that share it, whatever the list was narrowed to before.
    const tagHref = (tag: string) => routeHash({ view: "list", browse: { query: "", tags: [tag], sort: browse.sort } });
    return (
      <EntryDetail
        entry={entry}
        descriptions={descriptions}
        related={<RelatedEntries entry={entry} entries={entries} detailHref={detailHref} />}
        backHref={backHref}
        tagHref={tagHref}
        actions={actions}
      />
    );
  }

  const update: UpdateBrowse = (changes, options) =>
    navigate({ view: "list", browse: { ...browse, ...changes } }, options);

  return (
    <>
      <BrowseControls browse={browse} categories={categories} attentionCount={attentionCount} update={update} />
      <DescriptionsStatus
        descriptions={descriptions}
        loadingText={browse.query.trim() === "" ? undefined : "Descriptions are still loading; search doesn't cover them yet."}
        failedText="Could not load the Descriptions, so search doesn't cover them."
      />
      {entries.length > 0 && shown.length < entries.length && (
        <p className="hint result-count" aria-live="polite">
          {shown.length} of {entries.length} Entries
        </p>
      )}
      <EntryCards
        found={shown}
        emptyText={entries.length === 0 ? "The Vault is empty." : "No Entries match."}
        detailHref={detailHref}
        tagHref={(tag) => routeHash({ view: "list", browse: toggleTag(browse, tag) })}
        chosenTags={browse.tags ?? []}
        actions={actions}
      />
    </>
  );
}

/**
 * Back in the list an Entry was opened from, the reader carries on at that Entry's card, also after going on to
 * Related Entries. The browser can't do this: it puts the scroll position back while the page still shows the Entry,
 * which is usually shorter than the list.
 */
function useReturnToCard(route: Route): void {
  const before = useRef(route);
  /** The Entry opened from the list; none when the page was opened at an Entry. */
  const opened = useRef<string>(undefined);
  useEffect(() => {
    const left = before.current;
    before.current = route;
    if (left.view === "list") {
      if (route.view === "entry") opened.current = route.repoSlug;
      return;
    }
    if (route.view === "entry") return;
    const first = opened.current;
    opened.current = undefined;
    // Another list, such as that of a Tag, is not one the reader was in.
    if (routeHash({ ...left, view: "list" }) !== routeHash(route)) return;
    if (first === undefined || !focusCard(first)) focusCard(left.repoSlug);
  }, [route]);
}

const SORT_LABELS: Record<Sort, string> = { best: "Best match", name: "Name", newest: "Newest first", stars: "Most stars", active: "Recently active" };

interface BrowseControlsProps {
  browse: BrowseState;
  categories: CategoryUsage[];
  /** How many Entries of the whole Vault need attention. */
  attentionCount: number;
  update: UpdateBrowse;
}

function BrowseControls({ browse, categories, attentionCount, update }: BrowseControlsProps) {
  const form = useRef<HTMLFormElement>(null);
  const { category, tags = [] } = browse;
  const known = category === undefined ? undefined : categories.find((c) => sameCategory(c.name, category));
  // A link may name a Category that no longer exists; keep it listed so the filter stays visible.
  const missing = category !== undefined && known === undefined;
  return (
    <form className="browse-controls" role="search" ref={form} tabIndex={-1} onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        aria-label="Search Entries"
        placeholder="Search everything"
        value={browse.query}
        onChange={(e) => update({ query: e.target.value }, { replace: true })}
      />
      <select
        aria-label="Category"
        value={known?.name ?? category ?? ""}
        onChange={(e) => update({ category: e.target.value === "" ? undefined : e.target.value })}
      >
        <option value="">All Categories</option>
        {categories.map((usage) => (
          <option key={usage.name} value={usage.name}>
            {usage.name} ({usage.entryCount})
          </option>
        ))}
        {missing && <option value={category}>{category} (0)</option>}
      </select>
      <select aria-label="Sort" value={sortInEffect(browse)} onChange={(e) => update({ sort: toSort(e.target.value) ?? browse.sort })}>
        {sortsOffered(browse).map((sort) => (
          <option key={sort} value={sort}>
            {SORT_LABELS[sort]}
          </option>
        ))}
      </select>
      {(attentionCount > 0 || browse.attention) && (
        <label className="attention" title="Missing, renamed or archived on GitHub">
          <input type="checkbox" checked={browse.attention ?? false} onChange={(e) => update({ attention: e.target.checked || undefined })} />
          Needs attention ({attentionCount})
        </label>
      )}
      {tags.length > 0 && (
        <ul className="tags" aria-label="Filtered by Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <RemovableTag
                tag={tag}
                onRemove={() => {
                  update(toggleTag(browse, tag));
                  form.current?.focus(); // the button disappears; the keyboard stays with the filters
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

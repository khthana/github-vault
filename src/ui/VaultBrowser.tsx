import { useMemo, type ReactNode } from "react";
import { browseEntries, isSearching, routeHash, SORTS, sortInEffect, toSort, type BrowseState, type Sort } from "../vault/browse";
import { sameRepoSlug } from "../vault/repoSlug";
import { sameCategory, type CategoryUsage, type Entry } from "../vault/shared";
import { EntryCards } from "./EntryCards";
import { EntryDetail } from "./EntryDetail";
import { useRoute, type NavigateOptions } from "./useRoute";

/** Changes the list's search, Category filter or sort. */
type UpdateBrowse = (changes: Partial<BrowseState>, options?: NavigateOptions) => void;

interface Props {
  entries: Entry[];
  categories: CategoryUsage[];
  /** Extra controls for one Entry, on its card and its detail view (the editor's Edit button). */
  actions?: (entry: Entry) => ReactNode;
}

/** Search, Category filter, sort and Entry detail, the same in the editor and on the public site. */
export function VaultBrowser({ entries, categories, actions }: Props) {
  const [route, navigate] = useRoute();
  const { browse } = route;
  const shown = useMemo(() => browseEntries(entries, browse), [entries, browse]);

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
    return <EntryDetail entry={entry} backHref={backHref} actions={actions} />;
  }

  const update: UpdateBrowse = (changes, options) =>
    navigate({ view: "list", browse: { ...browse, ...changes } }, options);

  return (
    <>
      <BrowseControls browse={browse} categories={categories} update={update} />
      {entries.length > 0 && shown.length < entries.length && (
        <p className="hint result-count" aria-live="polite">
          {shown.length} of {entries.length} Entries
        </p>
      )}
      <EntryCards
        found={shown}
        emptyText={entries.length === 0 ? "The Vault is empty." : "No Entries match."}
        detailHref={(entry) => routeHash({ view: "entry", repoSlug: entry.repoSlug, browse })}
        actions={actions}
      />
    </>
  );
}

const SORT_LABELS: Record<Sort, string> = { best: "Best match", name: "Name", newest: "Newest first" };

interface BrowseControlsProps {
  browse: BrowseState;
  categories: CategoryUsage[];
  update: UpdateBrowse;
}

function BrowseControls({ browse, categories, update }: BrowseControlsProps) {
  const { category } = browse;
  const known = category === undefined ? undefined : categories.find((c) => sameCategory(c.name, category));
  // A link may name a Category that no longer exists; keep it listed so the filter stays visible.
  const missing = category !== undefined && known === undefined;
  const sorts = SORTS.filter((sort) => sort !== "best" || isSearching(browse));
  return (
    <form className="browse-controls" role="search" onSubmit={(e) => e.preventDefault()}>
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
        {sorts.map((sort) => (
          <option key={sort} value={sort}>
            {SORT_LABELS[sort]}
          </option>
        ))}
      </select>
    </form>
  );
}

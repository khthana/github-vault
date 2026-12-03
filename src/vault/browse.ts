/**
 * Browsing the Vault: search, Category filter, sort, and the URL that links to each view.
 * Browser-safe; the editor and the public site both browse through this, so they behave the same.
 */
import { sameCategory, type Entry } from "./shared";

export const SORTS = ["name", "newest"] as const;
/** `name`: by Display Name. `newest`: by Added Date, newest first. */
export type Sort = (typeof SORTS)[number];

export interface BrowseState {
  /** Matched anywhere in the Display Name, Repo Slug or Summary; blank shows everything. */
  query: string;
  /** Show only this Category; undefined shows all. */
  category?: string;
  sort: Sort;
}

export const DEFAULT_BROWSE: BrowseState = { query: "", sort: "name" };

/** The list (searched, filtered, sorted), or one Entry's detail with the list state to return to. */
export type Route = { view: "list"; browse: BrowseState } | { view: "entry"; repoSlug: string; browse: BrowseState };

export function browseEntries(entries: Entry[], { query, category, sort }: BrowseState): Entry[] {
  const wanted = searchable(query.trim());
  return entries
    .filter((entry) => category === undefined || sameCategory(entry.category, category))
    .filter((entry) => wanted === "" || [entry.displayName, entry.repoSlug, entry.summary].some((text) => searchable(text).includes(wanted)))
    .sort(sort === "newest" ? byNewest : byName);
}

/**
 * Case-insensitive, and one form per character: Thai SARA AM (ำ) may be typed as one code point or as
 * NIKHAHIT + SARA AA, and NFKC turns both into the same sequence.
 */
function searchable(text: string): string {
  return text.normalize("NFKC").toLocaleLowerCase();
}

const collator = new Intl.Collator(undefined, { sensitivity: "base", numeric: true });

function byName(a: Entry, b: Entry): number {
  return collator.compare(a.displayName, b.displayName) || collator.compare(a.repoSlug, b.repoSlug);
}

function byNewest(a: Entry, b: Entry): number {
  return b.addedDate.localeCompare(a.addedDate) || byName(a, b);
}

const ENTRY_PREFIX = "/entry/";

/** A Sort named in a link or a form control, if it is one. */
export function toSort(text: string | null): Sort | undefined {
  return SORTS.find((known) => known === text);
}

/**
 * Hash routes, so every view has a link that works on GitHub Pages without server rewrites:
 * `#/?q=…&category=…&sort=newest` for the list, `#/entry/<Repo Slug>?…` for an Entry.
 */
export function routeHash(route: Route): string {
  const params = new URLSearchParams();
  if (route.browse.query) params.set("q", route.browse.query);
  if (route.browse.category !== undefined) params.set("category", route.browse.category);
  if (route.browse.sort !== DEFAULT_BROWSE.sort) params.set("sort", route.browse.sort);
  const query = params.toString() ? `?${params}` : "";
  const path = route.view === "entry" ? ENTRY_PREFIX + route.repoSlug.split("/").map(encodeURIComponent).join("/") : "/";
  return `#${path}${query}`;
}

/** Any hash, including one typed or edited by hand: what it doesn't recognise falls back to the defaults. */
export function parseRoute(hash: string): Route {
  const [path = "", query = ""] = hash.replace(/^#/, "").split("?", 2);
  const params = new URLSearchParams(query);
  const category = params.get("category");
  const browse: BrowseState = {
    query: params.get("q") ?? "",
    ...(category === null ? {} : { category }),
    sort: toSort(params.get("sort")) ?? DEFAULT_BROWSE.sort,
  };

  const repoSlug = path.startsWith(ENTRY_PREFIX) ? decoded(path.slice(ENTRY_PREFIX.length)) : undefined;
  return repoSlug ? { view: "entry", repoSlug, browse } : { view: "list", browse };
}

/** A hand-edited link may hold a broken %-escape; treat it as no Repo Slug at all. */
function decoded(text: string): string | undefined {
  try {
    return decodeURIComponent(text) || undefined;
  } catch {
    return undefined;
  }
}

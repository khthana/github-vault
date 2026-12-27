/**
 * Browsing the Vault: search, Category filter, sort, and the URL that links to each view.
 * Browser-safe; the editor and the public site both browse through this, so they behave the same.
 */
import { repositoryNameOf } from "./repoSlug";
import { fold, passageAround, plainLines, quotable, type PassagePart, type QuotableLine } from "./searchText";
import { sameCategory, type Entry } from "./shared";

export const SORTS = ["best", "name", "newest"] as const;
/** `best`: best match first, only while searching. `name`: by Display Name. `newest`: by Added Date, newest first. */
export type Sort = (typeof SORTS)[number];

export interface BrowseState {
  /** Words that must all appear somewhere in the Entry; blank shows everything. */
  query: string;
  /** Show only this Category; undefined shows all. */
  category?: string;
  /** The sort the curator chose; undefined leaves it to `sortInEffect`. */
  sort?: Sort;
}

export const DEFAULT_BROWSE: BrowseState = { query: "" };

/** The list (searched, filtered, sorted), or one Entry's detail with the list state to return to. */
export type Route = { view: "list"; browse: BrowseState } | { view: "entry"; repoSlug: string; browse: BrowseState };

/** One Entry in a browsed list. */
export interface FoundEntry {
  entry: Entry;
  /** The part of the Description that matched, when a word was found nowhere better. */
  passage?: PassagePart[];
}

export function browseEntries(entries: Entry[], browse: BrowseState): FoundEntry[] {
  const { category } = browse;
  const search = readQuery(browse.query);
  const order = { best: byBestMatch, name: byName, newest: byNewest }[sortInEffect(browse)];
  return entries
    .filter((entry) => category === undefined || sameCategory(entry.category, category))
    .flatMap((entry) => matchOf(entry, search) ?? [])
    .sort(order)
    .map(({ entry, inDescription }) =>
      inDescription.length === 0 ? { entry } : { entry, passage: passageOf(entry, inDescription, search.words) },
    );
}

/** Whether there is anything to search for. */
export function isSearching({ query }: BrowseState): boolean {
  return query.trim() !== "";
}

/** The sort the list uses: the chosen one, else best match while searching and name otherwise. */
export function sortInEffect(browse: BrowseState): Sort {
  const { sort } = browse;
  if (sort === undefined || (sort === "best" && !isSearching(browse))) return isSearching(browse) ? "best" : "name";
  return sort;
}

interface Search {
  /** Folded and without repeats. */
  words: string[];
  /** The words as typed, together: a name that holds all of them in order is the most obvious match. */
  phrase: string;
}

function readQuery(query: string): Search {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return { words: [...new Set(words)], phrase: words.join(" ") };
}

/** Where a word was found, best place first. The gap is for Tags. */
const PLACE = { nameExact: 0, namePrefix: 1, name: 2, summary: 4, description: 5 } as const;
type Place = (typeof PLACE)[keyof typeof PLACE];

/** An Entry's text, folded for searching. */
interface Searchable {
  /** Display Name, repository name and whole Repo Slug. */
  names: string[];
  summary: string;
  description: string;
  /** The Description as it reads, not folded, line for line with `description`. */
  lines: string[];
  /** The lines quoted so far, by position in `lines`. */
  quoted: Map<number, QuotableLine>;
}

/** Reading and folding Descriptions is the slow part of a search, so it is done once and not on each keystroke. */
const searchables = new WeakMap<Entry, Searchable>();

function searchable(entry: Entry): Searchable {
  let found = searchables.get(entry);
  if (!found) {
    const lines = plainLines(entry.description);
    found = {
      names: [fold(entry.displayName), fold(repositoryNameOf(entry.repoSlug)), fold(entry.repoSlug)],
      summary: fold(entry.summary),
      description: fold(lines.join("\n")),
      lines,
      quoted: new Map(),
    };
    searchables.set(entry, found);
  }
  return found;
}

function placeInNames(text: string, { names }: Searchable): Place | undefined {
  if (names.includes(text)) return PLACE.nameExact;
  if (names.some((name) => name.startsWith(text))) return PLACE.namePrefix;
  if (names.some((name) => name.includes(text))) return PLACE.name;
  return undefined;
}

function placeOf(word: string, text: Searchable): Place | undefined {
  const inNames = placeInNames(word, text);
  if (inNames !== undefined) return inNames;
  if (text.summary.includes(word)) return PLACE.summary;
  if (text.description.includes(word)) return PLACE.description;
  return undefined;
}

/** An Entry that has every word searched for. */
interface Match {
  entry: Entry;
  /** How far the Entry is from what was searched for; the lowest is the best match. */
  distance: number;
  /** The words found only in the Description. */
  inDescription: string[];
}

function matchOf(entry: Entry, { words, phrase }: Search): Match | undefined {
  if (words.length === 0) return { entry, distance: 0, inDescription: [] };
  const text = searchable(entry);
  let distance = 0;
  const inDescription: string[] = [];
  for (const word of words) {
    const place = placeOf(word, text);
    if (place === undefined) return undefined;
    if (place === PLACE.description) inDescription.push(word);
    distance += place;
  }
  // A name that holds the whole phrase comes before names that hold its words apart.
  const whole = words.length > 1 ? placeInNames(phrase, text) : undefined;
  return { entry, distance: whole === undefined ? distance : whole - PLACE.summary, inDescription };
}

/** The first line of the Description with one of the words that brought it here, with all `words` marked. */
function passageOf(entry: Entry, inDescription: string[], words: string[]): PassagePart[] {
  const { description, lines, quoted } = searchable(entry);
  const first = Math.min(...inDescription.map((word) => description.indexOf(word)));
  const position = description.slice(0, first).split("\n").length - 1;
  const line = quoted.get(position) ?? quotable(lines[position]!);
  quoted.set(position, line);
  return passageAround(line, words);
}

const collator = new Intl.Collator(undefined, { sensitivity: "base", numeric: true });

function byName({ entry: a }: Match, { entry: b }: Match): number {
  return collator.compare(a.displayName, b.displayName) || collator.compare(a.repoSlug, b.repoSlug);
}

function byNewest(a: Match, b: Match): number {
  return b.entry.addedDate.localeCompare(a.entry.addedDate) || byName(a, b);
}

function byBestMatch(a: Match, b: Match): number {
  return a.distance - b.distance || byName(a, b);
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
  if (route.browse.sort !== undefined) params.set("sort", route.browse.sort);
  const query = params.toString() ? `?${params}` : "";
  const path = route.view === "entry" ? ENTRY_PREFIX + route.repoSlug.split("/").map(encodeURIComponent).join("/") : "/";
  return `#${path}${query}`;
}

/** Any hash, including one typed or edited by hand: what it doesn't recognise falls back to the defaults. */
export function parseRoute(hash: string): Route {
  const [path = "", query = ""] = hash.replace(/^#/, "").split("?", 2);
  const params = new URLSearchParams(query);
  const category = params.get("category");
  const sort = toSort(params.get("sort"));
  const browse: BrowseState = {
    query: params.get("q") ?? "",
    ...(category === null ? {} : { category }),
    ...(sort === undefined ? {} : { sort }),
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

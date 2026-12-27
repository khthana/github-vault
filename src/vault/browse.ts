/**
 * Browsing the Vault: search, filters (Category, Tags and what needs attention), sort, and the URL that links to each view.
 * Browser-safe; the editor and the public site both browse through this, so they behave the same.
 */
import { repositoryNameOf } from "./repoSlug";
import { fold, passageAround, plainLines, quotable, type PassagePart, type QuotableLine } from "./searchText";
import { sameCategory, type ListedEntry } from "./shared";
import { normalTags } from "./tags";
import { needsAttention } from "./upstream";

/** In the order offered; the first one offered is used when none is chosen. */
const SORTS = ["best", "name", "newest", "stars", "active"] as const;
/**
 * `best`: best match first, only while searching. `name`: by Display Name. `newest`: by Added Date, newest first.
 * `stars`: most stars first. `active`: latest push first. In these two, Entries without those GitHub Facts come last.
 */
export type Sort = (typeof SORTS)[number];

export interface BrowseState {
  /** Words that must all appear somewhere in the Entry; blank shows everything. */
  query: string;
  /** Show only this Category; undefined shows all. */
  category?: string;
  /** Show only Entries that have all of these Tags. */
  tags?: string[];
  /** Show only Entries whose Upstream Status is missing, renamed or archived. */
  attention?: boolean;
  /** The chosen sort; undefined leaves it to `sortInEffect`. */
  sort?: Sort;
}

export const DEFAULT_BROWSE: BrowseState = { query: "" };

/** The list (searched, filtered, sorted), or one Entry's detail with the list state to return to. */
export type Route = { view: "list"; browse: BrowseState } | { view: "entry"; repoSlug: string; browse: BrowseState };

/** One Entry in a browsed list. */
export interface FoundEntry<E extends ListedEntry> {
  entry: E;
  /** The part of the Description that matched, when a word was found nowhere better. */
  passage?: PassagePart[];
}

/** While Descriptions are missing, the search covers everything else. */
export function browseEntries<E extends ListedEntry>(entries: E[], browse: BrowseState): FoundEntry<E>[] {
  const { category } = browse;
  const tags = normalTags(browse.tags ?? []);
  const search = readQuery(browse.query);
  const order = { best: byBestMatch, name: byName, newest: byNewest, stars: byStars, active: byLastPush }[sortInEffect(browse)];
  return entries
    .filter((entry) => category === undefined || sameCategory(entry.category, category))
    .filter((entry) => tags.every((tag) => entry.tags.includes(tag)))
    .filter((entry) => !browse.attention || needsAttention(entry))
    .flatMap((entry) => matchOf(entry, search) ?? [])
    .sort(order)
    .map(({ entry, inDescription }) =>
      inDescription.length === 0 ? { entry } : { entry, passage: passageOf(entry, inDescription, search.words) },
    );
}

/** The same view with a Tag added to its filter, or taken out if it is there. */
export function toggleTag(browse: BrowseState, tag: string): BrowseState {
  const { tags = [] } = browse;
  return { ...browse, tags: tags.includes(tag) ? tags.filter((other) => other !== tag) : [...tags, tag] };
}

/** The same view once a Tag is renamed (or merged into `to`), or removed. */
export function withTagReplaced(browse: BrowseState, from: string, to?: string): BrowseState {
  if (!browse.tags?.includes(from)) return browse;
  return { ...browse, tags: normalTags(browse.tags.flatMap((tag) => (tag !== from ? [tag] : to === undefined ? [] : [to]))) };
}

/** The sorts that make sense now: there is a best match only while searching. */
export function sortsOffered({ query }: BrowseState): Sort[] {
  return SORTS.filter((sort) => sort !== "best" || query.trim() !== "");
}

/** The sort the list uses: the chosen one if offered, else best match while searching and name otherwise. */
export function sortInEffect(browse: BrowseState): Sort {
  const offered = sortsOffered(browse);
  return offered.find((sort) => sort === browse.sort) ?? offered[0]!;
}

interface Search {
  /** Folded and without repeats. */
  words: string[];
  /** The words in the order typed: a name that holds them together is the most obvious match. */
  phrase: string;
}

function readQuery(query: string): Search {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return { words: [...new Set(words)], phrase: words.join(" ") };
}

/** Where something was found, best place first. */
const PLACE = { nameExact: 0, namePrefix: 1, name: 2, repoSlug: 3, tag: 4, summary: 5, description: 6 } as const;
type Place = (typeof PLACE)[keyof typeof PLACE];

/** An Entry's text, prepared for searching (folded) and for quoting. */
interface Searchable {
  /** Display Name and repository name. */
  names: string[];
  repoSlug: string;
  /** Each with a leading `#`, as shown, so that a Tag is also found when typed that way. */
  tags: string[];
  summary: string;
  description: string;
  /** The Description as it reads, not folded, line for line with `description`. */
  lines: string[];
  /** The lines quoted so far, by position in `lines`. */
  quoted: Map<number, QuotableLine>;
}

/** Reading and folding Descriptions is the slow part of a search, so it is done once and not on each keystroke. */
const searchables = new WeakMap<ListedEntry, Searchable>();

function searchable(entry: ListedEntry): Searchable {
  let found = searchables.get(entry);
  if (!found) {
    const lines = plainLines(entry.description ?? "");
    found = {
      names: [fold(entry.displayName), fold(repositoryNameOf(entry.repoSlug))],
      repoSlug: fold(entry.repoSlug),
      tags: entry.tags.map((tag) => fold(`#${tag}`)),
      summary: fold(entry.summary),
      description: fold(lines.join("\n")),
      lines,
      quoted: new Map(),
    };
    searchables.set(entry, found);
  }
  return found;
}

/** A Repo Slug counts as a name only when typed in full; otherwise its owner would outrank real names. */
function placeInNames(text: string, { names, repoSlug }: Searchable): Place | undefined {
  if (names.includes(text) || repoSlug === text) return PLACE.nameExact;
  if (names.some((name) => name.startsWith(text))) return PLACE.namePrefix;
  if (names.some((name) => name.includes(text))) return PLACE.name;
  if (repoSlug.includes(text)) return PLACE.repoSlug;
  return undefined;
}

function placeOf(word: string, text: Searchable): Place | undefined {
  const inNames = placeInNames(word, text);
  if (inNames !== undefined) return inNames;
  if (text.tags.some((tag) => tag.includes(word))) return PLACE.tag;
  if (text.summary.includes(word)) return PLACE.summary;
  if (text.description.includes(word)) return PLACE.description;
  return undefined;
}

/** An Entry that has every word searched for. Lower distances are better matches. */
interface Match<E extends ListedEntry = ListedEntry> {
  entry: E;
  /** How well a name holds the whole phrase; compared first, so names that hold its words apart come later. */
  phraseDistance: number;
  /** How well the words are placed, added up. */
  wordsDistance: number;
  /** The words found only in the Description. */
  inDescription: string[];
}

function matchOf<E extends ListedEntry>(entry: E, { words, phrase }: Search): Match<E> | undefined {
  if (words.length === 0) return { entry, phraseDistance: 0, wordsDistance: 0, inDescription: [] };
  const text = searchable(entry);
  let wordsDistance = 0;
  const inDescription: string[] = [];
  for (const word of words) {
    const place = placeOf(word, text);
    if (place === undefined) return undefined;
    if (place === PLACE.description) inDescription.push(word);
    wordsDistance += place;
  }
  return { entry, phraseDistance: placeInNames(phrase, text) ?? Infinity, wordsDistance, inDescription };
}

/** The first line of the Description with one of the words that brought it here, with all `words` marked. */
function passageOf(entry: ListedEntry, inDescription: string[], words: string[]): PassagePart[] {
  const { description, lines, quoted } = searchable(entry);
  const first = Math.min(...inDescription.map((word) => description.indexOf(word)));
  const position = description.slice(0, first).split("\n").length - 1;
  const line = quoted.get(position) ?? quotable(lines[position]!);
  quoted.set(position, line);
  return passageAround(line, inDescription, words);
}

const collator = new Intl.Collator(undefined, { sensitivity: "base", numeric: true });

function byName({ entry: a }: Match, { entry: b }: Match): number {
  return collator.compare(a.displayName, b.displayName) || collator.compare(a.repoSlug, b.repoSlug);
}

function byNewest(a: Match, b: Match): number {
  return b.entry.addedDate.localeCompare(a.entry.addedDate) || byName(a, b);
}

function byStars(a: Match, b: Match): number {
  return (b.entry.gitHubFacts?.stars ?? -1) - (a.entry.gitHubFacts?.stars ?? -1) || byName(a, b);
}

function byLastPush(a: Match, b: Match): number {
  return (b.entry.gitHubFacts?.lastPush ?? "").localeCompare(a.entry.gitHubFacts?.lastPush ?? "") || byName(a, b);
}

function byBestMatch(a: Match, b: Match): number {
  if (a.phraseDistance !== b.phraseDistance) return a.phraseDistance - b.phraseDistance;
  return a.wordsDistance - b.wordsDistance || byName(a, b);
}

const ENTRY_PREFIX = "/entry/";

/** A Sort named in a link or a form control, if it is one. */
export function toSort(text: string | null): Sort | undefined {
  return SORTS.find((known) => known === text);
}

/**
 * Hash routes, so every view has a link that works on GitHub Pages without server rewrites:
 * `#/?q=…&category=…&tag=…&tag=…&attention=yes&sort=newest` for the list, `#/entry/<Repo Slug>?…` for an Entry.
 * The editor's link to its add form is in `entryForm.ts`, so that the public site doesn't have it.
 */
export function routeHash(route: Route): string {
  const params = new URLSearchParams();
  if (route.browse.query) params.set("q", route.browse.query);
  if (route.browse.category !== undefined) params.set("category", route.browse.category);
  for (const tag of route.browse.tags ?? []) params.append("tag", tag);
  if (route.browse.attention) params.set("attention", "yes");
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
  const tags = normalTags(params.getAll("tag"));
  const sort = toSort(params.get("sort"));
  const browse: BrowseState = {
    query: params.get("q") ?? "",
    ...(category === null ? {} : { category }),
    ...(tags.length === 0 ? {} : { tags }),
    ...(params.get("attention") === "yes" ? { attention: true } : {}),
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

/**
 * GitHub Facts: what GitHub reported about each repository at the last refresh (ADR-0004). They are generated
 * data in a file of their own, which only the refresh writes; the curator's Entries are never touched.
 */
import { z } from "zod";
import type { GitHubFolder, GitHubSource } from "./github";
import { readGitHubLink, repositoryOf, sameRepoSlug } from "./repoSlug";
import type { Entry, GitHubFacts } from "./shared";

/** Not one of the data paths, so Sync neither publishes it nor counts it as an Unsynced Change. */
export const FACTS_FILE = "github-facts.json";

/** A repository GitHub knows, in the order the fields are written in. */
const FOUND_REPOSITORY = z.object({
  /** YYYY-MM-DD */
  checked: z.string(),
  /** `owner/repo` today, which differs from the name in the Entries after a rename. */
  fullName: z.string(),
  stars: z.number(),
  language: z.string().optional(),
  license: z.string().optional(),
  topics: z.array(z.string()),
  /** YYYY-MM-DD */
  lastPush: z.string().optional(),
  archived: z.boolean(),
  /** The folders Entries are about that GitHub did not find. */
  missingFolders: z.array(z.string()).optional(),
});
type FoundRepository = z.infer<typeof FOUND_REPOSITORY>;

/** GitHub answered "not found", which it also does for a private repository. */
const MISSING_REPOSITORY = z.object({ checked: z.string(), missing: z.literal(true) });

const REPOSITORY_FACTS = z.union([MISSING_REPOSITORY, FOUND_REPOSITORY]);
type RepositoryFacts = z.infer<typeof REPOSITORY_FACTS>;

const FILE = z.object({ repositories: z.record(z.string(), REPOSITORY_FACTS) });

/** By the repository's name in the Entries' URLs, in lowercase. */
export type FactsByRepository = Map<string, RepositoryFacts>;

/** Throws if the text is not a facts file. */
export function parseFacts(text: string): FactsByRepository {
  return new Map(Object.entries(FILE.parse(JSON.parse(text)).repositories));
}

/** In a fixed order, so that a refresh shows only what changed. */
export function serializeFacts(facts: FactsByRepository): string {
  return `${JSON.stringify({ repositories: Object.fromEntries(inOrder(facts)) }, null, 2)}\n`;
}

/** By character code, which is the same on every machine. */
function inOrder<T>(byRepository: Map<string, T>): [string, T][] {
  return [...byRepository].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}

/**
 * What is known about a repository, the best match first. After the URL of a renamed one is corrected, its facts are
 * still there under the old name.
 */
function allFactsOf(facts: FactsByRepository, repository: string): RepositoryFacts[] {
  const underItsName = facts.get(repository.toLowerCase());
  const renamed = [...facts.values()].filter((known) => "fullName" in known && sameRepoSlug(known.fullName, repository));
  return underItsName ? [underItsName, ...renamed] : renamed;
}

function factsOf(facts: FactsByRepository, repository: string): RepositoryFacts | undefined {
  return allFactsOf(facts, repository)[0];
}

/** What the facts say about one Entry; undefined when its repository was not checked yet. */
export function factsForEntry(facts: FactsByRepository, { repoSlug }: Entry): GitHubFacts | undefined {
  const repository = repositoryOf(repoSlug);
  const all = allFactsOf(facts, repository);
  const [known] = all;
  if (!known) return undefined;
  if ("missing" in known) return { checked: known.checked, notFound: "repository" };
  // Topics are other people's words, so they stay apart from what is shown as fact (ADR-0003).
  const { missingFolders: _, topics: __, ...shown } = known;
  const folder = repoSlug.slice(repository.length + 1);
  // The folder may have been checked under the old name only.
  const missingFolders = all.flatMap((one) => ("missingFolders" in one && one.missingFolders) || []);
  return missingFolders.some((missing) => sameRepoSlug(missing, folder)) ? { ...shown, notFound: "folder" } : shown;
}

/**
 * A repository's GitHub topics, as reported. They are other people's words and not the curator's Tags, so
 * they are for suggestions only.
 */
export function topicsOf(facts: FactsByRepository, repository: string): string[] {
  const known = factsOf(facts, repository);
  return known && "topics" in known ? known.topics : [];
}

/** How a refresh went. */
export interface FactsRefresh {
  /** How many repositories the Vault's Entries are about. */
  repositories: number;
  /** The repositories that could not be checked, and why. They keep their previous facts. */
  failures: { repository: string; problem: string }[];
  /** False when more than a quarter could not be checked: then nothing is written. */
  enoughChecked: boolean;
  /** What is new, one line per repository; the check dates are not news. */
  changes: string[];
}

/** Asks GitHub about every repository, one at a time as it recommends. The facts are there only if enough was found out. */
export async function askForFacts(
  github: GitHubSource,
  entries: Entry[],
  previous: FactsByRepository,
  today: string,
): Promise<{ result: FactsRefresh; facts?: FactsByRepository }> {
  const wanted = repositoriesOf(entries);
  const facts: FactsByRepository = new Map();
  const failures: FactsRefresh["failures"] = [];
  const enough = () => failures.length <= wanted.size / 4;
  let limited: Error | undefined;
  for (const [key, { name, folders }] of inOrder(wanted)) {
    try {
      // Going on would only add requests that fail, and GitHub asks not to.
      if (limited) throw limited;
      facts.set(key, await askAbout(github, name, folders, today));
    } catch (e) {
      const problem = e as Error & { code?: string };
      if (problem.code === "github-rate-limited") limited = problem;
      failures.push({ repository: name, problem: problem.message });
      const kept = factsOf(previous, name);
      if (kept) facts.set(key, kept);
      if (!enough()) return { result: { repositories: wanted.size, failures, enoughChecked: false, changes: [] } };
    }
  }
  return { result: { repositories: wanted.size, failures, enoughChecked: true, changes: changesBetween(previous, facts) }, facts };
}

interface WantedRepository {
  /** As in the first Entry's URL. */
  name: string;
  /** The folders in it that have an Entry. */
  folders: GitHubFolder[];
}

function repositoriesOf(entries: Entry[]): Map<string, WantedRepository> {
  const wanted = new Map<string, WantedRepository>();
  for (const { repoSlug, url } of entries) {
    const name = repositoryOf(repoSlug);
    const repository = wanted.get(name.toLowerCase()) ?? { name, folders: [] };
    wanted.set(name.toLowerCase(), repository);
    const folder = readGitHubLink(url)?.folder;
    if (folder) repository.folders.push(folder);
  }
  return wanted;
}

async function askAbout(github: GitHubSource, name: string, folders: GitHubFolder[], checked: string): Promise<RepositoryFacts> {
  const found = await github.repository(name);
  if (!found) return { checked, missing: true };
  const missingFolders: string[] = [];
  for (const folder of folders) {
    if (!(await github.fileNames(found.name, folder))) missingFolders.push(folder.path);
  }
  const { stars, language, license, topics, lastPush, archived } = found;
  const facts: FoundRepository = {
    checked,
    fullName: found.name,
    stars,
    ...(language ? { language } : {}),
    ...(license ? { license } : {}),
    topics: [...topics].sort(),
    ...(lastPush ? { lastPush } : {}),
    archived,
    ...(missingFolders.length > 0 ? { missingFolders: missingFolders.sort() } : {}),
  };
  // Written as it is, an odd answer would make the whole file unreadable.
  if (!FOUND_REPOSITORY.safeParse(facts).success) throw new Error("GitHub's answer could not be understood.");
  return facts;
}

function changesBetween(before: FactsByRepository, after: FactsByRepository): string[] {
  const changes = inOrder(after).flatMap(([repository, facts]) => {
    const change = changeBetween(factsOf(before, repository), facts);
    return change ? [`${repository}: ${change}`] : [];
  });
  const gone = inOrder(before).filter(([repository]) => !after.has(repository));
  return [...changes, ...gone.map(([repository]) => `${repository}: no longer in the Vault`)];
}

function changeBetween(before: RepositoryFacts | undefined, after: RepositoryFacts): string | undefined {
  if ("missing" in after) {
    if (!before) return "new, not found on GitHub";
    return "missing" in before ? undefined : "not found on GitHub any more";
  }
  const now = inWords(after);
  if (!before || "missing" in before) {
    return `${before ? "found on GitHub again" : "new"}, ${now.map(([label, value]) => `${label} ${value}`).join(", ")}`;
  }
  const then = new Map(inWords(before));
  const news = now.filter(([label, value]) => then.get(label) !== value);
  return news.map(([label, value]) => `${label} ${then.get(label)} → ${value}`).join(", ") || undefined;
}

function inWords(facts: FoundRepository): [label: string, value: string][] {
  return [
    ["name", facts.fullName],
    ["stars", String(facts.stars)],
    ["language", facts.language ?? "none"],
    ["license", facts.license ?? "none"],
    ["topics", facts.topics.join(" ") || "none"],
    ["last push", facts.lastPush ?? "none"],
    ["archived", facts.archived ? "yes" : "no"],
    ["folders not found", facts.missingFolders?.join(" ") ?? "none"],
  ];
}

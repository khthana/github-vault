import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { CATEGORIES_FILE, ENTRIES_DIR, parseCategories, parseEntry, serializeCategories, serializeEntry } from "./dataFiles";
import {
  SUMMARY_MAX,
  entryCountText,
  oneLine,
  sameCategory,
  shortenTo,
  type CategoryUsage,
  type Entry,
  type EntryChanges,
  type EntryWithFacts,
  type FileWarning,
  type NewEntry,
  type TagUsage,
  type ValidationProblem,
  type VaultErrorCode,
  type VaultSnapshot,
} from "./shared";
import { findProblems, isIsoDate, type CategoryList, type EntryFile } from "./validation";
import { askForFacts, FACTS_FILE, factsForEntry, parseFacts, serializeFacts, topicsOf, type FactsByRepository, type FactsRefresh } from "./facts";
import { entriesWithGaps, gapsOf, GAP_NAMES, GAPS, type EntryWithGaps, type GapFill } from "./gaps";
import type { GitHubFile, GitHubFolder, GitHubSource } from "./github";
import { relatedEntries } from "./related";
import { openSync } from "./sync";
import { normalTag, normalTags, tagsInUse, tagTooLong, withTagReplaced } from "./tags";
import { entryFileNameOf, readGitHubLink, repositoryNameOf, repositoryOf, sameRepoSlug } from "./repoSlug";

export { sameRepoSlug } from "./repoSlug";

export type {
  CategoryUsage,
  Entry,
  EntryChanges,
  EntryWithFacts,
  GitHubFacts,
  NewEntry,
  SyncResult,
  TagUsage,
  UnsyncedChange,
  ValidationProblem,
  VaultErrorCode,
  VaultSnapshot,
} from "./shared";
export { SUMMARY_MAX, VAULT_ERROR_CODES } from "./shared";

/** A domain rule was broken; `code` lets callers (e.g. the UI) react precisely. */
/** One Entry brought in by an import: unlike `addEntry`, it carries its own Added Date. */
export interface EntryToImport {
  url: string;
  displayName: string;
  category: string;
  summary: string;
  /** YYYY-MM-DD */
  addedDate: string;
  description: string;
}

/** What became of one Entry to import: written, or left alone because its Repo Slug is already in the Vault. */
export type ImportOutcome = { imported: Entry } | { conflict: Entry };

export interface ImportResult {
  /** One per Entry to import, in the same order. */
  outcomes: ImportOutcome[];
  categoriesCreated: string[];
}

/** What is known about a repository, or a folder in one, before it becomes an Entry. */
export interface RepositoryLookup {
  /** Under the repository's name today, as far as GitHub could tell. */
  repoSlug: string;
  url: string;
  /** The `owner/repo` asked for, when GitHub has since renamed it. */
  renamedFrom?: string;
  /** The Entry, when it is already in the Vault. */
  existing: Entry | undefined;
  /** What GitHub says, or why it could not be found out; the latter only for an existing Entry. */
  gitHub: { about: string; topics: string[]; readme: RepositoryReadme | undefined } | { problem: VaultError };
}

/** The README found, and whether it is the folder's own (its README or SKILL.md) or the whole repository's. */
export interface RepositoryReadme extends GitHubFile {
  of: "folder" | "repository";
}

export class VaultError extends Error {
  constructor(
    readonly code: VaultErrorCode,
    message: string,
    /** "category-in-use" and "tag-in-use": how many Entries have it. "invalid-vault": what is wrong. */
    readonly details: { entryCount?: number; problems?: ValidationProblem[] } = {},
  ) {
    super(message);
    this.name = "VaultError";
  }
}

export interface VaultOptions {
  /** Where facts about repositories come from. Without it, GitHub is never asked. */
  github?: GitHubSource;
  /** Today's date as YYYY-MM-DD, used for Added Date and for the date GitHub Facts are checked. Defaults to the local date. */
  today?: () => string;
}

function localToday(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

async function readIfExists<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw e;
  }
}

export function openVault(dir: string, options: VaultOptions = {}) {
  const entriesDir = join(dir, ENTRIES_DIR);
  const today = options.today ?? localToday;
  const { github } = options;
  const { unsyncedChanges, sync } = openSync(dir);

  /** Every Entry file, each read on its own so one bad file doesn't hide the others. */
  async function readEntryFiles(): Promise<EntryFile[]> {
    const fileNames = (await readIfExists(() => readdir(entriesDir), [])).filter((name) => name.endsWith(".md"));
    return Promise.all(
      fileNames.map(async (fileName): Promise<EntryFile> => {
        try {
          return { fileName, ...parseEntry(fileName, await readFile(join(entriesDir, fileName), "utf8")) };
        } catch (e) {
          return { fileName, error: (e as Error).message };
        }
      }),
    );
  }

  async function readEntries(): Promise<Entry[]> {
    return (await readEntryFiles()).map((file) => {
      if ("error" in file) throw new Error(file.error);
      return file.entry;
    });
  }

  /** An unreadable file counts as no facts: it is generated data, and the next refresh replaces it. */
  async function readFacts(): Promise<{ facts: FactsByRepository; warning?: FileWarning }> {
    const text = await readIfExists(() => readFile(join(dir, FACTS_FILE), "utf8"), undefined);
    if (text === undefined) return { facts: new Map() };
    try {
      return { facts: parseFacts(text) };
    } catch {
      const message = "is unreadable, so no Entry shows GitHub Facts until the next refresh writes it again";
      return { facts: new Map(), warning: { file: FACTS_FILE, message } };
    }
  }

  async function withFacts(entries: Entry[]): Promise<EntryWithFacts[]> {
    const { facts } = await readFacts();
    return entries.map((entry) => {
      const gitHubFacts = factsForEntry(facts, entry);
      return gitHubFacts ? { ...entry, gitHubFacts } : entry;
    });
  }

  /** What is wrong with the GitHub Facts file, if anything. Not a Validation Problem: it stops nothing. */
  async function gitHubFactsWarning(): Promise<FileWarning | undefined> {
    return (await readFacts()).warning;
  }

  /**
   * The GitHub topics known since the last refresh for a repository, or the one a folder is in, written as Tags
   * would be; those too long for a Tag are left out. Nothing is asked of GitHub.
   */
  async function knownTopics(repoSlug: string): Promise<string[]> {
    return normalTags(topicsOf((await readFacts()).facts, repositoryOf(repoSlug))).filter((topic) => !tagTooLong(topic));
  }

  /** Asks GitHub about every repository in the Vault and records the answers, except in a dry run. */
  async function refreshFacts({ dryRun = false }: { dryRun?: boolean } = {}): Promise<FactsRefresh> {
    if (!github) throw notConnectedError();
    const { facts: previous } = await readFacts();
    const { result, facts } = await askForFacts(github, await readEntries(), previous, today());
    if (facts && !dryRun) await writeFile(join(dir, FACTS_FILE), serializeFacts(facts));
    return result;
  }

  function notConnectedError(): VaultError {
    return new VaultError("github-unavailable", "This Vault is not connected to GitHub");
  }

  /** The curated Category names, in the curator's order. */
  async function categoryNames(): Promise<string[]> {
    return parseCategories(await readIfExists(() => readFile(join(dir, CATEGORIES_FILE), "utf8"), ""));
  }

  async function listCategories(): Promise<CategoryUsage[]> {
    const [names, entries] = await Promise.all([categoryNames(), readEntries()]);
    return names.map((name) => ({
      name,
      entryCount: entries.filter((entry) => sameCategory(entry.category, name)).length,
    }));
  }

  async function listTags(): Promise<TagUsage[]> {
    return tagsInUse(await readEntries());
  }

  async function findEntry(repoSlug: string): Promise<Entry | undefined> {
    return (await readEntries()).find((entry) => sameRepoSlug(entry.repoSlug, repoSlug));
  }

  async function seedSummary(repository: string): Promise<string> {
    try {
      return shortenTo(SUMMARY_MAX, oneLine((await github?.repository(repository))?.about ?? ""));
    } catch {
      return "";
    }
  }

  function duplicateError(existing: Entry): VaultError {
    return new VaultError("duplicate-entry", `${existing.repoSlug} is already in the Vault as "${existing.displayName}"`);
  }

  function readLinkOrRefuse(pasted: unknown) {
    const text = typeof pasted === "string" ? pasted : "";
    const link = readGitHubLink(text);
    if (!link) throw new VaultError("invalid-url", `Not a GitHub repository URL: ${text.trim() || "(empty)"}`);
    return link;
  }

  /** The curated spelling of a Category, matched case-insensitively; an unknown one is refused. */
  async function knownCategory(wanted: unknown): Promise<string> {
    const { names, index } = await findCategory(typeof wanted === "string" ? wanted.trim() : "");
    return names[index]!;
  }

  function checkedSummary(text: string | undefined): string {
    const summary = oneLine(text ?? "");
    const length = [...summary].length;
    if (length > SUMMARY_MAX) {
      throw new VaultError("summary-too-long", `Summary is ${length} characters; the limit is ${SUMMARY_MAX}`);
    }
    return summary;
  }

  function checkedTags(given: string[]): string[] {
    const tags = normalTags(given);
    for (const tag of tags) {
      const problem = tagTooLong(tag);
      if (problem) throw new VaultError("tag-too-long", problem);
    }
    return tags;
  }

  /**
   * Renames a Tag on every Entry that has it. If the new name is in use, that merges the two for good, so it is
   * refused unless `merge` says that this is meant. After a failure part-way, the rest still has the old Tag, and
   * doing it again finishes the job.
   */
  async function renameTag(from: string, to: string, { merge = false }: { merge?: boolean } = {}): Promise<TagUsage> {
    const [newName] = checkedTags([to]);
    if (newName === undefined) throw new VaultError("blank-tag", "A Tag must not be blank");
    const tag = await tagOrRefuse(from);
    if (newName === tag.name) return tag;
    const other = (await listTags()).find(({ name }) => name === newName);
    if (other && !merge) {
      const { entryCount } = other;
      throw new VaultError("tag-in-use", `"${newName}" is already in use, on ${entryCountText(entryCount)}`, { entryCount });
    }
    await changeEntriesTagged(tag.name, newName);
    return tagOrRefuse(newName);
  }

  /** Removes a Tag from every Entry that has it. A failure part-way is as harmless as in `renameTag`. */
  async function removeTag(wanted: string): Promise<void> {
    const { name } = await tagOrRefuse(wanted);
    await changeEntriesTagged(name);
  }

  async function changeEntriesTagged(tag: string, newName?: string): Promise<void> {
    await changeEntries((entry) =>
      entry.tags.includes(tag) ? { ...entry, tags: withTagReplaced(entry.tags, tag, newName) } : undefined,
    );
  }

  /** A Tag in any spelling; one that no Entry has is refused. */
  async function tagOrRefuse(wanted: string): Promise<TagUsage> {
    const name = normalTag(wanted);
    const tag = (await listTags()).find((known) => known.name === name);
    if (!tag) throw new VaultError("unknown-tag", `No Entry has the Tag "${name}"`);
    return tag;
  }

  /**
   * Changes every Entry for which `change` gives a new version, and returns how many. Each is written to the file it
   * was read from, whatever its name, and read again just before, so that an edit made in the meantime is kept.
   */
  async function changeEntries(change: (entry: Entry) => Entry | undefined): Promise<number> {
    let changed = 0;
    for (const file of await readEntryFiles()) {
      if ("error" in file) throw new Error(file.error);
      if (!change(file.entry)) continue;
      const path = join(entriesDir, file.fileName);
      const text = await readIfExists(() => readFile(path, "utf8"), undefined);
      const next = text === undefined ? undefined : change(parseEntry(file.fileName, text).entry);
      if (!next) continue;
      await writeFile(path, serializeEntry(next));
      changed++;
    }
    return changed;
  }

  /** Like `findEntry`, but an unknown Repo Slug is refused. */
  async function entryOrRefuse(repoSlug: string): Promise<Entry> {
    const entry = await findEntry(repoSlug);
    if (!entry) throw notFoundError(repoSlug);
    return entry;
  }

  function notFoundError(repoSlug: string): VaultError {
    return new VaultError("entry-not-found", `${repoSlug} is not in the Vault`);
  }

  function entryPath(repoSlug: string): string {
    return join(entriesDir, entryFileNameOf(repoSlug));
  }

  /** Writes a file for a Repo Slug that must not exist yet; a race with another writer is a duplicate. */
  async function writeNewEntryFile(entry: Entry): Promise<void> {
    await mkdir(entriesDir, { recursive: true });
    try {
      await writeFile(entryPath(entry.repoSlug), serializeEntry(entry), { flag: "wx" });
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "EEXIST") throw duplicateError((await findEntry(entry.repoSlug)) ?? entry);
      throw e;
    }
  }

  /** Gathers what an Entry could be written from. A repository GitHub can't tell about is refused, unless it has an Entry. */
  async function lookUpRepository(pasted: string): Promise<RepositoryLookup> {
    const link = readLinkOrRefuse(pasted);
    const asked = repositoryOf(link.repoSlug);
    let place: Pick<RepositoryLookup, "repoSlug" | "url" | "renamedFrom"> = { repoSlug: link.repoSlug, url: link.url };
    let existing = await findEntry(link.repoSlug);
    try {
      if (!github) throw notConnectedError();
      const found = await github.repository(asked);
      if (!found) {
        throw new VaultError("repository-not-found", `${asked} was not found on GitHub. It may be private, deleted or misspelt.`);
      }
      if (!sameRepoSlug(found.name, asked)) {
        const repoSlug = found.name + link.repoSlug.slice(asked.length);
        place = { repoSlug, url: link.url.replace(`/${asked}`, `/${found.name}`), renamedFrom: asked };
        existing ??= await findEntry(repoSlug);
      }
      const readme = await readmeFor(github, asked, link.folder);
      return { ...place, existing, gitHub: { about: found.about, topics: found.topics, readme } };
    } catch (problem) {
      if (!existing || !(problem instanceof VaultError)) throw problem;
      return { ...place, existing, gitHub: { problem } };
    }
  }

  /** For a folder, its own README or SKILL.md says more than the repository's README. */
  async function readmeFor(source: GitHubSource, repository: string, folder?: GitHubFolder): Promise<RepositoryReadme | undefined> {
    const own = folder && (await folderReadme(source, repository, folder));
    if (own) return { ...own, of: "folder" };
    const whole = await source.readme(repository);
    return whole && { ...whole, of: "repository" };
  }

  async function folderReadme(source: GitHubSource, repository: string, folder: GitHubFolder): Promise<GitHubFile | undefined> {
    const readme = await source.readme(repository, folder);
    if (readme) return readme;
    const fileNames = await source.fileNames(repository, folder);
    if (!fileNames) {
      throw new VaultError(
        "folder-not-found",
        `The folder ${folder.path} was not found in ${repository} on the branch ${folder.branch}. Links to a branch with a slash in its name can't be read.`,
      );
    }
    return fileNames.includes("SKILL.md") ? source.file(repository, folder, "SKILL.md") : undefined;
  }

  async function addEntry(input: NewEntry): Promise<Entry> {
    const link = readLinkOrRefuse(input.url);
    const existing = await findEntry(link.repoSlug);
    if (existing) throw duplicateError(existing);

    const category = await knownCategory(input.category);
    const tags = checkedTags(textsIn(input.tags) ?? []);
    const summary = checkedSummary(input.summary) || (await seedSummary(repositoryOf(link.repoSlug)));

    const entry: Entry = {
      repoSlug: link.repoSlug,
      url: link.url,
      displayName: input.displayName?.trim() || repositoryNameOf(link.repoSlug),
      category,
      tags,
      summary,
      addedDate: today(),
      description: input.description ?? "",
    };
    await writeNewEntryFile(entry);
    return entry;
  }

  /**
   * Changes an Entry's fields. A new URL may move it to a new Repo Slug (e.g. after an upstream
   * rename); it stays the same Entry, so Added Date and Description are kept.
   */
  async function editEntry(repoSlug: string, requested: EntryChanges): Promise<Entry> {
    const changes = usableChanges(requested);
    const current = await entryOrRefuse(repoSlug);
    const link = changes.url === undefined ? { repoSlug: current.repoSlug, url: current.url } : readLinkOrRefuse(changes.url);
    const moving = !sameRepoSlug(link.repoSlug, current.repoSlug);
    if (moving) {
      const other = await findEntry(link.repoSlug);
      if (other) throw duplicateError(other);
    }

    const edited: Entry = {
      ...current,
      repoSlug: link.repoSlug,
      url: link.url,
      displayName:
        changes.displayName === undefined
          ? current.displayName
          : changes.displayName.trim() || repositoryNameOf(link.repoSlug),
      category: changes.category === undefined ? current.category : await knownCategory(changes.category),
      tags: changes.tags === undefined ? current.tags : checkedTags(changes.tags),
      summary: changes.summary === undefined ? current.summary : checkedSummary(changes.summary),
      description: changes.description ?? current.description,
    };

    if (moving) {
      await writeNewEntryFile(edited);
      try {
        await unlink(entryPath(current.repoSlug));
      } catch (e) {
        // Never leave the same Entry in two files.
        await unlink(entryPath(edited.repoSlug));
        throw e;
      }
    } else {
      await writeFile(entryPath(edited.repoSlug), serializeEntry(edited));
    }
    return edited;
  }

  /** The Entries with Gaps. */
  async function listGaps(): Promise<EntryWithGaps[]> {
    const [entries, categories] = await Promise.all([readEntries(), categoryNames()]);
    return entriesWithGaps(entries, categories);
  }

  /**
   * Fills empty fields of several Entries. Unlike an edit, it can't replace anything: a field that has
   * something in it is refused. Everything is checked before anything is written.
   */
  async function fillGaps(fills: GapFill[]): Promise<Entry[]> {
    const inVault = await readEntries();
    const filled: Entry[] = [];
    for (const fill of fills) {
      const current = inVault.find((entry) => sameRepoSlug(entry.repoSlug, fill.repoSlug));
      if (!current) throw notFoundError(fill.repoSlug);
      if (filled.some((entry) => entry.repoSlug === current.repoSlug)) {
        throw new VaultError("duplicate-entry", `${current.repoSlug} is given more than once`);
      }
      filled.push(withGapsFilled(current, fill));
    }
    for (const entry of filled) await writeFile(entryPath(entry.repoSlug), serializeEntry(entry));
    return filled;
  }

  function withGapsFilled(current: Entry, { summary, description, tags }: GapFill): Entry {
    const given = { summary, description, tags };
    const empty = gapsOf(current);
    const taken = GAPS.find((gap) => given[gap] !== undefined && !empty.includes(gap));
    if (taken) throw new VaultError("field-not-empty", `${current.repoSlug} already has ${GAP_NAMES[taken]}`);
    try {
      return {
        ...current,
        summary: summary === undefined ? current.summary : checkedSummary(summary),
        description: description ?? current.description,
        tags: tags === undefined ? current.tags : checkedTags(tags),
      };
    } catch (e) {
      // With several Entries, the message has to say which one it is about.
      throw e instanceof VaultError ? new VaultError(e.code, `${current.repoSlug}: ${e.message}`) : e;
    }
  }

  async function deleteEntry(repoSlug: string): Promise<void> {
    const entry = await entryOrRefuse(repoSlug);
    await unlink(entryPath(entry.repoSlug));
  }

  async function writeCategories(names: string[]): Promise<void> {
    await writeFile(join(dir, CATEGORIES_FILE), serializeCategories(names));
  }

  /** The curated spelling and position of a Category, matched case-insensitively. */
  async function findCategory(wanted: string): Promise<{ name: string; names: string[]; index: number }> {
    const names = await categoryNames();
    const index = names.findIndex((known) => sameCategory(known, wanted));
    if (index < 0) throw new VaultError("unknown-category", `"${wanted}" is not a Category in the Vault`);
    return { name: names[index]!, names, index };
  }

  async function entriesIn(category: string): Promise<Entry[]> {
    return (await readEntries()).filter((entry) => sameCategory(entry.category, category));
  }

  async function addCategory(wanted: string): Promise<CategoryUsage> {
    const name = checkedCategoryName(wanted);
    const names = await categoryNames();
    const existing = names.find((known) => sameCategory(known, name));
    if (existing) throw new VaultError("duplicate-category", `"${existing}" is already a Category`);
    await writeCategories([...names, name]);
    return { name, entryCount: 0 };
  }

  /**
   * Renames a Category; every Entry in it follows. A change of letter case only is allowed.
   * The new name is listed before any Entry moves and the old one dropped only after all have
   * moved, so a failure part-way never leaves an Entry in a Category missing from the list.
   */
  async function renameCategory(from: string, to: string): Promise<CategoryUsage> {
    const { name: oldName, names, index } = await findCategory(from);
    const newName = checkedCategoryName(to);
    const clash = names.find((known, i) => i !== index && sameCategory(known, newName));
    if (clash) throw new VaultError("duplicate-category", `"${clash}" is already a Category`);

    if (newName === oldName) return { name: newName, entryCount: (await entriesIn(oldName)).length };

    const caseOnly = sameCategory(oldName, newName);
    if (!caseOnly) await writeCategories(names.flatMap((name, i) => (i === index ? [name, newName] : [name])));
    const entryCount = await changeEntries((entry) =>
      sameCategory(entry.category, oldName) ? { ...entry, category: newName } : undefined,
    );
    await writeCategories(names.map((name, i) => (i === index ? newName : name)));
    return { name: newName, entryCount };
  }

  /** Removes a Category nobody uses; refused while any Entry is in it. */
  async function removeCategory(wanted: string): Promise<void> {
    const { name, names, index } = await findCategory(wanted);
    const entryCount = (await entriesIn(name)).length;
    if (entryCount > 0) {
      throw new VaultError(
        "category-in-use",
        `"${name}" is used by ${entryCountText(entryCount)}; move ${entryCount === 1 ? "it" : "them"} to another Category first`,
        { entryCount },
      );
    }
    await writeCategories(names.filter((_, i) => i !== index));
  }

  /**
   * Adds Entries brought in from elsewhere (the Notion import), each with its own Added Date: the only
   * way to set one. Missing Categories are created. An Entry already in the Vault is never
   * overwritten; it comes back as a conflict, so running the same import again changes nothing.
   * Everything is checked before anything is written. Outcomes are in the order given.
   */
  async function importEntries(toImport: EntryToImport[]): Promise<ImportResult> {
    const inVault = await readEntries();
    const names = await categoryNames();
    const result: ImportResult = { outcomes: [], categoriesCreated: [] };
    const toWrite: Entry[] = [];
    for (const given of toImport) {
      const link = readLinkOrRefuse(given.url);
      const existing = inVault.find((entry) => sameRepoSlug(entry.repoSlug, link.repoSlug));
      if (existing) {
        result.outcomes.push({ conflict: existing });
        continue;
      }
      if (toWrite.some((entry) => sameRepoSlug(entry.repoSlug, link.repoSlug))) {
        throw new VaultError("duplicate-entry", `${link.repoSlug} is given more than once in one import`);
      }
      if (!isIsoDate(given.addedDate)) {
        throw new VaultError("invalid-date", `Added Date "${given.addedDate}" for ${link.repoSlug} is not a date (YYYY-MM-DD)`);
      }
      const wanted = checkedCategoryName(given.category);
      let category = names.find((known) => sameCategory(known, wanted));
      if (category === undefined) {
        category = wanted;
        names.push(category);
        result.categoriesCreated.push(category);
      }
      const entry: Entry = {
        repoSlug: link.repoSlug,
        url: link.url,
        displayName: given.displayName.trim() || repositoryNameOf(link.repoSlug),
        category,
        tags: [],
        summary: checkedSummary(given.summary),
        addedDate: given.addedDate,
        description: given.description,
      };
      toWrite.push(entry);
      result.outcomes.push({ imported: entry });
    }
    // Categories first, so every written Entry's Category already exists. If a write fails part-way,
    // the Vault is still valid, and running the import again picks up where it stopped.
    if (result.categoriesCreated.length > 0) await writeCategories(names);
    for (const entry of toWrite) await writeNewEntryFile(entry);
    return result;
  }

  /** Every problem in the data files; empty when the Vault is valid. */
  async function validate(): Promise<ValidationProblem[]> {
    let categoryList: CategoryList;
    try {
      categoryList = { names: await categoryNames() };
    } catch (e) {
      categoryList = { error: (e as Error).message };
    }
    return findProblems(await readEntryFiles(), categoryList);
  }

  /** The whole Vault, JSON-ready, for the public site; refused if any data is invalid. */
  async function buildSnapshot(): Promise<VaultSnapshot> {
    const problems = await validate();
    if (problems.length > 0) {
      const list = problems.map((problem) => `- ${problem.file}: ${problem.message}`).join("\n");
      throw new VaultError("invalid-vault", `The Vault has ${problems.length} problem(s):\n${list}`, { problems });
    }
    const entries = (await listEntries()).sort((a, b) =>
      a.repoSlug.toLowerCase().localeCompare(b.repoSlug.toLowerCase()),
    );
    const descriptions = Object.fromEntries(entries.map(({ repoSlug, description }) => [repoSlug, description]));
    // Named after its content, so that a copy a browser kept is only ever used with a listing that has these same Descriptions.
    const version = createHash("sha256").update(JSON.stringify(descriptions)).digest("hex").slice(0, 16);
    const listing = {
      categories: await listCategories(),
      entries: entries.map((entry) => {
        const { description: _, ...listed } = entry;
        return { ...listed, related: relatedEntries(entry, entries) };
      }),
      descriptionsFile: `descriptions-${version}.json`,
    };
    return { listing, descriptions };
  }

  /** Entries as callers see them, with their GitHub Facts; in here, only the curator's own fields matter. */
  async function listEntries(): Promise<EntryWithFacts[]> {
    return withFacts(await readEntries());
  }

  async function getEntry(repoSlug: string): Promise<EntryWithFacts | undefined> {
    const entry = await findEntry(repoSlug);
    return entry && (await withFacts([entry]))[0];
  }

  /** Like `getEntry`, but an unknown Repo Slug is refused. */
  async function existingEntry(repoSlug: string): Promise<EntryWithFacts> {
    return (await withFacts([await entryOrRefuse(repoSlug)]))[0]!;
  }

  return {
    listEntries,
    getEntry,
    existingEntry,
    gitHubFactsWarning,
    refreshFacts,
    lookUpRepository,
    addEntry,
    editEntry,
    listGaps,
    fillGaps,
    deleteEntry,
    listCategories,
    knownCategory,
    listTags,
    renameTag,
    removeTag,
    knownTopics,
    addCategory,
    renameCategory,
    removeCategory,
    importEntries,
    unsyncedChanges,
    sync,
    validate,
    buildSnapshot,
  };
}

/** The Vault in one working directory; every caller (editor, site build, …) goes through this. */
export type Vault = ReturnType<typeof openVault>;

/** Keeps only the changes of the right kind; anything else (e.g. in a malformed request body) changes nothing. */
function usableChanges(requested: unknown): EntryChanges {
  const given = (typeof requested === "object" && requested !== null ? requested : {}) as Record<string, unknown>;
  const fields = ["url", "displayName", "summary", "category", "description"] as const;
  const texts = Object.fromEntries(fields.filter((field) => typeof given[field] === "string").map((field) => [field, given[field]]));
  const tags = textsIn(given.tags);
  return tags ? { ...texts, tags } : texts;
}

/** The value, if it is a list of texts. */
function textsIn(value: unknown): string[] | undefined {
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : undefined;
}

/** A usable Category name: one line, not blank. */
function checkedCategoryName(wanted: unknown): string {
  const name = typeof wanted === "string" ? wanted.trim() : "";
  if (!name || /[\r\n]/.test(name)) {
    throw new VaultError("invalid-category-name", "A Category name must be one line and not blank");
  }
  return name;
}

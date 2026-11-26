import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { SUMMARY_MAX, type Entry, type EntryChanges, type NewEntry, type VaultErrorCode } from "./shared";
import { entryFileNameOf, readGitHubLink, repositoryNameOf, repositoryOf, sameRepoSlug } from "./repoSlug";

export { sameRepoSlug } from "./repoSlug";

export type { Entry, EntryChanges, NewEntry, VaultErrorCode } from "./shared";
export { SUMMARY_MAX, VAULT_ERROR_CODES } from "./shared";

/** A domain rule was broken; `code` lets callers (e.g. the UI) react precisely. */
export class VaultError extends Error {
  constructor(
    readonly code: VaultErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "VaultError";
  }
}

export interface VaultOptions {
  /** Fetches the GitHub "About" text for an `owner/repo`; may return undefined or throw. */
  lookupAbout?: (repository: string) => Promise<string | undefined>;
  /** Today's date as YYYY-MM-DD, used for Added Date. Defaults to the local date. */
  today?: () => string;
}

const ENTRIES_DIR = "entries";
const CATEGORIES_FILE = "categories.yml";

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
  const lookupAbout = options.lookupAbout ?? (async () => undefined);

  async function listEntries(): Promise<Entry[]> {
    const fileNames = (await readIfExists(() => readdir(entriesDir), [])).filter((name) => name.endsWith(".md"));
    return Promise.all(
      fileNames.map(async (fileName) => parseEntry(fileName, await readFile(join(entriesDir, fileName), "utf8"))),
    );
  }

  async function listCategories(): Promise<string[]> {
    const text = await readIfExists(() => readFile(join(dir, CATEGORIES_FILE), "utf8"), "");
    const parsed: unknown = parse(text) ?? [];
    if (!Array.isArray(parsed)) {
      throw new Error(`${CATEGORIES_FILE}: must be a list of Category names, one "- " line each`);
    }
    return parsed.map((name) => {
      if (typeof name !== "string") {
        throw new Error(
          `${CATEGORIES_FILE}: ${JSON.stringify(name)} is not a plain name — quote each Category, e.g. - "AI-Coding :: Tools"`,
        );
      }
      return name;
    });
  }

  async function getEntry(repoSlug: string): Promise<Entry | undefined> {
    return (await listEntries()).find((entry) => sameRepoSlug(entry.repoSlug, repoSlug));
  }

  async function seedSummary(repository: string): Promise<string> {
    try {
      return shortenTo(SUMMARY_MAX, oneLine((await lookupAbout(repository)) ?? ""));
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

  /** The curated spelling of a Category, matched case-insensitively. */
  async function knownCategory(wanted: unknown): Promise<string> {
    const name = typeof wanted === "string" ? wanted.trim() : "";
    const category = (await listCategories()).find((known) => known.toLowerCase() === name.toLowerCase());
    if (!category) throw new VaultError("unknown-category", `"${name}" is not a Category in the Vault`);
    return category;
  }

  function checkedSummary(text: string | undefined): string {
    const summary = oneLine(text ?? "");
    const length = [...summary].length;
    if (length > SUMMARY_MAX) {
      throw new VaultError("summary-too-long", `Summary is ${length} characters; the limit is ${SUMMARY_MAX}`);
    }
    return summary;
  }

  async function existingEntry(repoSlug: string): Promise<Entry> {
    const entry = await getEntry(repoSlug);
    if (!entry) throw new VaultError("entry-not-found", `${repoSlug} is not in the Vault`);
    return entry;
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
      if ((e as NodeJS.ErrnoException).code === "EEXIST") throw duplicateError((await getEntry(entry.repoSlug)) ?? entry);
      throw e;
    }
  }

  async function addEntry(input: NewEntry): Promise<Entry> {
    const link = readLinkOrRefuse(input.url);
    const existing = await getEntry(link.repoSlug);
    if (existing) throw duplicateError(existing);

    const category = await knownCategory(input.category);
    const summary = checkedSummary(input.summary) || (await seedSummary(repositoryOf(link.repoSlug)));

    const entry: Entry = {
      repoSlug: link.repoSlug,
      url: link.url,
      displayName: input.displayName?.trim() || repositoryNameOf(link.repoSlug),
      category,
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
    const changes = onlyTextChanges(requested);
    const current = await existingEntry(repoSlug);
    const link = changes.url === undefined ? { repoSlug: current.repoSlug, url: current.url } : readLinkOrRefuse(changes.url);
    const moving = !sameRepoSlug(link.repoSlug, current.repoSlug);
    if (moving) {
      const other = await getEntry(link.repoSlug);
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

  async function deleteEntry(repoSlug: string): Promise<void> {
    const entry = await existingEntry(repoSlug);
    await unlink(entryPath(entry.repoSlug));
  }

  return { listEntries, getEntry, addEntry, editEntry, deleteEntry, listCategories };
}

const BOM = String.fromCharCode(0xfeff);
const FRONTMATTER = new RegExp(`^${BOM}?---\\r?\\n([\\s\\S]*?)\\r?\\n---[ \\t]*(?:\\r?\\n|$)([\\s\\S]*)$`);

function parseEntry(fileName: string, text: string): Entry {
  const match = FRONTMATTER.exec(text);
  if (!match) throw new Error(`${ENTRIES_DIR}/${fileName}: no frontmatter block (--- … ---) at the top`);
  const frontmatter = (parse(match[1]!) ?? {}) as Record<string, unknown>;

  const required = (field: string): string => {
    const value = frontmatter[field];
    if (value === undefined || value === null || value === "") {
      throw new Error(`${ENTRIES_DIR}/${fileName}: missing required field "${field}"`);
    }
    return String(value);
  };

  const url = required("url");
  const link = readGitHubLink(url);
  if (!link) throw new Error(`${ENTRIES_DIR}/${fileName}: not a GitHub repository URL: ${url}`);
  return {
    repoSlug: link.repoSlug,
    url,
    displayName: required("displayName"),
    category: required("category"),
    summary: String(frontmatter.summary ?? ""),
    addedDate: required("addedDate"),
    description: match[2]!.replace(/^\r?\n/, ""),
  };
}

/** Keeps only the changes given as text; anything else (e.g. a malformed request body) changes nothing. */
function onlyTextChanges(requested: unknown): EntryChanges {
  const given = (typeof requested === "object" && requested !== null ? requested : {}) as Record<string, unknown>;
  const fields = ["url", "displayName", "summary", "category", "description"] as const;
  return Object.fromEntries(fields.filter((field) => typeof given[field] === "string").map((field) => [field, given[field]]));
}

function oneLine(text: string): string {
  return text.replace(/\s*[\r\n]+\s*/g, " ").trim();
}

/** Shortens to at most `max` characters (not UTF-16 units), ending with "…" when cut. */
function shortenTo(max: number, text: string): string {
  const characters = [...text];
  return characters.length > max ? `${characters.slice(0, max - 1).join("")}…` : text;
}

function serializeEntry(entry: Entry): string {
  const frontmatter = stringify(
    {
      url: entry.url,
      displayName: entry.displayName,
      category: entry.category,
      summary: entry.summary,
      addedDate: entry.addedDate,
    },
    { defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN", lineWidth: 0 },
  );
  return `---\n${frontmatter}---\n\n${entry.description}`;
}

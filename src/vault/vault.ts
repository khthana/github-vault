import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import { SUMMARY_MAX, type Entry, type NewEntry, type VaultErrorCode } from "./shared";
import { entryFileNameOf, readGitHubLink, repositoryNameOf, repositoryOf, sameRepoSlug } from "./repoSlug";

export { sameRepoSlug } from "./repoSlug";

export type { Entry, NewEntry, VaultErrorCode } from "./shared";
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

  async function addEntry(input: NewEntry): Promise<Entry> {
    const pasted = typeof input.url === "string" ? input.url : "";
    const link = readGitHubLink(pasted);
    if (!link) throw new VaultError("invalid-url", `Not a GitHub repository URL: ${pasted.trim() || "(empty)"}`);

    const existing = await getEntry(link.repoSlug);
    if (existing) throw duplicateError(existing);

    const wantedCategory = typeof input.category === "string" ? input.category.trim() : "";
    const category = (await listCategories()).find((name) => name.toLowerCase() === wantedCategory.toLowerCase());
    if (!category) throw new VaultError("unknown-category", `"${wantedCategory}" is not a Category in the Vault`);

    let summary = oneLine(input.summary ?? "");
    const summaryLength = [...summary].length;
    if (summaryLength > SUMMARY_MAX) {
      throw new VaultError("summary-too-long", `Summary is ${summaryLength} characters; the limit is ${SUMMARY_MAX}`);
    }
    if (!summary) summary = await seedSummary(repositoryOf(link.repoSlug));

    const entry: Entry = {
      repoSlug: link.repoSlug,
      url: link.url,
      displayName: input.displayName?.trim() || repositoryNameOf(link.repoSlug),
      category,
      summary,
      addedDate: today(),
      description: input.description ?? "",
    };
    await mkdir(entriesDir, { recursive: true });
    try {
      // "wx" refuses to overwrite, so a concurrent add of the same repository fails here.
      await writeFile(join(entriesDir, entryFileNameOf(entry.repoSlug)), serializeEntry(entry), { flag: "wx" });
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "EEXIST") throw duplicateError((await getEntry(entry.repoSlug)) ?? entry);
      throw e;
    }
    return entry;
  }

  return { listEntries, getEntry, addEntry, listCategories };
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

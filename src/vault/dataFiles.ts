/**
 * The on-disk format of Vault data (ADR-0002): one Markdown file per Entry with YAML frontmatter
 * under `entries/`, and `categories.yml`, a YAML list of quoted Category names.
 */
import { parse, stringify } from "yaml";
import { readGitHubLink } from "./repoSlug";
import type { Entry } from "./shared";
import { normalTags } from "./tags";

export const ENTRIES_DIR = "entries";
export const CATEGORIES_FILE = "categories.yml";

const BOM = String.fromCharCode(0xfeff);
const FRONTMATTER = new RegExp(`^${BOM}?---\\r?\\n([\\s\\S]*?)\\r?\\n---[ \\t]*(?:\\r?\\n|$)([\\s\\S]*)$`);

/** YAML's own errors say what is wrong but not in which file. */
function readYaml(file: string, text: string): unknown {
  try {
    return parse(text);
  } catch (e) {
    throw new Error(`${file}: ${(e as Error).message}`);
  }
}

/** An Entry as read from its file, with its Tags as they are written there, which a hand edit can leave untidy. */
export interface ReadEntry {
  entry: Entry;
  writtenTags: string[];
}

/** Reads an Entry file; errors name the file (`entries/<fileName>`) and what is wrong. */
export function parseEntry(fileName: string, text: string): ReadEntry {
  const match = FRONTMATTER.exec(text);
  if (!match) throw new Error(`${ENTRIES_DIR}/${fileName}: no frontmatter block (--- … ---) at the top`);
  const frontmatter = (readYaml(`${ENTRIES_DIR}/${fileName}`, match[1]!) ?? {}) as Record<string, unknown>;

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
  const writtenTags = readTags(`${ENTRIES_DIR}/${fileName}`, frontmatter.tags ?? []);
  const entry = {
    repoSlug: link.repoSlug,
    url,
    displayName: required("displayName"),
    category: required("category"),
    tags: normalTags(writtenTags),
    summary: String(frontmatter.summary ?? ""),
    addedDate: required("addedDate"),
    description: match[2]!.replace(/^\r?\n/, ""),
  };
  return { entry, writtenTags };
}

function readTags(file: string, tags: unknown): string[] {
  if (!Array.isArray(tags)) throw new Error(`${file}: tags must be a list, one "- " line each`);
  return tags.map((tag) => {
    if (typeof tag !== "string") throw new Error(`${file}: Tag ${JSON.stringify(tag)} is not plain text; put it in double quotes`);
    return tag;
  });
}

export function serializeEntry(entry: Entry): string {
  const frontmatter = stringify(
    {
      url: entry.url,
      displayName: entry.displayName,
      category: entry.category,
      ...(entry.tags.length > 0 ? { tags: entry.tags } : {}),
      summary: entry.summary,
      addedDate: entry.addedDate,
    },
    { defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN", lineWidth: 0 },
  );
  return `---\n${frontmatter}---\n\n${entry.description}`;
}

/** Reads the Category list. A hand edit that YAML does not read as a list of strings is refused. */
export function parseCategories(text: string): string[] {
  const parsed = readYaml(CATEGORIES_FILE, text) ?? [];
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

export function serializeCategories(names: string[]): string {
  return stringify(names, { defaultStringType: "QUOTE_DOUBLE", lineWidth: 0 });
}

/** Everything Sync may stage: the Entry files and the Category list. */
export const DATA_PATHS = [ENTRIES_DIR, CATEGORIES_FILE];

/** Whether a repository path (with "/" separators) is Vault data. */
export function isDataPath(path: string): boolean {
  if (path === CATEGORIES_FILE) return true;
  const [folder, fileName, ...deeper] = path.split("/");
  return folder === ENTRIES_DIR && deeper.length === 0 && fileName !== undefined && fileName.endsWith(".md");
}

/** The (lowercased) Repo Slug an Entry file's name stands for: the inverse of its naming rule. */
export function repoSlugFromEntryPath(path: string): string {
  return path.slice(ENTRIES_DIR.length + 1).replace(/\.md$/, "").replaceAll("__", "/");
}

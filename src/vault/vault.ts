import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";

export interface Entry {
  /** `owner/repo` in its original casing; compare with {@link sameRepoSlug}. */
  repoSlug: string;
  url: string;
  displayName: string;
  category: string;
  summary: string;
  addedDate: string;
  description: string;
}

const ENTRIES_DIR = "entries";
const CATEGORIES_FILE = "categories.yml";

/** Repo Slugs are compared case-insensitively (see CONTEXT.md). */
export function sameRepoSlug(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

async function readIfExists<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw e;
  }
}

export function openVault(dir: string) {
  const entriesDir = join(dir, ENTRIES_DIR);

  async function listEntries(): Promise<Entry[]> {
    const fileNames = (await readIfExists(() => readdir(entriesDir), [])).filter((name) => name.endsWith(".md"));
    return Promise.all(
      fileNames.map(async (fileName) => parseEntry(fileName, await readFile(join(entriesDir, fileName), "utf8"))),
    );
  }

  return {
    listEntries,
    async getEntry(repoSlug: string): Promise<Entry | undefined> {
      return (await listEntries()).find((entry) => sameRepoSlug(entry.repoSlug, repoSlug));
    },
    async listCategories(): Promise<string[]> {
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
    },
  };
}

const FRONTMATTER = /^﻿?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/;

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
  return {
    repoSlug: repoSlugOf(fileName, url),
    url,
    displayName: required("displayName"),
    category: required("category"),
    summary: String(frontmatter.summary ?? ""),
    addedDate: required("addedDate"),
    description: match[2]!.replace(/^\r?\n/, ""),
  };
}

function repoSlugOf(fileName: string, url: string): string {
  const parts = /github\.com\/([^/]+)\/([^/?#]+)/i.exec(url);
  if (!parts) throw new Error(`${ENTRIES_DIR}/${fileName}: not a GitHub repository URL: ${url}`);
  return `${parts[1]}/${parts[2]}`;
}

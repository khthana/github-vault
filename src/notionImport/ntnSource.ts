/**
 * Reads the three Notion databases through the Notion CLI (`ntn`), already logged in on the
 * curator's machine. Read-only: it only searches, queries and retrieves; it never writes to Notion.
 */
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { NotionRow, NotionSource } from "./importFromNotion";

const run = promisify(execFile);

/** A row as the database query gives it, before its page body is fetched. */
type RowWithoutBody = Omit<NotionRow, "body" | "bodyIncomplete">;

/** Page bodies are fetched a couple at a time; Notion allows about three requests a second. */
const BODY_FETCHES_AT_ONCE = 2;
/** When Notion says "rate limited", wait and try again: 1s, 2s, 4s, … */
const RATE_LIMIT_RETRIES = 6;

interface RichText {
  plain_text: string;
}

type Property =
  | { type: "title"; title: RichText[] }
  | { type: "rich_text"; rich_text: RichText[] }
  | { type: "url"; url: string | null }
  | { type: "select"; select: { name: string } | null }
  | { type: string };

interface PageResult {
  id: string;
  created_time: string;
  last_edited_time: string;
  in_trash?: boolean;
  properties: Record<string, Property>;
}

async function ntnJson<T>(args: string[]): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const { stdout } = await run("ntn", args, { maxBuffer: 64 * 1024 * 1024, windowsHide: true });
      return JSON.parse(stdout) as T;
    } catch (e) {
      const rateLimited = /\b429\b|rate_limited/.test(String((e as { stderr?: unknown }).stderr ?? ""));
      if (!rateLimited || attempt >= RATE_LIMIT_RETRIES) throw e;
      await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** attempt));
    }
  }
}

/** A source that reads every row, with its page body, from the Notion databases with these titles. */
export function ntnSource(databaseTitles: string[], onProgress: (message: string) => void = () => {}): NotionSource {
  return {
    async readRows() {
      const rows: RowWithoutBody[] = [];
      for (const title of databaseTitles) {
        const id = await findDataSource(title);
        const pages = await queryAll(id);
        onProgress(`${title}: ${pages.length} rows`);
        rows.push(...pages.map((page) => rowOf(title, page)));
      }

      const withBodies: NotionRow[] = [];
      for (let i = 0; i < rows.length; i += BODY_FETCHES_AT_ONCE) {
        const batch = rows.slice(i, i + BODY_FETCHES_AT_ONCE);
        withBodies.push(...(await Promise.all(batch.map(async (row) => ({ ...row, ...(await bodyOf(row.pageId)) })))));
        onProgress(`page bodies: ${withBodies.length}/${rows.length}`);
      }
      return withBodies;
    },
  };
}

/** Finds a data source by its exact title, so no workspace IDs need to live in the repository. */
async function findDataSource(title: string): Promise<string> {
  const body = JSON.stringify({ query: title, filter: { property: "object", value: "data_source" }, page_size: 100 });
  const found = await ntnJson<{ results: { id: string; title?: RichText[] }[] }>(["api", "v1/search", "-X", "POST", "-d", body]);
  const matches = found.results.filter((source) => plain(source.title) === title);
  if (matches.length !== 1) {
    throw new Error(`Expected one Notion database titled "${title}", found ${matches.length}`);
  }
  return matches[0]!.id;
}

async function queryAll(dataSourceId: string): Promise<PageResult[]> {
  const pages: PageResult[] = [];
  let cursor: string | undefined;
  do {
    const body = JSON.stringify({ page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) });
    const page = await ntnJson<{ results: PageResult[]; has_more: boolean; next_cursor: string | null }>([
      "api",
      `v1/data_sources/${dataSourceId}/query`,
      "-X",
      "POST",
      "-d",
      body,
    ]);
    pages.push(...page.results.filter((result) => !result.in_trash));
    cursor = page.has_more ? (page.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return pages;
}

function rowOf(database: string, page: PageResult): RowWithoutBody {
  const property = page.properties;
  return {
    database,
    pageId: page.id,
    name: textOf(property["Name"]),
    url: urlOf(property["URL"]),
    text: textOf(property["Text"]),
    subType: selectOf(property["ประเภทย่อย"]),
    createdTime: page.created_time,
    lastEditedTime: page.last_edited_time,
  };
}

async function bodyOf(pageId: string): Promise<Omit<NotionRow, keyof RowWithoutBody>> {
  const { markdown } = await ntnJson<{ markdown: { markdown: string; truncated: boolean; unknown_block_ids: string[] } }>([
    "pages",
    "get",
    pageId,
    "--json",
  ]);
  const text = markdown.markdown.trim();
  return { body: text ? `${text}\n` : "", bodyIncomplete: markdown.truncated || markdown.unknown_block_ids.length > 0 };
}

function plain(parts: RichText[] | undefined): string {
  return (parts ?? []).map((part) => part.plain_text).join("");
}

function textOf(property: Property | undefined): string {
  if (property?.type === "title" && "title" in property) return plain(property.title);
  if (property?.type === "rich_text" && "rich_text" in property) return plain(property.rich_text);
  return "";
}

function urlOf(property: Property | undefined): string | null {
  return property?.type === "url" && "url" in property ? property.url : null;
}

function selectOf(property: Property | undefined): string | null {
  return property?.type === "select" && "select" in property ? (property.select?.name ?? null) : null;
}

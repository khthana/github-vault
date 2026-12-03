/**
 * The one-time import of the curator's GitHub notes from three Notion databases into the Vault.
 * Notion is only read, through an injected source; Entries are written by the Vault's `importEntries`.
 */
import { readGitHubLink, sameRepoSlug } from "../vault/repoSlug";
import { oneLine, shortenTo, SUMMARY_MAX } from "../vault/shared";
import type { EntryToImport, ImportResult } from "../vault/vault";

/** One Notion row with its page body, as plain data. */
export interface NotionRow {
  /** The title of the Notion database (data source) the row is in. */
  database: string;
  pageId: string;
  /** "Name" */
  name: string;
  /** "URL"; null when empty. */
  url: string | null;
  /** "Text" */
  text: string;
  /** "ประเภทย่อย"; null when empty or the database has none. */
  subType: string | null;
  /** ISO timestamps */
  createdTime: string;
  lastEditedTime: string;
  /** The page's content as Markdown, without its properties. */
  body: string;
  /** Notion returned only part of the body (e.g. a very long page, or blocks it can't express in Markdown). */
  bodyIncomplete: boolean;
}

export interface NotionSource {
  readRows(): Promise<NotionRow[]>;
}

/** The part of the Vault the import writes through. */
export interface ImportTarget {
  importEntries(toImport: EntryToImport[]): Promise<ImportResult>;
}

/** Which Notion database becomes which Category prefix (" :: <ประเภทย่อย>" is added when set). */
export const CATEGORY_PREFIXES: Record<string, string> = {
  "RAG GitHub": "RAG",
  "Claude Code: Coding Tools & Skills (GitHub)": "AI-Coding",
  "Claude : Design / Knowledge / Research (Github)": "Claude",
};

/** Names one Notion row in the report. */
export interface RowRef {
  database: string;
  name: string;
  pageId: string;
}

/** A Repo Slug and the Notion rows that pointed at it, oldest first. */
export interface SourcedRepo {
  repoSlug: string;
  sources: RowRef[];
}

export interface ImportReport {
  imported: (SourcedRepo & { category: string })[];
  /** Repo Slugs more than one row pointed at, now one Entry, with what the Entry did not keep. */
  merged: (SourcedRepo & { notKept: string[] })[];
  /** URLs fixed so the row could be imported. */
  repaired: { row: RowRef; repair: string }[];
  /** Summaries over the limit, cut to fit; `from` is the original length in characters. */
  shortened: { repoSlug: string; from: number }[];
  skipped: { row: RowRef; reason: string }[];
  /** Already in the Vault, so left untouched. */
  conflicts: SourcedRepo[];
  /** Rows whose page body came back incomplete, so their Description needs checking by hand. */
  incomplete: RowRef[];
  categoriesCreated: string[];
}

export interface ImportOptions {
  /** Added Dates are the creation day in this time zone (the curator's), not UTC's. */
  timeZone: string;
}

/** A row with a usable GitHub link. */
interface LinkedRow {
  row: NotionRow;
  repoSlug: string;
  url: string;
}

export async function importFromNotion(source: NotionSource, vault: ImportTarget, { timeZone }: ImportOptions): Promise<ImportReport> {
  const report: ImportReport = {
    imported: [],
    merged: [],
    repaired: [],
    shortened: [],
    skipped: [],
    conflicts: [],
    incomplete: [],
    categoriesCreated: [],
  };

  const linked: LinkedRow[] = [];
  for (const row of await source.readRows()) {
    const ref = refOf(row);
    if (!(row.database in CATEGORY_PREFIXES)) {
      report.skipped.push({ row: ref, reason: `"${row.database}" is not one of the three GitHub databases` });
      continue;
    }
    const pasted = row.url?.trim();
    if (!pasted) {
      report.skipped.push({ row: ref, reason: "no URL" });
      continue;
    }
    const undoubled = undoubledUrl(pasted);
    const link = readGitHubLink(undoubled ?? pasted);
    if (!link) {
      report.skipped.push({ row: ref, reason: `not a GitHub repository URL: ${pasted}` });
      continue;
    }
    if (undoubled !== undefined) report.repaired.push({ row: ref, repair: `URL was pasted twice; kept ${undoubled}` });
    if (row.bodyIncomplete) report.incomplete.push(ref);
    linked.push({ row, repoSlug: link.repoSlug, url: link.url });
  }

  const groups = groupByRepoSlug(linked);
  const result = await vault.importEntries(groups.map((group) => entryToImport(group, timeZone)));

  for (const [index, group] of groups.entries()) {
    const outcome = result.outcomes[index]!;
    const sources = group.map(({ row }) => refOf(row));
    if ("conflict" in outcome) {
      report.conflicts.push({ repoSlug: outcome.conflict.repoSlug, sources });
      continue;
    }
    const { repoSlug, category } = outcome.imported;
    report.imported.push({ repoSlug, category, sources });
    if (group.length > 1) report.merged.push({ repoSlug, sources, notKept: notKept(group) });
    const summaryLength = [...oneLine(latestOf(group).row.text)].length;
    if (summaryLength > SUMMARY_MAX) report.shortened.push({ repoSlug, from: summaryLength });
  }
  report.categoriesCreated = result.categoriesCreated;
  return report;
}

/**
 * The URL once, when the same repository was pasted twice back-to-back ("…/a/bhttps://github.com/a/b",
 * or with a space between); undefined otherwise, including two different repositories.
 */
function undoubledUrl(pasted: string): string | undefined {
  const copies = pasted.split(/\s*(?=https?:\/\/)/i).filter(Boolean);
  if (copies.length !== 2) return undefined;
  const [first, second] = copies.map((copy) => readGitHubLink(copy));
  return first && second && sameRepoSlug(first.repoSlug, second.repoSlug) ? copies[0] : undefined;
}

/** Rows grouped by Repo Slug, each group oldest first, groups in the order they were first seen. */
function groupByRepoSlug(rows: LinkedRow[]): LinkedRow[][] {
  const groups: LinkedRow[][] = [];
  for (const linkedRow of rows) {
    const group = groups.find((g) => sameRepoSlug(g[0]!.repoSlug, linkedRow.repoSlug));
    if (group) group.push(linkedRow);
    else groups.push([linkedRow]);
  }
  return groups.map((group) => [...group].sort((a, b) => Date.parse(a.row.createdTime) - Date.parse(b.row.createdTime)));
}

/** The row edited most recently: its Name, URL, Text and Category win in a merge. */
function latestOf(group: LinkedRow[]): LinkedRow {
  return group.reduce((a, b) => (Date.parse(b.row.lastEditedTime) > Date.parse(a.row.lastEditedTime) ? b : a));
}

/** One Entry from a group: the earliest creation day, the latest row's fields, every different page body. */
function entryToImport(group: LinkedRow[], timeZone: string): EntryToImport {
  const latest = latestOf(group);
  return {
    url: latest.url,
    displayName: latest.row.name.trim(),
    category: categoryOf(latest.row),
    summary: shortenTo(SUMMARY_MAX, oneLine(latest.row.text)),
    addedDate: dayIn(timeZone, group[0]!.row.createdTime),
    description: mergedDescription(group.map(({ row }) => row)),
  };
}

/** Names and Texts of older rows that differ from the ones the merged Entry kept, so none is lost unseen. */
function notKept(group: LinkedRow[]): string[] {
  const latest = latestOf(group).row;
  const differing = (field: (row: NotionRow) => string) => [
    ...new Set(group.map(({ row }) => field(row)).filter((value) => value && value !== field(latest))),
  ];
  return [
    ...differing((row) => row.name.trim()).map((name) => `Name "${name}"`),
    ...differing((row) => oneLine(row.text)).map((text) => `Text "${text}"`),
  ];
}

function categoryOf(row: NotionRow): string {
  const prefix = CATEGORY_PREFIXES[row.database]!;
  const subType = row.subType?.trim();
  return subType ? `${prefix} :: ${subType}` : prefix;
}

/** The one body when the rows agree (blank ones ignored); otherwise each different body under a heading naming its row. */
function mergedDescription(rows: NotionRow[]): string {
  const distinct: NotionRow[] = [];
  for (const row of rows) {
    if (row.body.trim() && !distinct.some((kept) => kept.body.trim() === row.body.trim())) distinct.push(row);
  }
  if (distinct.length <= 1) return distinct[0]?.body ?? "";
  return distinct.map((row) => `## From ${row.database}: ${row.name.trim()}\n\n${row.body.trim()}\n`).join("\n");
}

function dayIn(timeZone: string, timestamp: string): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(timestamp));
}

function refOf(row: NotionRow): RowRef {
  return { database: row.database, name: row.name.trim() || "(no Name)", pageId: row.pageId };
}

/** The report the curator reviews before Sync. Not a Vault data file. */
export function renderReport(report: ImportReport): string {
  const describe = (ref: RowRef) => `"${ref.name}" (${ref.database})`;
  const describeAll = (refs: RowRef[]) => refs.map(describe).join(", ");
  const section = (title: string, lines: string[]) =>
    `## ${title} (${lines.length})\n\n${lines.length > 0 ? lines.map((line) => `- ${line}`).join("\n") : "_None._"}\n`;

  return [
    "# Notion import report\n",
    "Review this before Sync. The imported Entries are Unsynced Changes until then.\n",
    section("Imported", report.imported.map((i) => `**${i.repoSlug}**: ${i.category}, from ${describeAll(i.sources)}`)),
    section(
      "Merged",
      report.merged.map(
        (m) => `**${m.repoSlug}**: ${describeAll(m.sources)}${m.notKept.length > 0 ? `; not kept: ${m.notKept.join("; ")}` : ""}`,
      ),
    ),
    section("Repaired", report.repaired.map((r) => `${describe(r.row)}: ${r.repair}`)),
    section("Summaries shortened", report.shortened.map((s) => `${s.repoSlug}: ${s.from} characters cut to ${SUMMARY_MAX}`)),
    section("Skipped", report.skipped.map((s) => `${describe(s.row)}: ${s.reason}`)),
    section(
      "Conflicts",
      report.conflicts.map((c) => `**${c.repoSlug}** is already in the Vault and was left as it is; not imported from ${describeAll(c.sources)}`),
    ),
    section("Incomplete Descriptions", report.incomplete.map((ref) => `${describe(ref)}: Notion returned only part of the page; compare with Notion`)),
    section("Categories created", report.categoriesCreated),
  ].join("\n");
}

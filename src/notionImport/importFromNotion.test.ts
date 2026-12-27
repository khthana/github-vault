import { describe, expect, it } from "vitest";
import { git, vaultWith } from "../vault/testVault";
import { importFromNotion, renderReport, type NotionRow } from "./importFromNotion";

const RAG = "RAG GitHub";
const CODING = "Claude Code: Coding Tools & Skills (GitHub)";
const CLAUDE = "Claude : Design / Knowledge / Research (Github)";

let nextId = 1;
function row(fields: Partial<NotionRow> = {}): NotionRow {
  return {
    database: RAG,
    pageId: `page-${nextId++}`,
    name: "CocoIndex",
    url: "https://github.com/cocoindex-io/cocoindex",
    text: "Incremental indexing",
    subType: null,
    createdTime: "2026-07-06T07:58:00.000Z",
    lastEditedTime: "2026-07-30T14:44:00.000Z",
    body: "Notes about CocoIndex\n",
    bodyIncomplete: false,
    ...fields,
  };
}

const source = (rows: NotionRow[]) => ({ readRows: async () => rows });

async function run(rows: NotionRow[], categories: string[] = []) {
  const { dir, vault } = vaultWith({ categories });
  const report = await importFromNotion(source(rows), vault, { timeZone: "Asia/Bangkok" });
  return { dir, vault, report };
}

describe("importing from Notion", () => {
  it("turns a row into an Entry: Name, URL, Text, page body and creation date", async () => {
    const { vault } = await run([
      row({ name: " CocoIndex ", text: "ตรวจจับความเปลี่ยนแปลง\nแล้วประมวลผล\r\n เฉพาะส่วน", createdTime: "2026-07-06T07:58:00.000Z" }),
    ]);

    expect(await vault.getEntry("cocoindex-io/cocoindex")).toEqual({
      repoSlug: "cocoindex-io/cocoindex",
      url: "https://github.com/cocoindex-io/cocoindex",
      displayName: "CocoIndex",
      category: "RAG",
      tags: [],
      summary: "ตรวจจับความเปลี่ยนแปลง แล้วประมวลผล เฉพาะส่วน",
      addedDate: "2026-07-06",
      description: "Notes about CocoIndex\n",
    });
  });

  it("dates an Entry by the curator's day, not UTC's", async () => {
    const { vault } = await run([row({ createdTime: "2026-07-06T20:30:00.000Z" })]);

    expect((await vault.getEntry("cocoindex-io/cocoindex"))?.addedDate).toBe("2026-07-07");
  });

  it("maps each database and its sub-type to a Category, creating the missing ones", async () => {
    const { vault, report } = await run(
      [
        row({ database: RAG, url: "https://github.com/a/rag" }),
        row({ database: CODING, subType: "Tools & Frameworks", url: "https://github.com/a/tool" }),
        row({ database: CODING, subType: null, url: "https://github.com/a/coding" }),
        row({ database: CLAUDE, subType: "Research", url: "https://github.com/a/research" }),
      ],
      ["rag"],
    );

    const categoryOf = async (slug: string) => (await vault.getEntry(slug))?.category;
    expect(await categoryOf("a/rag")).toBe("rag");
    expect(await categoryOf("a/tool")).toBe("AI-Coding :: Tools & Frameworks");
    expect(await categoryOf("a/coding")).toBe("AI-Coding");
    expect(await categoryOf("a/research")).toBe("Claude :: Research");
    expect((await vault.listCategories()).map((c) => c.name)).toEqual([
      "rag",
      "AI-Coding :: Tools & Frameworks",
      "AI-Coding",
      "Claude :: Research",
    ]);
    expect(report.categoriesCreated).toEqual(["AI-Coding :: Tools & Frameworks", "AI-Coding", "Claude :: Research"]);
  });

  it("skips rows without a GitHub repository URL, saying why", async () => {
    const { vault, report } = await run([
      row({ name: "No link", url: null }),
      row({ name: "Paper", url: "https://huggingface.co/papers/2401.00001" }),
      row({ name: "Profile", url: "https://github.com/settings/profile" }),
      row({ name: "Elsewhere", database: "Prompts", url: "https://github.com/a/b" }),
    ]);

    expect(await vault.listEntries()).toEqual([]);
    expect(report.skipped.map((s) => [s.row.name, s.reason])).toEqual([
      ["No link", expect.stringMatching(/no URL/)],
      ["Paper", expect.stringMatching(/not a GitHub repository/)],
      ["Profile", expect.stringMatching(/not a GitHub repository/)],
      ["Elsewhere", expect.stringMatching(/not one of the three/)],
    ]);
  });

  it("repairs a URL pasted twice back-to-back", async () => {
    const { vault, report } = await run([
      row({ name: "Coco", url: "https://github.com/cocoindex-io/cocoindexhttps://github.com/cocoindex-io/cocoindex" }),
      row({ name: "Arrow", url: "https://github.com/apache/arrow/ https://github.com/apache/arrow" }),
    ]);

    expect(await vault.getEntry("cocoindex-io/cocoindex")).toBeDefined();
    expect(await vault.getEntry("apache/arrow")).toBeDefined();
    expect(report.repaired).toEqual([
      { row: expect.objectContaining({ name: "Coco" }), repair: expect.stringMatching(/pasted twice/) },
      { row: expect.objectContaining({ name: "Arrow" }), repair: expect.stringMatching(/pasted twice/) },
    ]);
  });

  it("does not guess between two different repositories in one URL field", async () => {
    const { vault, report } = await run([row({ url: "https://github.com/a/onehttps://github.com/a/two" })]);

    expect(await vault.listEntries()).toEqual([]);
    expect(report.skipped).toHaveLength(1);
  });

  it("shortens a Summary over the limit and reports it", async () => {
    const { vault, report } = await run([row({ text: "ก".repeat(350) })]);

    const summary = (await vault.getEntry("cocoindex-io/cocoindex"))?.summary ?? "";
    expect([...summary]).toHaveLength(300);
    expect(summary.endsWith("…")).toBe(true);
    expect(report.shortened).toEqual([{ repoSlug: "cocoindex-io/cocoindex", from: 350 }]);
  });

  it("merges rows with the same Repo Slug into one Entry", async () => {
    const { vault, report } = await run([
      row({
        database: RAG,
        name: "CocoIndex",
        url: "https://github.com/cocoindex-io/cocoindex",
        createdTime: "2026-07-06T03:00:00.000Z",
        lastEditedTime: "2026-07-30T00:00:00.000Z",
        body: "RAG notes\n",
      }),
      row({
        database: CODING,
        subType: "Tools & Frameworks",
        name: "cocoindex",
        url: "https://github.com/CocoIndex-io/CocoIndex/tree/main",
        createdTime: "2026-05-01T03:00:00.000Z",
        lastEditedTime: "2026-08-15T00:00:00.000Z",
        body: "Coding notes\n",
      }),
      row({ database: CLAUDE, subType: "Research", name: "CocoIndex", createdTime: "2026-06-01T03:00:00.000Z", lastEditedTime: "2026-06-02T00:00:00.000Z", body: "RAG notes\n" }),
    ]);

    const [entry, ...others] = await vault.listEntries();
    expect(others).toEqual([]);
    expect(entry).toMatchObject({ addedDate: "2026-05-01", category: "AI-Coding :: Tools & Frameworks" });
    expect(entry?.description).toBe(
      `## From ${CODING}: cocoindex\n\nCoding notes\n\n## From ${CLAUDE}: CocoIndex\n\nRAG notes\n`,
    );
    expect(report.merged).toEqual([
      {
        repoSlug: entry?.repoSlug,
        sources: [expect.objectContaining({ database: CODING }), expect.objectContaining({ database: CLAUDE }), expect.objectContaining({ database: RAG })],
        notKept: ['Name "CocoIndex"'],
      },
    ]);
  });

  it("reports the Names and Texts of merged rows that the Entry did not keep", async () => {
    const { vault, report } = await run([
      row({ name: "Coco", text: "Old text", lastEditedTime: "2026-07-01T00:00:00.000Z" }),
      row({ name: "CocoIndex", text: "New text", lastEditedTime: "2026-08-01T00:00:00.000Z" }),
      row({ name: "Coco", text: "New text", lastEditedTime: "2026-06-01T00:00:00.000Z" }),
    ]);

    expect(await vault.getEntry("cocoindex-io/cocoindex")).toMatchObject({ displayName: "CocoIndex", summary: "New text" });
    expect(report.merged[0]?.notKept).toEqual(['Name "Coco"', 'Text "Old text"']);
    expect(renderReport(report)).toMatch(/not kept: Name "Coco"; Text "Old text"/);
  });

  it("keeps one Description when merged rows say the same thing", async () => {
    const { vault } = await run([row({ body: "Same\n" }), row({ body: "Same\n\n" }), row({ body: "" })]);

    expect((await vault.getEntry("cocoindex-io/cocoindex"))?.description).toBe("Same\n");
  });

  it("never overwrites an Entry already in the Vault, reporting it instead, so a re-run changes nothing", async () => {
    const { dir, vault, report: first } = await run([row(), row({ name: "Arrow", url: "https://github.com/apache/arrow" })]);
    await vault.editEntry("cocoindex-io/cocoindex", { summary: "Curated by hand" });
    const before = git(dir, "status", "--porcelain");

    const second = await importFromNotion(source([row(), row({ name: "Arrow", url: "https://github.com/apache/arrow" })]), vault, {
      timeZone: "Asia/Bangkok",
    });

    expect(first.imported.map((i) => i.repoSlug).sort()).toEqual(["apache/arrow", "cocoindex-io/cocoindex"]);
    expect(second.imported).toEqual([]);
    expect(second.conflicts.map((c) => c.repoSlug).sort()).toEqual(["apache/arrow", "cocoindex-io/cocoindex"]);
    expect((await vault.getEntry("cocoindex-io/cocoindex"))?.summary).toBe("Curated by hand");
    expect(git(dir, "status", "--porcelain")).toBe(before);
  });

  it("reports a page body Notion could not give in full", async () => {
    const { report } = await run([row({ name: "Long page", bodyIncomplete: true })]);

    expect(report.incomplete).toEqual([expect.objectContaining({ name: "Long page" })]);
    expect(renderReport(report)).toMatch(/## Incomplete Descriptions \(1\)[\s\S]*Long page/);
  });

  it("leaves the imported Entries as Unsynced Changes", async () => {
    const { vault } = await run([row()]);

    expect(await vault.unsyncedChanges()).toContainEqual({ kind: "entry", action: "add", repoSlug: "cocoindex-io/cocoindex" });
  });
});

describe("the import report", () => {
  it("lists imported, merged, repaired, skipped and conflicting rows", async () => {
    const { vault } = await run([row({ name: "Arrow", url: "https://github.com/apache/arrow" })]);
    const report = await importFromNotion(
      source([
        row({ name: "Arrow", url: "https://github.com/apache/arrow" }),
        row({ name: "Coco A", body: "A\n" }),
        row({ name: "Coco B", body: "B\n", url: "https://github.com/cocoindex-io/cocoindexhttps://github.com/cocoindex-io/cocoindex" }),
        row({ name: "No link", url: null }),
        row({ name: "Long", url: "https://github.com/a/long", text: "x".repeat(301) }),
      ]),
      vault,
      { timeZone: "Asia/Bangkok" },
    );

    const markdown = renderReport(report);

    expect(markdown).toMatch(/^# Notion import report/);
    expect(markdown).toMatch(/## Imported \(2\)[\s\S]*cocoindex-io\/cocoindex/);
    expect(markdown).toMatch(/## Summaries shortened \(1\)[\s\S]*a\/long: 301/);
    expect(markdown).toMatch(/## Merged \(1\)[\s\S]*Coco A[\s\S]*Coco B/);
    expect(markdown).toMatch(/## Repaired \(1\)[\s\S]*Coco B[\s\S]*pasted twice/);
    expect(markdown).toMatch(/## Skipped \(1\)[\s\S]*No link/);
    expect(markdown).toMatch(/## Conflicts \(1\)[\s\S]*apache\/arrow/);
  });
});

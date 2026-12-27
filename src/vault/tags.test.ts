import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openVault } from "./vault";
import { makeWorkingDir, vaultWith, writeFile } from "./testVault";

const REACT = { url: "https://github.com/facebook/react", category: "Tool", summary: "UI library", description: "Notes\n" };
const FILE = "entries/facebook__react.md";

async function vaultWithTags(...tags: string[]) {
  const setup = vaultWith();
  const saved = await setup.vault.addEntry({ ...REACT, tags });
  return { ...setup, saved, text: () => readFileSync(join(setup.dir, FILE), "utf8") };
}

/** A Vault whose one Entry was written by hand, with these lines for its Tags. */
function handEdited(tagLines: string) {
  const dir = makeWorkingDir();
  writeFile(dir, "categories.yml", '- "Tool"\n');
  const fields = 'url: "https://github.com/facebook/react"\ndisplayName: "React"\ncategory: "Tool"\naddedDate: "2026-11-01"\n';
  writeFile(dir, FILE, `---\n${fields}${tagLines}\n---\n\nNotes\n`);
  return openVault(dir);
}

describe("saving Tags", () => {
  it("keeps them in order, on the Entry and in its file", async () => {
    const { vault, saved, text } = await vaultWithTags("ui", "react", "ภาษาไทย");

    expect(saved.tags).toEqual(["ui", "react", "ภาษาไทย"]);
    expect((await vault.getEntry("facebook/react"))?.tags).toEqual(["ui", "react", "ภาษาไทย"]);
    expect(text()).toContain('tags:\n  - "ui"\n  - "react"\n  - "ภาษาไทย"\n');
    expect(await vault.validate()).toEqual([]);
  });

  it("makes different spellings of a Tag the same one", async () => {
    const { saved } = await vaultWithTags("MCP", " mcp ", "#mcp", "ｍｃｐ", "Agent  Memory", "# RAG", "", " # ", "C#");

    expect(saved.tags).toEqual(["mcp", "agent-memory", "rag", "c#"]);
  });

  it("keeps Thai as a Thai keyboard types it, whichever way it was typed", async () => {
    const { saved } = await vaultWithTags("น้ำ", "น้ํา", "นํ้า");

    expect(saved.tags).toEqual(["น้\u0e33"]);
  });

  it("does the same for Lao, and always saves what validation accepts", async () => {
    const { vault, saved } = await vaultWithTags("ນຳ", "ນໍາ", "J\u030c", "\u0307\u0e4d\u0e48\u0e32");

    expect(saved.tags).toEqual(["ນ\u0eb3", "\u01f0", expect.any(String)]);
    expect(await vault.validate()).toEqual([]);
  });

  it("refuses a Tag longer than 40 characters, not counting what is trimmed", async () => {
    const { vault, saved } = await vaultWithTags(` #${"ก".repeat(40)} `);

    expect(saved.tags).toEqual(["ก".repeat(40)]);
    await expect(vault.editEntry("facebook/react", { tags: ["x".repeat(41)] })).rejects.toMatchObject({ code: "tag-too-long" });
    expect((await vault.getEntry("facebook/react"))?.tags).toEqual(["ก".repeat(40)]);
  });

  it("replaces them in an edit, leaves them alone when not mentioned, and removes them all when given none", async () => {
    const { vault, text } = await vaultWithTags("ui");

    await vault.editEntry("facebook/react", { tags: ["Web", "ui"] });
    expect((await vault.editEntry("facebook/react", { summary: "New" })).tags).toEqual(["web", "ui"]);
    expect((await vault.editEntry("facebook/react", { tags: "oops" as never })).tags).toEqual(["web", "ui"]);

    expect((await vault.editEntry("facebook/react", { tags: [] })).tags).toEqual([]);
    expect(text()).not.toContain("tags");
  });

  it("adds no Tag field to an Entry without Tags", async () => {
    const { vault, saved, text } = await vaultWithTags();
    const before = text();

    await vault.editEntry("facebook/react", { summary: "UI library", tags: [] });

    expect(saved.tags).toEqual([]);
    expect(before).not.toContain("tags");
    expect(text()).toBe(before);
  });
});

describe("listing Tags", () => {
  it("counts the Entries that have each one, most used first, then by name", async () => {
    const { vault } = await vaultWithTags("ui", "web", "mcp");
    await vault.addEntry({ url: "https://github.com/acme/tool", category: "RAG", tags: ["mcp"] });

    expect(await vault.listTags()).toEqual([
      { name: "mcp", entryCount: 2 },
      { name: "ui", entryCount: 1 },
      { name: "web", entryCount: 1 },
    ]);
  });
});

describe("Tags written by hand", () => {
  const problemsWith = async (tagLines: string) =>
    (await handEdited(tagLines).validate()).map(({ file, message }) => {
      expect(file).toBe(FILE);
      return message;
    });

  it("are fine in normal form, or left empty", async () => {
    for (const lines of ['tags:\n  - "mcp"\n  - "ทำงาน"', "tags: [mcp, agent-memory]", "tags:", "tags: []"]) expect(await problemsWith(lines)).toEqual([]);
  });

  it("are a Validation Problem when not in normal form, repeated or too long", async () => {
    expect(await problemsWith('tags: ["Agent Memory"]')).toEqual([expect.stringMatching(/"Agent Memory".*"agent-memory"/)]);
    expect(await problemsWith('tags: ["mcp", "ui", "mcp"]')).toEqual([expect.stringMatching(/"mcp".*more than once/)]);
    expect(await problemsWith('tags: ["mcp", "MCP"]')).toEqual([expect.stringMatching(/"MCP".*"mcp"/)]);
    expect(await problemsWith(`tags: ["${"x".repeat(41)}"]`)).toEqual([expect.stringMatching(/41 characters.*40/)]);
    expect(await problemsWith('tags: [" "]')).toEqual([expect.stringMatching(/blank/)]);
  });

  it("are a Validation Problem when they are not a list of text", async () => {
    expect(await problemsWith('tags: "mcp, ui"')).toEqual([expect.stringMatching(/tags.*list/)]);
    expect(await problemsWith("tags: [3.10]")).toEqual([expect.stringMatching(/quote/)]);
  });

  it("are read in normal form, so one untidy file doesn't split a Tag", async () => {
    expect((await handEdited('tags: ["MCP", "mcp"]').getEntry("facebook/react"))?.tags).toEqual(["mcp"]);
  });
});

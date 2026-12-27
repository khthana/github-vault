import { chmodSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openVault } from "./vault";
import { git, makeBareRemote, makeWorkingDir, vaultWith, writeFile } from "./testVault";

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

/** A synced Vault with an Entry for each Repo Slug, which has these Tags. */
async function vaultOf(tagsByRepoSlug: Record<string, string[]>) {
  const { dir, vault } = vaultWith();
  for (const [repoSlug, tags] of Object.entries(tagsByRepoSlug)) {
    await vault.addEntry({ url: `https://github.com/${repoSlug}`, category: "Tool", summary: "A tool", description: "Notes", tags });
  }
  git(dir, "add", "-A");
  git(dir, "commit", "-qm", "The Vault");
  git(dir, "remote", "add", "origin", makeBareRemote());
  git(dir, "push", "-qu", "origin", "main");
  const tags = async () => Object.fromEntries((await vault.listEntries()).map((entry) => [entry.repoSlug, entry.tags]));
  const texts = () => readdirSync(join(dir, "entries")).map((name) => readFileSync(join(dir, "entries", name), "utf8"));
  return { dir, vault, tags, texts };
}

describe("renaming a Tag", () => {
  it("changes it on every Entry that has it, in its place and in normal form, and nothing else", async () => {
    const { dir, vault, tags } = await vaultOf({ "a/one": ["ui", "agents", "web"], "b/two": ["agents"], "c/three": ["ui"], "d/four": [] });
    const before = await vault.existingEntry("a/one");

    expect(await vault.renameTag("#Agents", " AI  Agents ")).toEqual({ name: "ai-agents", entryCount: 2 });

    expect(await tags()).toEqual({ "a/one": ["ui", "ai-agents", "web"], "b/two": ["ai-agents"], "c/three": ["ui"], "d/four": [] });
    expect(await vault.existingEntry("a/one")).toEqual({ ...before, tags: ["ui", "ai-agents", "web"] });
    expect(git(dir, "status", "--porcelain").trim().split(/\s*\n\s*/)).toEqual(["M entries/a__one.md", "M entries/b__two.md"]);
    expect(await vault.unsyncedChanges()).toEqual([
      { kind: "entry", action: "edit", repoSlug: "a/one" },
      { kind: "entry", action: "edit", repoSlug: "b/two" },
    ]);
    expect(await vault.validate()).toEqual([]);
  });

  it("merges it into a Tag already in use, which no Entry then has twice", async () => {
    const { vault, tags } = await vaultOf({ "a/one": ["agent", "ui", "agents"], "b/two": ["agent"], "c/three": ["agents"] });

    expect(await vault.renameTag("agent", "agents", { merge: true })).toEqual({ name: "agents", entryCount: 3 });

    expect(await tags()).toEqual({ "a/one": ["agents", "ui"], "b/two": ["agents"], "c/three": ["agents"] });
  });

  it("refuses to merge unless asked to, and says how many Entries have the other Tag", async () => {
    const { vault } = await vaultOf({ "a/one": ["agent"], "b/two": ["agents"], "c/three": ["agents"] });

    await expect(vault.renameTag("agent", "Agents")).rejects.toMatchObject({ code: "tag-in-use", message: expect.stringMatching(/agents.*2 Entries/) });
    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("changes the file an Entry is in, even if that has the wrong name, and no other", async () => {
    const { dir, vault } = await vaultOf({ "a/one": ["ui"], "b/two": ["agent"] });
    const misnamed = join(dir, "entries", "b__two.md");
    const other = readFileSync(misnamed, "utf8").replace("Notes", "Other notes").replace("agent", "web");
    writeFile(dir, "entries/wrong.md", readFileSync(misnamed, "utf8"));
    writeFile(dir, "entries/b__two.md", other);

    await vault.renameTag("agent", "agents");

    expect(readFileSync(misnamed, "utf8")).toBe(other);
    expect(readFileSync(join(dir, "entries", "wrong.md"), "utf8")).toContain('- "agents"');
    expect(readdirSync(join(dir, "entries"))).toHaveLength(3);
  });

  it("changes nothing when the new name is another spelling of the same Tag", async () => {
    const { vault, tags } = await vaultOf({ "a/one": ["agent-memory"] });

    expect(await vault.renameTag("agent-memory", "Agent Memory")).toEqual({ name: "agent-memory", entryCount: 1 });

    expect(await tags()).toEqual({ "a/one": ["agent-memory"] });
    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("refuses a blank or too long name, and a Tag no Entry has, changing nothing", async () => {
    const { vault } = await vaultOf({ "a/one": ["ui"] });

    await expect(vault.renameTag("ui", " # ")).rejects.toMatchObject({ code: "blank-tag" });
    await expect(vault.renameTag("ui", "x".repeat(41))).rejects.toMatchObject({ code: "tag-too-long" });
    await expect(vault.renameTag("web", "ui")).rejects.toMatchObject({ code: "unknown-tag", message: expect.stringContaining("web") });
    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("leaves a valid Vault when it fails part-way, and finishes when run again", async () => {
    const { dir, vault, tags } = await vaultOf({ "a/one": ["agent", "agents"], "b/two": ["agent"], "c/three": ["agent"] });
    const locked = join(dir, "entries", "b__two.md");
    chmodSync(locked, 0o444);

    await expect(vault.renameTag("agent", "agents", { merge: true })).rejects.toThrow();
    expect(await vault.validate()).toEqual([]);
    expect((await tags())["b/two"]).toEqual(["agent"]);

    chmodSync(locked, 0o644);
    await vault.renameTag("agent", "agents", { merge: true });
    expect(await tags()).toEqual({ "a/one": ["agents"], "b/two": ["agents"], "c/three": ["agents"] });
  });
});

describe("removing a Tag", () => {
  it("takes it from every Entry that has it, as ordinary Unsynced Changes", async () => {
    const { vault, tags, texts } = await vaultOf({ "a/one": ["ui", "web"], "b/two": ["web"], "c/three": ["ui"] });

    await vault.removeTag("Web");

    expect(await tags()).toEqual({ "a/one": ["ui"], "b/two": [], "c/three": ["ui"] });
    expect(texts()[1]).not.toContain("tags");
    expect(await vault.listTags()).toEqual([{ name: "ui", entryCount: 2 }]);
    expect(await vault.unsyncedChanges()).toEqual([
      { kind: "entry", action: "edit", repoSlug: "a/one" },
      { kind: "entry", action: "edit", repoSlug: "b/two" },
    ]);
    expect(await vault.validate()).toEqual([]);
  });

  it("refuses a Tag no Entry has", async () => {
    const { vault } = await vaultOf({ "a/one": ["ui"] });
    await expect(vault.removeTag("web")).rejects.toMatchObject({ code: "unknown-tag" });
  });
});

describe("a repository's GitHub topics", () => {
  const found = (fullName: string, topics: string[]) => ({ checked: "2026-12-27", fullName, stars: 1, topics, archived: false });

  it("are known from the last refresh, for any folder and after a rename, written as Tags would be", async () => {
    const { dir, vault } = vaultWith();
    const topics = ["mcp", "x".repeat(41), "Agent Memory"];
    writeFile(dir, "github-facts.json", JSON.stringify({ repositories: { "old/kit": found("New/Kit", topics), "a/gone": { checked: "2026-12-27", missing: true } } }));

    for (const repoSlug of ["OLD/kit", "new/kit/skills/play"]) {
      expect(await vault.knownTopics(repoSlug)).toEqual(["mcp", "agent-memory"]);
    }
    for (const repoSlug of ["a/gone", "a/unchecked"]) expect(await vault.knownTopics(repoSlug)).toEqual([]);
  });

  it("are not added to an Entry, nor shown with its GitHub Facts", async () => {
    const { dir, vault } = await vaultOf({ "a/one": ["ui"] });
    writeFile(dir, "github-facts.json", JSON.stringify({ repositories: { "a/one": found("a/one", ["secret-topic"]) } }));

    expect((await vault.existingEntry("a/one")).tags).toEqual(["ui"]);
    expect(JSON.stringify([await vault.listEntries(), await vault.buildSnapshot()])).not.toContain("secret-topic");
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

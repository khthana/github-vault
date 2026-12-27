import { readdirSync, renameSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { vaultWith } from "./testVault";

/** A Vault with Categories Tool, RAG and Empty; two Entries in Tool, one in RAG. */
async function vaultWithEntries() {
  const setup = vaultWith({ categories: ["Tool", "RAG", "Empty"] });
  await setup.vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", summary: "UI" });
  await setup.vault.addEntry({ url: "https://github.com/vercel/next.js", category: "Tool", summary: "Web" });
  await setup.vault.addEntry({ url: "https://github.com/run-llama/llama_index", category: "RAG", summary: "RAG" });
  return setup;
}

describe("listing Categories", () => {
  it("gives each Category its Entry count, in the curator's order", async () => {
    const { vault } = await vaultWithEntries();

    expect(await vault.listCategories()).toEqual([
      { name: "Tool", entryCount: 2 },
      { name: "RAG", entryCount: 1 },
      { name: "Empty", entryCount: 0 },
    ]);
  });
});

const names = async (vault: { listCategories(): Promise<{ name: string }[]> }) =>
  (await vault.listCategories()).map((c) => c.name);

describe("adding a Category", () => {
  it("appends it to the list, trimmed, with no Entries", async () => {
    const { vault } = vaultWith({ categories: ["Tool"] });

    await vault.addCategory("  AI-Coding :: Skills & Plugins ");

    expect(await vault.listCategories()).toEqual([
      { name: "Tool", entryCount: 0 },
      { name: "AI-Coding :: Skills & Plugins", entryCount: 0 },
    ]);
  });

  it("can be chosen for an Entry once added", async () => {
    const { vault } = vaultWith({ categories: [] });

    await vault.addCategory("Tool");

    expect(await vault.addEntry({ url: "https://github.com/a/b", category: "Tool", summary: "s" })).toMatchObject({
      category: "Tool",
    });
  });

  it("refuses a name already in the list, ignoring letter case", async () => {
    const { vault } = vaultWith({ categories: ["Tool"] });

    await expect(vault.addCategory("tool")).rejects.toMatchObject({ code: "duplicate-category" });
    expect(await names(vault)).toEqual(["Tool"]);
  });

  it.each([[""], ["   "], ["two\nlines"]])("refuses the name %j", async (name) => {
    const { vault } = vaultWith({ categories: ["Tool"] });

    await expect(vault.addCategory(name)).rejects.toMatchObject({ code: "invalid-category-name" });
    expect(await names(vault)).toEqual(["Tool"]);
  });
});

describe("renaming a Category", () => {
  it("renames it in place and moves every Entry in it", async () => {
    const { vault } = await vaultWithEntries();

    await vault.renameCategory("tool", "AI-Coding :: Tools & Frameworks");

    expect(await vault.listCategories()).toEqual([
      { name: "AI-Coding :: Tools & Frameworks", entryCount: 2 },
      { name: "RAG", entryCount: 1 },
      { name: "Empty", entryCount: 0 },
    ]);
    expect((await vault.getEntry("facebook/react"))?.category).toBe("AI-Coding :: Tools & Frameworks");
    expect((await vault.getEntry("vercel/next.js"))?.category).toBe("AI-Coding :: Tools & Frameworks");
    expect((await vault.getEntry("run-llama/llama_index"))?.category).toBe("RAG");
  });

  it("keeps everything else about the moved Entries", async () => {
    const { vault } = await vaultWithEntries();
    const before = await vault.getEntry("facebook/react");

    await vault.renameCategory("Tool", "Library");

    expect(await vault.getEntry("facebook/react")).toEqual({ ...before, category: "Library" });
  });

  it("allows a change of letter case only", async () => {
    const { vault } = await vaultWithEntries();

    await vault.renameCategory("Tool", "TOOL");

    expect(await names(vault)).toEqual(["TOOL", "RAG", "Empty"]);
    expect((await vault.getEntry("facebook/react"))?.category).toBe("TOOL");
  });

  it("changes nothing when the name is the same", async () => {
    const { vault } = await vaultWithEntries();

    expect(await vault.renameCategory("Tool", "Tool")).toEqual({ name: "Tool", entryCount: 2 });
    expect(await names(vault)).toEqual(["Tool", "RAG", "Empty"]);
  });

  it("changes the file an Entry is in, even if that has the wrong name", async () => {
    const { dir, vault } = vaultWith({ categories: ["Tool"] });
    await vault.addEntry({ url: "https://github.com/a/one", category: "Tool" });
    renameSync(join(dir, "entries", "a__one.md"), join(dir, "entries", "wrong.md"));

    await vault.renameCategory("Tool", "Library");

    expect(readdirSync(join(dir, "entries"))).toEqual(["wrong.md"]);
    expect((await vault.existingEntry("a/one")).category).toBe("Library");
  });

  it("refuses a new name that another Category already has, changing nothing", async () => {
    const { vault } = await vaultWithEntries();

    await expect(vault.renameCategory("Tool", "rag")).rejects.toMatchObject({ code: "duplicate-category" });
    expect(await names(vault)).toEqual(["Tool", "RAG", "Empty"]);
    expect((await vault.getEntry("facebook/react"))?.category).toBe("Tool");
  });

  it("refuses an unknown Category or a blank new name", async () => {
    const { vault } = await vaultWithEntries();

    await expect(vault.renameCategory("Nope", "Other")).rejects.toMatchObject({ code: "unknown-category" });
    await expect(vault.renameCategory("Tool", " ")).rejects.toMatchObject({ code: "invalid-category-name" });
  });
});

describe("removing a Category", () => {
  it("removes an unused Category", async () => {
    const { vault } = await vaultWithEntries();

    await vault.removeCategory("empty");

    expect(await names(vault)).toEqual(["Tool", "RAG"]);
  });

  it("refuses while Entries use it, saying how many", async () => {
    const { vault } = await vaultWithEntries();

    const refusal = vault.removeCategory("Tool");

    await expect(refusal).rejects.toMatchObject({ code: "category-in-use", details: { entryCount: 2 } });
    await expect(refusal).rejects.toThrow(/2 Entries/);
    expect(await names(vault)).toEqual(["Tool", "RAG", "Empty"]);
  });

  it("says '1 Entry' for a single Entry", async () => {
    const { vault } = await vaultWithEntries();

    await expect(vault.removeCategory("RAG")).rejects.toThrow(/1 Entry\b/);
  });

  it("refuses an unknown Category", async () => {
    const { vault } = await vaultWithEntries();

    await expect(vault.removeCategory("Nope")).rejects.toMatchObject({ code: "unknown-category" });
  });
});

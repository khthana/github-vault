import { describe, expect, it } from "vitest";
import type { EntryChanges } from "./shared";
import { vaultWith } from "./testVault";

async function vaultWithReact() {
  const setup = vaultWith({ categories: ["Tool", "RAG"] });
  await setup.vault.addEntry({
    url: "https://github.com/facebook/react",
    displayName: "React",
    summary: "UI library",
    category: "Tool",
    description: "My notes\n",
  });
  return setup;
}

describe("editing an Entry", () => {
  it("updates Display Name, Summary, Category and Description", async () => {
    const { vault } = await vaultWithReact();

    await vault.editEntry("facebook/react", {
      displayName: "React (Meta)",
      summary: "The UI library",
      category: "rag",
      description: "Updated notes\n",
    });

    expect(await vault.getEntry("facebook/react")).toEqual({
      repoSlug: "facebook/react",
      url: "https://github.com/facebook/react",
      displayName: "React (Meta)",
      category: "RAG",
      tags: [],
      summary: "The UI library",
      addedDate: "2026-11-26",
      description: "Updated notes\n",
    });
  });

  it("leaves fields that are not mentioned unchanged", async () => {
    const { vault } = await vaultWithReact();

    await vault.editEntry("FACEBOOK/react", { summary: "Changed" });

    expect(await vault.getEntry("facebook/react")).toMatchObject({
      displayName: "React",
      category: "Tool",
      summary: "Changed",
      description: "My notes\n",
    });
  });

  it("refuses an unknown Category and leaves the Entry as it was", async () => {
    const { vault } = await vaultWithReact();

    await expect(vault.editEntry("facebook/react", { category: "Nope" })).rejects.toMatchObject({
      code: "unknown-category",
    });
    expect((await vault.getEntry("facebook/react"))?.category).toBe("Tool");
  });

  it("applies the Summary rules: one line, at most 300 characters", async () => {
    const { vault } = await vaultWithReact();

    await vault.editEntry("facebook/react", { summary: "two\nlines" });
    expect((await vault.getEntry("facebook/react"))?.summary).toBe("two lines");

    await expect(vault.editEntry("facebook/react", { summary: "x".repeat(301) })).rejects.toMatchObject({
      code: "summary-too-long",
    });
  });

  it("falls back to the repository name when the Display Name is cleared", async () => {
    const { vault } = await vaultWithReact();

    await vault.editEntry("facebook/react", { displayName: "  " });

    expect((await vault.getEntry("facebook/react"))?.displayName).toBe("react");
  });

  it("refuses to edit an Entry that is not in the Vault", async () => {
    const { vault } = await vaultWithReact();

    await expect(vault.editEntry("nobody/nothing", { summary: "x" })).rejects.toMatchObject({
      code: "entry-not-found",
    });
  });
});

describe("correcting an Entry's URL", () => {
  it("moves the Entry to the new Repo Slug, keeping Added Date and Description", async () => {
    const { vault } = await vaultWithReact();

    const edited = await vault.editEntry("facebook/react", { url: "https://github.com/react-team/react/" });

    expect(edited).toMatchObject({
      repoSlug: "react-team/react",
      url: "https://github.com/react-team/react",
      addedDate: "2026-11-26",
      description: "My notes\n",
    });
    expect(await vault.getEntry("facebook/react")).toBeUndefined();
    expect((await vault.listEntries()).map((e) => e.repoSlug)).toEqual(["react-team/react"]);
  });

  it("allows a change of letter case only", async () => {
    const { vault } = await vaultWithReact();

    await vault.editEntry("facebook/react", { url: "https://github.com/Facebook/React" });

    expect((await vault.listEntries()).map((e) => e.repoSlug)).toEqual(["Facebook/React"]);
  });

  it("refuses a URL whose Repo Slug belongs to another Entry, changing nothing", async () => {
    const { vault } = await vaultWithReact();
    await vault.addEntry({ url: "https://github.com/vercel/next.js", displayName: "Next.js", category: "Tool" });

    await expect(vault.editEntry("facebook/react", { url: "https://github.com/vercel/next.js" })).rejects.toMatchObject({
      code: "duplicate-entry",
      message: expect.stringContaining("Next.js"),
    });
    expect((await vault.listEntries()).map((e) => e.repoSlug).sort()).toEqual(["facebook/react", "vercel/next.js"]);
  });

  it("refuses a URL that is not a GitHub repository", async () => {
    const { vault } = await vaultWithReact();

    await expect(vault.editEntry("facebook/react", { url: "https://gitlab.com/a/b" })).rejects.toMatchObject({
      code: "invalid-url",
    });
  });
});

describe("deleting an Entry", () => {
  it("removes it from the Vault", async () => {
    const { vault } = await vaultWithReact();
    await vault.addEntry({ url: "https://github.com/vercel/next.js", category: "Tool" });

    await vault.deleteEntry("Facebook/React");

    expect((await vault.listEntries()).map((e) => e.repoSlug)).toEqual(["vercel/next.js"]);
  });

  it("refuses to delete an Entry that is not in the Vault", async () => {
    const { vault } = await vaultWithReact();

    await expect(vault.deleteEntry("nobody/nothing")).rejects.toMatchObject({ code: "entry-not-found" });
  });
});

describe("changes that are not text", () => {
  it("leaves fields that are not strings unchanged instead of crashing", async () => {
    const { vault } = await vaultWithReact();
    const garbage = { displayName: 5, summary: null, description: {}, category: [] } as unknown as EntryChanges;

    await vault.editEntry("facebook/react", garbage);
    await vault.editEntry("facebook/react", null as unknown as EntryChanges);

    expect(await vault.getEntry("facebook/react")).toMatchObject({
      displayName: "React",
      summary: "UI library",
      category: "Tool",
      description: "My notes\n",
    });
  });
});

import { describe, expect, it } from "vitest";
import { openVault, VaultError } from "./vault";
import { makeWorkingDir, writeFile } from "./testVault";

function vaultWith(options: { categories?: string[]; about?: (repo: string) => Promise<string | undefined> } = {}) {
  const dir = makeWorkingDir();
  const categories = options.categories ?? ["Tool", "RAG"];
  writeFile(dir, "categories.yml", categories.map((c) => `- ${JSON.stringify(c)}\n`).join(""));
  const vault = openVault(dir, {
    lookupAbout: options.about ?? (async () => undefined),
    today: () => "2026-11-26",
  });
  return { dir, vault };
}

describe("adding an Entry", () => {
  it("creates an Entry that can be read back, with Added Date set to today", async () => {
    const { vault } = vaultWith();

    await vault.addEntry({
      url: "https://github.com/facebook/react",
      displayName: "React",
      summary: "UI library",
      category: "Tool",
      description: "## Notes\n\nHooks.\n",
    });

    expect(await vault.listEntries()).toEqual([
      {
        repoSlug: "facebook/react",
        url: "https://github.com/facebook/react",
        displayName: "React",
        category: "Tool",
        summary: "UI library",
        addedDate: "2026-11-26",
        description: "## Notes\n\nHooks.\n",
      },
    ]);
  });
});

describe("Repo Slug from a pasted URL", () => {
  it.each([
    ["https://github.com/facebook/react", "facebook/react"],
    ["https://github.com/facebook/react/", "facebook/react"],
    ["https://github.com/facebook/react.git", "facebook/react"],
    ["http://www.github.com/facebook/react", "facebook/react"],
    ["github.com/facebook/react", "facebook/react"],
    ["  https://github.com/facebook/react?tab=readme#top  ", "facebook/react"],
    ["https://github.com/facebook/react/tree/main", "facebook/react"],
    ["https://github.com/facebook/react/issues/123", "facebook/react"],
    ["https://github.com/op7418/guizang-ppt-skill/blob/main/README.en.md", "op7418/guizang-ppt-skill"],
    [
      "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground",
      "anthropics/claude-plugins-official/plugins/playground",
    ],
    [
      "https://github.com/edenspiekermann/Skills/blob/main/skills/audit-design-system/SKILL.md",
      "edenspiekermann/Skills/skills/audit-design-system",
    ],
  ])("%s → %s", async (url, expected) => {
    const { vault } = vaultWith();

    const entry = await vault.addEntry({ url, category: "Tool" });

    expect(entry.repoSlug).toBe(expected);
    expect((await vault.getEntry(expected))?.repoSlug).toBe(expected);
  });

  it.each([
    "https://gitlab.com/a/b",
    "https://notgithub.com/a/b",
    "https://gist.github.com/a/b",
    "https://github.com/onlyowner",
    "not a url",
    "",
  ])("refuses %j as not a GitHub repository", async (url) => {
    const { vault } = vaultWith();

    await expect(vault.addEntry({ url, category: "Tool" })).rejects.toMatchObject({ code: "invalid-url" });
    expect(await vault.listEntries()).toEqual([]);
  });

  it("keeps different folders of one repository as separate Entries", async () => {
    const { vault } = vaultWith();

    await vault.addEntry({ url: "https://github.com/anthropics/claude-plugins-official", category: "Tool" });
    await vault.addEntry({
      url: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground",
      category: "Tool",
    });

    expect((await vault.listEntries()).map((e) => e.repoSlug).sort()).toEqual([
      "anthropics/claude-plugins-official",
      "anthropics/claude-plugins-official/plugins/playground",
    ]);
  });
});

describe("adding rules", () => {
  it("refuses a repository already in the Vault, naming the existing Entry", async () => {
    const { vault } = vaultWith();
    await vault.addEntry({ url: "https://github.com/facebook/react", displayName: "React", category: "Tool" });

    const again = vault.addEntry({ url: "https://github.com/Facebook/React.git/", category: "Tool" });

    await expect(again).rejects.toMatchObject({ code: "duplicate-entry", message: expect.stringContaining("React") });
    expect(await vault.listEntries()).toHaveLength(1);
  });

  it("refuses a Category that is not in the list", async () => {
    const { vault } = vaultWith({ categories: ["Tool"] });

    await expect(vault.addEntry({ url: "https://github.com/a/b", category: "Nope" })).rejects.toMatchObject({
      code: "unknown-category",
    });
  });

  it("matches the Category case-insensitively and stores the curated spelling", async () => {
    const { vault } = vaultWith({ categories: ["AI-Coding :: Tools & Frameworks"] });

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "ai-coding :: tools & frameworks" });

    expect(entry.category).toBe("AI-Coding :: Tools & Frameworks");
  });

  it("round-trips Thai text and YAML-sensitive characters in every field", async () => {
    const { vault } = vaultWith({ categories: ["AI-Coding :: Tools"] });

    await vault.addEntry({
      url: "https://github.com/a/b",
      displayName: 'Tool: "quoted" # not a comment',
      summary: "ตรวจจับความเปลี่ยนแปลง: แล้วประมวลผล",
      category: "AI-Coding :: Tools",
    });

    const [entry] = await vault.listEntries();
    expect(entry).toMatchObject({
      displayName: 'Tool: "quoted" # not a comment',
      summary: "ตรวจจับความเปลี่ยนแปลง: แล้วประมวลผล",
      category: "AI-Coding :: Tools",
    });
  });
});

describe("Summary", () => {
  it("is seeded from the repository's About text when not given", async () => {
    const asked: string[] = [];
    const { vault } = vaultWith({
      about: async (repo) => {
        asked.push(repo);
        return "Plugins for Claude Code";
      },
    });

    const entry = await vault.addEntry({
      url: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground",
      category: "Tool",
    });

    expect(entry.summary).toBe("Plugins for Claude Code");
    expect(asked).toEqual(["anthropics/claude-plugins-official"]);
  });

  it("uses the curator's text instead of the About text when given", async () => {
    const { vault } = vaultWith({ about: async () => "From GitHub" });

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "Tool", summary: "Mine" });

    expect(entry.summary).toBe("Mine");
  });

  it.each([
    ["returns nothing", async () => undefined],
    ["fails", async () => Promise.reject(new Error("rate limited"))],
  ])("is empty when the About lookup %s, and the Entry is still added", async (_label, about) => {
    const { vault } = vaultWith({ about });

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "Tool" });

    expect(entry.summary).toBe("");
    expect(await vault.listEntries()).toHaveLength(1);
  });

  it("turns line breaks into spaces so it stays one line", async () => {
    const { vault } = vaultWith();

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "Tool", summary: "first\r\n  second\nthird" });

    expect(entry.summary).toBe("first second third");
  });

  it("refuses a Summary longer than 300 characters", async () => {
    const { vault } = vaultWith();

    await expect(
      vault.addEntry({ url: "https://github.com/a/b", category: "Tool", summary: "x".repeat(301) }),
    ).rejects.toMatchObject({ code: "summary-too-long" });
  });

  it("shortens a long About text to 300 characters instead of refusing", async () => {
    const { vault } = vaultWith({ about: async () => "y".repeat(400) });

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "Tool" });

    expect(entry.summary).toHaveLength(300);
    expect(entry.summary.endsWith("…")).toBe(true);
  });
});

describe("review follow-ups", () => {
  it.each([
    "https://github.com/a/bhttps://github.com/a/b",
    "https://github.com/orgs/anthropics",
    "https://github.com/settings/profile",
    "https://github.com:8443/a/b",
    "https://user:secret@github.com/a/b",
    "ftp://github.com/a/b",
    "https://github.com/a/b/tree/main/%E0%A4%A",
  ])("refuses %j as not a GitHub repository", async (url) => {
    const { vault } = vaultWith();

    await expect(vault.addEntry({ url, category: "Tool" })).rejects.toMatchObject({ code: "invalid-url" });
  });

  it.each([
    ["github.com/facebook/react?tab=readme#top", "https://github.com/facebook/react"],
    ["http://www.github.com/facebook/react.git/", "https://github.com/facebook/react"],
    ["https://github.com/facebook/react/issues/123", "https://github.com/facebook/react"],
    [
      "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground?x=1",
      "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground",
    ],
  ])("stores %j as the clean link %j", async (pasted, stored) => {
    const { vault } = vaultWith();

    await vault.addEntry({ url: pasted, category: "Tool" });

    expect((await vault.listEntries())[0]?.url).toBe(stored);
  });

  it("defaults the Display Name to the repository name, even for an in-repo folder", async () => {
    const { vault } = vaultWith();

    const entry = await vault.addEntry({
      url: "https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground",
      category: "Tool",
    });

    expect(entry.displayName).toBe("claude-plugins-official");
  });

  it("never cuts a character in half when shortening a long About text", async () => {
    const { vault } = vaultWith({ about: async () => `${"a".repeat(298)}😀😀😀` });

    const entry = await vault.addEntry({ url: "https://github.com/a/b", category: "Tool" });

    expect(entry.summary).toBe(`${"a".repeat(298)}😀…`);
  });

  it("refuses a missing URL or Category with a typed error rather than crashing", async () => {
    const { vault } = vaultWith();

    await expect(vault.addEntry({} as never)).rejects.toMatchObject({ code: "invalid-url" });
    await expect(vault.addEntry({ url: "https://github.com/a/b" } as never)).rejects.toMatchObject({
      code: "unknown-category",
    });
  });

  it("refuses the second of two simultaneous adds of the same repository", async () => {
    const { vault } = vaultWith({ about: () => new Promise((resolve) => setTimeout(() => resolve("slow"), 30)) });

    const results = await Promise.allSettled([
      vault.addEntry({ url: "https://github.com/a/b", displayName: "First", category: "Tool" }),
      vault.addEntry({ url: "https://github.com/a/b", displayName: "Second", category: "Tool" }),
    ]);

    expect(results.map((r) => r.status).sort()).toEqual(["fulfilled", "rejected"]);
    expect((results.find((r) => r.status === "rejected") as PromiseRejectedResult).reason).toMatchObject({
      code: "duplicate-entry",
    });
    expect(await vault.listEntries()).toHaveLength(1);
  });
});

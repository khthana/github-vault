import { describe, expect, it } from "vitest";
import { openVault } from "./vault";
import { makeWorkingDir, writeFile } from "./testVault";

describe("reading Entries", () => {
  it("lists an Entry from its file, with the Repo Slug derived from the URL", async () => {
    const dir = makeWorkingDir();
    writeFile(
      dir,
      "entries/facebook__react.md",
      `---
url: https://github.com/facebook/react
displayName: React
category: Library
summary: The library for web and native user interfaces.
addedDate: 2026-11-20
---

## Why I keep it

Reference for **hooks**.
`,
    );

    const entries = await openVault(dir).listEntries();

    expect(entries).toEqual([
      {
        repoSlug: "facebook/react",
        url: "https://github.com/facebook/react",
        displayName: "React",
        category: "Library",
        tags: [],
        summary: "The library for web and native user interfaces.",
        addedDate: "2026-11-20",
        description: "## Why I keep it\n\nReference for **hooks**.\n",
      },
    ]);
  });
});

const entryFile = (url: string, displayName: string) => `---
url: ${url}
displayName: ${displayName}
category: Tool
summary: ""
addedDate: 2026-11-01
---
`;

describe("getting one Entry", () => {
  it("finds an Entry by Repo Slug regardless of letter case", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "entries/a__one.md", entryFile("https://github.com/a/one", "One"));
    writeFile(dir, "entries/b__two.md", entryFile("https://github.com/B/Two", "Two"));

    const entry = await openVault(dir).getEntry("b/TWO");

    expect(entry?.displayName).toBe("Two");
  });

  it("returns undefined for a Repo Slug not in the Vault", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "entries/a__one.md", entryFile("https://github.com/a/one", "One"));

    expect(await openVault(dir).getEntry("nobody/nothing")).toBeUndefined();
  });
});

describe("reading Categories", () => {
  it("lists Category names in the order the curator keeps them", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "categories.yml", '- "RAG"\n- "AI-Coding :: Tools & Frameworks"\n- "Claude :: Research"\n');

    expect((await openVault(dir).listCategories()).map((c) => c.name)).toEqual([
      "RAG",
      "AI-Coding :: Tools & Frameworks",
      "Claude :: Research",
    ]);
  });

  it("rejects a Category name that YAML does not read as plain text, naming the problem", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "categories.yml", "- RAG\n- AI-Coding :: Tools\n");

    await expect(openVault(dir).listCategories()).rejects.toThrow(/categories\.yml.*quote/i);
  });
});

describe("an empty Vault", () => {
  it("has no Entries and no Categories before anything is added", async () => {
    const vault = openVault(makeWorkingDir());

    expect(await vault.listEntries()).toEqual([]);
    expect(await vault.listCategories()).toEqual([]);
  });
});

describe("Entry files the curator edited by hand", () => {
  it("keeps the Repo Slug's original casing while still matching case-insensitively", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "entries/microsoft__skillopt.md", entryFile("https://github.com/microsoft/SkillOpt", "SkillOpt"));

    const vault = openVault(dir);

    expect((await vault.listEntries())[0]?.repoSlug).toBe("microsoft/SkillOpt");
    expect((await vault.getEntry("MICROSOFT/skillopt"))?.displayName).toBe("SkillOpt");
  });

  it("reads a file saved with a byte-order mark and a Description containing a --- rule", async () => {
    const dir = makeWorkingDir();
    writeFile(
      dir,
      "entries/a__one.md",
      "\uFEFF---\nurl: https://github.com/a/one\ndisplayName: One\ncategory: Tool\nsummary: s\naddedDate: 2026-11-01\n---\nAbove\n\n---\n\nBelow\n",
    );

    const [entry] = await openVault(dir).listEntries();

    expect(entry?.displayName).toBe("One");
    expect(entry?.description).toBe("Above\n\n---\n\nBelow\n");
  });

  it("names the file and the field when a required field is missing", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "entries/a__one.md", "---\nurl: https://github.com/a/one\ncategory: Tool\naddedDate: 2026-11-01\n---\n");

    await expect(openVault(dir).listEntries()).rejects.toThrow(/a__one\.md.*displayName/);
  });

  it("names the file when it has no frontmatter", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "entries/a__one.md", "just some notes\n");

    await expect(openVault(dir).listEntries()).rejects.toThrow(/a__one\.md/);
  });
});

describe("a hand-edited Category list", () => {
  it("explains that the file must be a list", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "categories.yml", "RAG: yes\n");

    await expect(openVault(dir).listCategories()).rejects.toThrow(/categories\.yml.*list/);
  });
});

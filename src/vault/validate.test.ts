import { describe, expect, it } from "vitest";
import { withDescriptions } from "./shared";
import { makeWorkingDir, writeFile } from "./testVault";
import { openVault, type VaultSnapshot } from "./vault";

function entryFile(fields: Record<string, string>, description = "Notes\n"): string {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${lines.join("\n")}\n---\n\n${description}`;
}

const react = {
  url: "https://github.com/facebook/react",
  displayName: "React",
  category: "Tool",
  summary: "UI library",
  addedDate: "2026-11-01",
};

/** A Vault laid out by hand, as if edited on github.com. */
function handEditedVault(files: Record<string, string>, categories = '- "Tool"\n- "RAG"\n') {
  const dir = makeWorkingDir();
  writeFile(dir, "categories.yml", categories);
  for (const [path, content] of Object.entries(files)) writeFile(dir, path, content);
  return openVault(dir);
}

describe("validating the Vault", () => {
  it("finds nothing wrong with good data", async () => {
    const vault = handEditedVault({ "entries/facebook__react.md": entryFile(react) });

    expect(await vault.validate()).toEqual([]);
  });

  it("names a file with bad frontmatter, and still checks the others", async () => {
    const vault = handEditedVault({
      "entries/facebook__react.md": entryFile(react),
      "entries/broken__one.md": "no frontmatter here\n",
      "entries/broken__two.md": entryFile({ ...react, url: "https://github.com/broken/two", displayName: "" }),
    });

    const problems = await vault.validate();

    expect(problems).toEqual(
      expect.arrayContaining([
        { file: "entries/broken__one.md", message: expect.stringMatching(/frontmatter/) },
        { file: "entries/broken__two.md", message: expect.stringMatching(/displayName/) },
      ]),
    );
    expect(problems).toHaveLength(2);
  });

  it("names a file whose Category is not in the list", async () => {
    const vault = handEditedVault({ "entries/facebook__react.md": entryFile({ ...react, category: "Library" }) });

    expect(await vault.validate()).toEqual([
      { file: "entries/facebook__react.md", message: expect.stringMatching(/"Library" is not a Category/) },
    ]);
  });

  it("names both files when two Entries have the same Repo Slug", async () => {
    const vault = handEditedVault({
      "entries/facebook__react.md": entryFile(react),
      "entries/react-copy.md": entryFile({ ...react, url: "https://github.com/Facebook/React/" }),
    });

    const problems = await vault.validate();

    expect(problems).toEqual(
      expect.arrayContaining([
        { file: "entries/facebook__react.md", message: expect.stringMatching(/same Repo Slug.*entries\/react-copy\.md/) },
        { file: "entries/react-copy.md", message: expect.stringMatching(/same Repo Slug.*entries\/facebook__react\.md/) },
      ]),
    );
  });

  it("names a file not named after its Repo Slug, so edits find it", async () => {
    const vault = handEditedVault({ "entries/react.md": entryFile(react) });

    expect(await vault.validate()).toEqual([
      { file: "entries/react.md", message: expect.stringMatching(/facebook__react\.md/) },
    ]);
  });

  it("names a file whose Added Date is not a date", async () => {
    const vault = handEditedVault({ "entries/facebook__react.md": entryFile({ ...react, addedDate: "last week" }) });

    expect(await vault.validate()).toEqual([
      { file: "entries/facebook__react.md", message: expect.stringMatching(/addedDate/) },
    ]);
  });

  it("reports an unreadable or duplicated Category list", async () => {
    expect(await handEditedVault({}, "RAG: yes\n").validate()).toEqual([
      { file: "categories.yml", message: expect.stringMatching(/list/) },
    ]);
    expect(await handEditedVault({}, '- "Tool"\n- "tool"\n').validate()).toEqual([
      { file: "categories.yml", message: expect.stringMatching(/"tool".*more than once/) },
    ]);
  });
});

describe("building the Snapshot", () => {
  const arrow = { ...react, url: "https://github.com/apache/arrow", displayName: "Arrow" };
  const files = { "entries/facebook__react.md": entryFile(react), "entries/apache__arrow.md": entryFile(arrow, "Columns\n") };

  it("lists every Entry and Category, Entries in Repo Slug order, and keeps the Descriptions apart", async () => {
    const { listing, descriptions } = await handEditedVault(files).buildSnapshot();

    expect(listing.categories).toEqual([
      { name: "Tool", entryCount: 2 },
      { name: "RAG", entryCount: 0 },
    ]);
    expect(listing.entries).toEqual([
      { ...arrow, repoSlug: "apache/arrow", tags: [], related: [] },
      { ...react, repoSlug: "facebook/react", tags: [], related: [] },
    ]);
    expect(descriptions).toEqual({ "apache/arrow": "Columns\n", "facebook/react": "Notes\n" });
  });

  it("gives back whole Entries once both files are read", async () => {
    const vault = handEditedVault(files);
    const { listing, descriptions } = JSON.parse(JSON.stringify(await vault.buildSnapshot())) as VaultSnapshot;

    const entries = (await vault.listEntries()).map((entry) => ({ ...entry, related: [] }));
    expect(withDescriptions(listing.entries, descriptions)).toEqual(entries);
  });

  it("works out the Related Entries, so that they don't have to wait for the Descriptions", async () => {
    const linking = entryFile(arrow, "Shown with [React](https://github.com/facebook/react)\n");
    const { listing } = await handEditedVault({ ...files, "entries/apache__arrow.md": linking }).buildSnapshot();

    expect(listing.entries.map(({ related }) => related)).toEqual([
      [{ repoSlug: "facebook/react", displayName: "React", reasons: ["linked from the Description"] }],
      [{ repoSlug: "apache/arrow", displayName: "Arrow", reasons: ["its Description links here"] }],
    ]);
  });

  it("names the Descriptions file after what is in it, so that an older copy is never taken for it", async () => {
    const nameWith = async (description: string, summary = "UI library") => {
      const vault = handEditedVault({ "entries/facebook__react.md": entryFile({ ...react, summary }, description) });
      return (await vault.buildSnapshot()).listing.descriptionsFile;
    };

    expect(await nameWith("Notes\n")).toMatch(/^descriptions-[0-9a-f]+\.json$/);
    expect(await nameWith("Notes\n")).toBe(await nameWith("Notes\n", "Changed"));
    expect(await nameWith("Notes\n")).not.toBe(await nameWith("Other notes\n"));
  });

  it("refuses invalid data, listing every problem", async () => {
    const vault = handEditedVault({
      "entries/facebook__react.md": entryFile({ ...react, category: "Library" }),
      "entries/broken.md": "nope\n",
    });

    const refusal = vault.buildSnapshot();

    await expect(refusal).rejects.toMatchObject({ code: "invalid-vault" });
    await expect(refusal).rejects.toThrow(/entries\/facebook__react\.md[\s\S]*entries\/broken\.md|entries\/broken\.md[\s\S]*entries\/facebook__react\.md/);
  });
});

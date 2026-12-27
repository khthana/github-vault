import { describe, expect, it } from "vitest";
import { vaultWith } from "./testVault";

const urlOf = (repoSlug: string) => `https://github.com/${repoSlug}`;

/** One Entry with nothing in it, one with everything, and one that only lacks Tags. */
async function vaultWithGaps() {
  const setup = vaultWith();
  await setup.vault.addEntry({ url: urlOf("a/bare"), category: "RAG" });
  await setup.vault.addEntry({ url: urlOf("a/full"), category: "Tool", summary: "Mine", description: "My notes\n", tags: ["mine"] });
  await setup.vault.addEntry({ url: urlOf("a/untagged"), category: "Tool", summary: "Mine", description: "My notes\n" });
  return setup;
}

describe("filling Gaps", () => {
  it("fills what is empty in several Entries and leaves the rest of each as it was", async () => {
    const { vault } = await vaultWithGaps();
    const untagged = await vault.getEntry("a/untagged");

    const saved = await vault.fillGaps([
      { repoSlug: "A/bare", summary: "One\nline", description: "Text\n", tags: ["MCP", "mcp"] },
      { repoSlug: "a/untagged", tags: ["mcp"] },
    ]);

    expect(saved.map((entry) => entry.repoSlug)).toEqual(["a/bare", "a/untagged"]);
    expect(await vault.getEntry("a/bare")).toMatchObject({ summary: "One line", description: "Text\n", tags: ["mcp"], displayName: "bare" });
    expect(await vault.getEntry("a/untagged")).toEqual({ ...untagged, tags: ["mcp"] });
  });

  it("never replaces anything, and then saves nothing at all", async () => {
    const { vault } = await vaultWithGaps();
    const before = await vault.listEntries();
    const refused = async (fill: object) => {
      const good = { repoSlug: "a/bare", tags: ["mcp"] };
      await expect(vault.fillGaps([good, { repoSlug: "a/full", ...fill }])).rejects.toMatchObject({
        code: "field-not-empty",
        message: expect.stringContaining("a/full"),
      });
    };

    await refused({ summary: "Theirs" });
    await refused({ description: "Theirs" });
    await refused({ tags: ["theirs"] });
    expect(await vault.listEntries()).toEqual(before);
  });

  it("checks everything before saving anything, naming the Entry that is wrong", async () => {
    const { vault } = await vaultWithGaps();
    const before = await vault.listEntries();
    const good = { repoSlug: "a/untagged", tags: ["mcp"] };
    const problemWith = (...fills: { repoSlug: string; summary?: string; tags?: string[] }[]) =>
      vault.fillGaps([good, ...fills]).then(
        () => "saved",
        (e) => `${e.code}: ${e.message}`,
      );

    expect(await problemWith({ repoSlug: "a/none", tags: ["x"] })).toMatch(/^entry-not-found: .*a\/none/);
    expect(await problemWith({ repoSlug: "a/bare", summary: "x".repeat(301) })).toMatch(/^summary-too-long: a\/bare/);
    expect(await problemWith({ repoSlug: "a/bare", tags: ["x".repeat(41)] })).toMatch(/^tag-too-long: a\/bare/);
    expect(await problemWith({ repoSlug: "A/untagged", summary: "x" })).toMatch(/^duplicate-entry: .*more than once/);
    expect(await vault.listEntries()).toEqual(before);
  });
});

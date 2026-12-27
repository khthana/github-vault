import { describe, expect, it } from "vitest";
import { entryLike, vaultWith, writeFile } from "./testVault";
import { correctedUrl, needsAttention, upstreamStatus } from "./upstream";

const checked = "2026-12-27";
/** What the refresh records for a repository GitHub knows. */
const found = (fullName: string, more: object = {}) => ({ checked, fullName, stars: 1, topics: [], archived: false, ...more });

/** A Vault with an Entry for each URL, and these GitHub Facts. */
async function vaultOf(urls: string[], repositories: Record<string, object>) {
  const { dir, vault } = vaultWith();
  for (const url of urls) {
    await vault.addEntry({ url: `https://github.com/${url}`, displayName: `Name of ${url}`, category: "Tool", tags: ["mcp"], summary: "A tool", description: "Notes" });
  }
  writeFile(dir, "github-facts.json", JSON.stringify({ repositories }));
  return vault;
}

describe("Upstream Status", () => {
  it("says what became of the repository, the most serious first", async () => {
    const vault = await vaultOf(["a/fine", "a/old", "a/shelved", "a/shelved-and-old", "a/gone", "a/unchecked"], {
      "a/fine": found("A/Fine"),
      "a/old": found("b/new"),
      "a/shelved": found("a/shelved", { archived: true }),
      "a/shelved-and-old": found("b/shelved", { archived: true }),
      "a/gone": { checked, missing: true },
    });
    const status = async (repoSlug: string) => upstreamStatus(await vault.existingEntry(repoSlug));

    expect(await status("a/fine")).toBe("active");
    expect(await status("a/old")).toBe("renamed");
    expect(await status("a/shelved")).toBe("archived");
    expect(await status("a/shelved-and-old")).toBe("renamed");
    expect(await status("a/gone")).toBe("missing");
    expect(await status("a/unchecked")).toBeUndefined();
  });

  it("is missing for an Entry whose folder is gone, whatever became of the repository", async () => {
    const vault = await vaultOf(["a/kit", "a/kit/tree/main/play", "a/kit/tree/main/work"], {
      "a/kit": found("b/kit", { missingFolders: ["play"] }),
    });
    const status = async (repoSlug: string) => upstreamStatus(await vault.existingEntry(repoSlug));

    expect(await status("a/kit/play")).toBe("missing");
    expect(await status("a/kit/work")).toBe("renamed");
    expect(await status("a/kit")).toBe("renamed");
  });

  it("asks for attention unless the repository is active or not checked yet", () => {
    const withFacts = (gitHubFacts?: object) => needsAttention(entryLike("a/one", { gitHubFacts: gitHubFacts && { checked, ...gitHubFacts } }));

    expect(withFacts({ notFound: "repository" })).toBe(true);
    expect(withFacts({ fullName: "b/one" })).toBe(true);
    expect(withFacts({ fullName: "a/one", archived: true })).toBe(true);
    expect(withFacts({ fullName: "a/one", archived: false })).toBe(false);
    expect(withFacts()).toBe(false);
  });
});

describe("correcting the URL of a renamed repository", () => {
  it("keeps the folder and everything the curator wrote, and the Entry is no longer renamed", async () => {
    const vault = await vaultOf(["old/kit/tree/dev/skills/my%20play"], { "old/kit": found("New/Kit") });
    const before = await vault.existingEntry("old/kit/skills/my play");

    await vault.editEntry(before.repoSlug, { url: correctedUrl(before) });

    const after = await vault.existingEntry("new/kit/skills/my play");
    expect(after).toEqual({ ...before, repoSlug: "New/Kit/skills/my play", url: "https://github.com/New/Kit/tree/dev/skills/my%20play" });
    expect(upstreamStatus(after)).toBe("active");
    expect(await vault.listEntries()).toHaveLength(1);
  });

  it("is refused when the new Repo Slug has an Entry, naming it, and changes nothing", async () => {
    const vault = await vaultOf(["old/name", "new/name"], { "old/name": found("new/name"), "new/name": found("new/name") });
    const before = await vault.listEntries();

    const refusal = vault.editEntry("old/name", { url: correctedUrl(await vault.existingEntry("old/name")) });

    await expect(refusal).rejects.toMatchObject({ code: "duplicate-entry", message: expect.stringContaining("Name of new/name") });
    expect(await vault.listEntries()).toEqual(before);
  });

  it("is offered only for a renamed repository", () => {
    const urlFor = (gitHubFacts?: object) => correctedUrl(entryLike("a/one", { gitHubFacts: gitHubFacts && { checked, ...gitHubFacts } }));

    expect(urlFor({ fullName: "b/two" })).toBe("https://github.com/b/two");
    expect(urlFor({ fullName: "A/One" })).toBeUndefined();
    expect(urlFor({ fullName: "b/two", notFound: "folder" })).toBeUndefined();
    expect(urlFor({ notFound: "repository" })).toBeUndefined();
    expect(urlFor()).toBeUndefined();
  });
});

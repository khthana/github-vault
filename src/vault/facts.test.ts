import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openGitHub, type GitHubRepository, type GitHubSource } from "./github";
import { gitHubRepository, vaultWith, writeFile } from "./testVault";
import { openVault, VaultError } from "./vault";

const FILE = "github-facts.json";

type Repository = Partial<GitHubRepository> | VaultError;

/** A GitHub with these repositories and, by "owner/repo/path@branch", these folders. An error stands for "could not find out". */
function fakeGitHub(repositories: Record<string, Repository>, folders: Record<string, string[] | VaultError> = {}) {
  const asked: string[] = [];
  const answer = <T>(found: T | VaultError | undefined): T | undefined => {
    if (found instanceof VaultError) throw found;
    return found;
  };
  const source: GitHubSource = {
    repository: async (name) => {
      asked.push(name);
      const found = answer(repositories[name]);
      return found && gitHubRepository(name, found);
    },
    readme: async () => undefined,
    fileNames: async (name, { path, branch }) => {
      asked.push(`${name}/${path}@${branch}`);
      return answer(folders[`${name}/${path}@${branch}`]);
    },
    file: async () => undefined,
  };
  return { source, asked };
}

const offline = () => new VaultError("github-unavailable", "Could not reach GitHub.");
const limited = () => new VaultError("github-rate-limited", "GitHub's request limit is used up.");

/** A Vault with an Entry for each URL, and a way to refresh it on a given day with a given GitHub. */
async function vaultOf(...urls: string[]) {
  const { dir, vault } = vaultWith();
  for (const url of urls) await vault.addEntry({ url: `https://github.com/${url}`, category: "Tool", summary: "A tool" });
  const refresh = (source: GitHubSource, today: string, dryRun = false) => openVault(dir, { github: source, today: () => today }).refreshFacts({ dryRun });
  const facts = async (repoSlug: string) => (await vault.getEntry(repoSlug))?.gitHubFacts;
  return { dir, vault, refresh, facts, file: () => readFileSync(join(dir, FILE), "utf8") };
}

/** `count` repositories, owner/r1 and so on. */
const names = (count: number) => Array.from({ length: count }, (_, i) => `owner/r${i + 1}`);

describe("refreshing GitHub Facts", () => {
  it("records what GitHub reports, for every Entry to show, with the date", async () => {
    const { refresh, facts, vault } = await vaultOf("facebook/react", "acme/plain");
    const { source } = fakeGitHub({
      "facebook/react": { stars: 240000, language: "JavaScript", license: "MIT", lastPush: "2026-12-20" },
      "acme/plain": { stars: 0, lastPush: "2020-01-02", archived: true },
    });

    expect(await refresh(source, "2026-12-27")).toMatchObject({ repositories: 2, failures: [], enoughChecked: true });

    const react = { checked: "2026-12-27", fullName: "facebook/react", stars: 240000, language: "JavaScript", license: "MIT", lastPush: "2026-12-20", archived: false };
    expect(await facts("facebook/react")).toEqual(react);
    expect(await facts("acme/plain")).toEqual({ checked: "2026-12-27", fullName: "acme/plain", stars: 0, lastPush: "2020-01-02", archived: true });
    expect((await vault.buildSnapshot()).listing.entries.find(({ repoSlug }) => repoSlug === "facebook/react")?.gitHubFacts).toEqual(react);
  });

  it("asks for a repository once, however many Entries it has, and for each folder", async () => {
    const { refresh, facts } = await vaultOf("acme/kit", "Acme/Kit/tree/main/skills/play", "acme/kit/tree/dev/skills/gone");
    const { source, asked } = fakeGitHub({ "acme/kit": { stars: 5 } }, { "acme/kit/skills/play@main": ["SKILL.md"] });

    await refresh(source, "2026-12-27");

    expect(asked.sort()).toEqual(["acme/kit", "acme/kit/skills/gone@dev", "acme/kit/skills/play@main"]);
    expect(await facts("acme/kit")).toMatchObject({ stars: 5 });
    expect(await facts("acme/kit")).not.toHaveProperty("notFound");
    expect(await facts("acme/kit/skills/play")).not.toHaveProperty("notFound");
    expect(await facts("acme/kit/skills/gone")).toMatchObject({ stars: 5, notFound: "folder" });
  });

  it("changes only the check dates when there is no news, whatever order GitHub and the Entries come in", async () => {
    const urls = ["b/two", "a/one/tree/main/y", "a/one/tree/main/x", "C/three"];
    const { dir, refresh, file } = await vaultOf(...urls);
    const repositories = (topics: string[]) => fakeGitHub({ "a/one": { topics }, "b/two": {}, "C/three": {} }).source;
    await refresh(repositories(["mcp", "cli"]), "2026-12-20");
    const before = file();

    const { changes } = await refresh(repositories(["cli", "mcp"]), "2026-12-27");

    expect(changes).toEqual([]);
    expect(file()).not.toBe(before);
    expect(file()).toBe(before.replaceAll("2026-12-20", "2026-12-27"));
    expect(Object.keys(JSON.parse(file()).repositories)).toEqual(["a/one", "b/two", "c/three"]);
    expect(existsSync(join(dir, FILE))).toBe(true);
  });

  it("records a repository GitHub does not find, and one that is found again", async () => {
    const { refresh, facts } = await vaultOf("acme/tool");
    await refresh(fakeGitHub({ "acme/tool": { stars: 5 } }).source, "2026-12-13");

    await refresh(fakeGitHub({}).source, "2026-12-20");
    expect(await facts("acme/tool")).toEqual({ checked: "2026-12-20", notFound: "repository" });

    await refresh(fakeGitHub({ "acme/tool": { stars: 6 } }).source, "2026-12-27");
    expect(await facts("acme/tool")).toMatchObject({ checked: "2026-12-27", stars: 6 });
  });

  it("keeps the previous facts, date included, of a repository it can't find out about", async () => {
    const { refresh, facts } = await vaultOf(...names(7), "acme/kit/tree/main/play");
    const all = Object.fromEntries(names(7).map((name) => [name, { stars: 1 }]));
    await refresh(fakeGitHub({ ...all, "acme/kit": { stars: 1 } }, { "acme/kit/play@main": [] }).source, "2026-12-20");

    const later = fakeGitHub({ ...all, "owner/r1": offline(), "owner/r2": { stars: 2 }, "acme/kit": { stars: 2 } }, { "acme/kit/play@main": offline() });
    const result = await refresh(later.source, "2026-12-27");

    expect(result.enoughChecked).toBe(true);
    expect(result.failures).toEqual([
      { repository: "acme/kit", problem: "Could not reach GitHub." },
      { repository: "owner/r1", problem: "Could not reach GitHub." },
    ]);
    expect(await facts("owner/r1")).toMatchObject({ checked: "2026-12-20", stars: 1 });
    expect(await facts("acme/kit/play")).toMatchObject({ checked: "2026-12-20", stars: 1 });
    expect(await facts("owner/r2")).toMatchObject({ checked: "2026-12-27", stars: 2 });
  });

  it("leaves a repository it could never find out about unchecked", async () => {
    const { refresh, facts } = await vaultOf(...names(4));

    await refresh(fakeGitHub({ "owner/r1": offline(), "owner/r2": {}, "owner/r3": {}, "owner/r4": {} }).source, "2026-12-27");

    expect(await facts("owner/r1")).toBeUndefined();
    expect(await facts("owner/r2")).toBeDefined();
  });

  it("writes nothing when more than a quarter of the repositories fail", async () => {
    const { refresh, file } = await vaultOf(...names(8));
    const all = Object.fromEntries(names(8).map((name) => [name, { stars: 1 }]));
    await refresh(fakeGitHub(all).source, "2026-12-13");
    const failing = (count: number) => fakeGitHub({ ...all, ...Object.fromEntries(names(count).map((name) => [name, offline()])) }).source;

    expect((await refresh(failing(2), "2026-12-20")).enoughChecked).toBe(true);
    const before = file();
    expect(before).toContain("2026-12-20");

    expect(await refresh(failing(3), "2026-12-27")).toMatchObject({ enoughChecked: false, changes: [] });
    expect(file()).toBe(before);
  });

  it("stops asking once GitHub says the request limit is used up", async () => {
    const { refresh } = await vaultOf(...names(12));
    const { source, asked } = fakeGitHub({ "owner/r1": {}, "owner/r10": {}, "owner/r11": limited() });

    const { enoughChecked, failures } = await refresh(source, "2026-12-27");

    expect(enoughChecked).toBe(false);
    expect(asked).toHaveLength(3); // the third answer was the refusal
    expect(failures[0]).toEqual({ repository: "owner/r11", problem: "GitHub's request limit is used up." });

    // Reached near the end, it is like any other failure.
    const nearTheEnd = fakeGitHub({ ...Object.fromEntries(names(12).map((name) => [name, {}])), "owner/r8": limited() });
    expect(await refresh(nearTheEnd.source, "2026-12-27")).toMatchObject({ enoughChecked: true, failures: [{ repository: "owner/r8" }, { repository: "owner/r9" }] });
    expect(nearTheEnd.asked).not.toContain("owner/r9");
  });

  it("says in a dry run what would change, and writes nothing", async () => {
    const { dir, refresh, file } = await vaultOf("a/same", "b/stars", "c/gone", "d/old");
    const { source } = fakeGitHub({ "a/same": {}, "b/stars": { stars: 10 }, "c/gone": {}, "d/old": {} });

    const first = await refresh(source, "2026-12-20", true);
    expect(first.changes).toHaveLength(4);
    expect(first.changes[1]).toMatch(/^b\/stars: new, .*stars 10/);
    expect(existsSync(join(dir, FILE))).toBe(false);

    await refresh(source, "2026-12-20");
    const before = file();
    const next = fakeGitHub({ "a/same": {}, "b/stars": { stars: 12, license: "MIT" }, "d/old": { name: "d/new" } });
    expect((await refresh(next.source, "2026-12-27", true)).changes).toEqual([
      "b/stars: stars 10 → 12, license none → MIT",
      "c/gone: not found on GitHub any more",
      "d/old: name d/old → d/new",
    ]);
    expect(file()).toBe(before);
  });

  it("forgets a repository that is no longer in the Vault", async () => {
    const { vault, refresh, file } = await vaultOf("a/one", "b/two");
    const { source } = fakeGitHub({ "a/one": {}, "b/two": {} });
    await refresh(source, "2026-12-20");
    await vault.deleteEntry("b/two");

    expect((await refresh(source, "2026-12-27")).changes).toEqual(["b/two: no longer in the Vault"]);
    expect(Object.keys(JSON.parse(file()).repositories)).toEqual(["a/one"]);
  });

  it("never touches the Entries", async () => {
    const { dir, refresh } = await vaultOf("facebook/react");
    const path = join(dir, "entries/facebook__react.md");
    const before = readFileSync(path, "utf8");

    await refresh(fakeGitHub({ "facebook/react": { stars: 5 } }).source, "2026-12-27");
    expect(readFileSync(path, "utf8")).toBe(before);
  });

  it("counts an answer it can't make sense of as a failure", async () => {
    const { refresh, facts, vault } = await vaultOf(...names(4));
    const answer = { stargazers_count: 7, topics: [], pushed_at: "2026-12-20T00:00:00Z", archived: false };
    const fetch = async (input: string | URL | Request) => {
      const name = String(input).replace("https://api.github.com/repos/", "");
      return new Response(JSON.stringify(name === "owner/r2" ? {} : { ...answer, full_name: name }));
    };

    const { failures } = await refresh(openGitHub({ fetch: fetch as typeof globalThis.fetch }), "2026-12-27");

    expect(failures).toEqual([{ repository: "owner/r2", problem: expect.stringContaining("GitHub") }]);
    expect(await vault.gitHubFactsWarning()).toBeUndefined();
    expect(await facts("owner/r1")).toMatchObject({ stars: 7 });
  });

  it("reads the facts from GitHub's own answer", async () => {
    const { refresh, facts, file } = await vaultOf("acme/tool", "acme/odd");
    const answers: Record<string, unknown> = {
      "acme/tool": { full_name: "acme/tool", stargazers_count: 7, language: "Go", license: { spdx_id: "MIT", name: "MIT License" }, topics: ["cli"], pushed_at: "2026-12-20T23:59:59Z", archived: false },
      "acme/odd": { full_name: "Acme-Labs/odd", stargazers_count: 0, language: null, license: { spdx_id: "NOASSERTION", name: "Other" }, topics: [], pushed_at: "2025-01-01T00:00:00Z", archived: true },
    };
    const fetch = async (input: string | URL | Request) => new Response(JSON.stringify(answers[String(input).replace("https://api.github.com/repos/", "")]));

    await refresh(openGitHub({ fetch: fetch as typeof globalThis.fetch }), "2026-12-27");

    expect(await facts("acme/tool")).toEqual({ checked: "2026-12-27", fullName: "acme/tool", stars: 7, language: "Go", license: "MIT", lastPush: "2026-12-20", archived: false });
    expect(await facts("acme/odd")).toEqual({ checked: "2026-12-27", fullName: "Acme-Labs/odd", stars: 0, license: "Other", lastPush: "2025-01-01", archived: true });
    expect(JSON.parse(file()).repositories["acme/tool"].topics).toEqual(["cli"]);
  });
});

describe("GitHub Facts", () => {
  it("still belong to an Entry after its renamed URL is corrected, also when the next refresh fails for it", async () => {
    const { vault, refresh, facts } = await vaultOf("old/name/tree/main/play", ...names(3));
    const rest = { "owner/r1": {}, "owner/r2": {}, "owner/r3": {} };
    await refresh(fakeGitHub({ ...rest, "old/name": { name: "New/Name", stars: 9 } }).source, "2026-12-20");
    expect(await facts("old/name/play")).toMatchObject({ fullName: "New/Name", stars: 9 });

    await vault.editEntry("old/name/play", { url: "https://github.com/new/name/tree/main/play" });
    expect(await facts("new/name/play")).toMatchObject({ checked: "2026-12-20", stars: 9 });

    await refresh(fakeGitHub({ ...rest, "new/name": offline() }).source, "2026-12-27");
    expect(await facts("new/name/play")).toMatchObject({ checked: "2026-12-20", stars: 9 });
  });

  it("still say that a folder is missing when the URLs of a renamed repository's Entries are corrected one by one", async () => {
    const { vault, refresh, facts } = await vaultOf("old/name", "old/name/tree/main/play");
    const { source } = fakeGitHub({ "old/name": { name: "new/name" }, "new/name": {} });
    await refresh(source, "2026-12-13");
    await vault.editEntry("old/name", { url: "https://github.com/new/name" });
    await refresh(source, "2026-12-20");

    await vault.editEntry("old/name/play", { url: "https://github.com/new/name/tree/main/play" });

    expect(await facts("new/name/play")).toMatchObject({ notFound: "folder" });
    expect(await facts("new/name")).not.toHaveProperty("notFound");
  });

  it("are absent from an Entry not checked yet", async () => {
    const { vault, refresh } = await vaultOf("facebook/react");
    await refresh(fakeGitHub({ "facebook/react": {} }).source, "2026-12-27");
    await vault.addEntry({ url: "https://github.com/acme/new", category: "Tool", summary: "New" });

    expect(await vault.getEntry("acme/new")).not.toHaveProperty("gitHubFacts");
    expect(await vault.gitHubFactsWarning()).toBeUndefined();
  });

  it("are no part of the Entry's file, also after an edit", async () => {
    const { dir, vault, refresh } = await vaultOf("facebook/react");
    await refresh(fakeGitHub({ "facebook/react": { stars: 5 } }).source, "2026-12-27");

    await vault.editEntry("facebook/react", { summary: "Edited" });

    expect(readFileSync(join(dir, "entries/facebook__react.md"), "utf8")).not.toMatch(/stars|facts/i);
  });

  it.each([
    ["conflict markers", "<<<<<<< HEAD\n{}\n"],
    ["another shape", '{ "repositories": { "facebook/react": { "stars": "many" } } }'],
    ["no repositories", "[]"],
  ])("count as none when the file is unreadable (%s), with a warning that stops nothing", async (_, content) => {
    const { dir, vault, facts, refresh } = await vaultOf("facebook/react");
    writeFile(dir, FILE, content);

    expect(await facts("facebook/react")).toBeUndefined();
    expect(await vault.validate()).toEqual([]);
    expect((await vault.buildSnapshot()).listing.entries).toHaveLength(1);
    expect(await vault.gitHubFactsWarning()).toMatchObject({ file: FILE, message: expect.stringMatching(/unreadable/) });

    await refresh(fakeGitHub({ "facebook/react": { stars: 5 } }).source, "2026-12-27");
    expect(await facts("facebook/react")).toMatchObject({ stars: 5 });
    expect(await vault.gitHubFactsWarning()).toBeUndefined();
  });
});

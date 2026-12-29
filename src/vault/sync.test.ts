import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { openVault } from "./vault";
import { cloneOf, git, makeBareRemote, makeWorkingDir, writeFile } from "./testVault";

const options = { today: () => "2026-11-26" };

/**
 * A Vault already published to a bare "GitHub" remote, holding Categories Tool and RAG and two
 * Entries (facebook/react, vercel/next.js), plus a second clone standing in for another machine.
 */
async function publishedVault() {
  const remote = makeBareRemote();
  const dir = makeWorkingDir();
  writeFile(dir, "categories.yml", '- "Tool"\n- "RAG"\n');
  writeFile(dir, "README.md", "# My Vault\n");
  const vault = openVault(dir, options);
  await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", summary: "UI" });
  await vault.addEntry({ url: "https://github.com/vercel/next.js", category: "Tool", summary: "Web" });
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", "Start the Vault");
  git(dir, "remote", "add", "origin", remote);
  git(dir, "push", "-q", "-u", "origin", "main");

  const otherDir = cloneOf(remote);
  return { dir, vault, remote, otherDir, other: openVault(otherDir, options) };
}

/** GitHub Facts for facebook/react. */
const factsFile = (stars: number) =>
  JSON.stringify({ repositories: { "facebook/react": { checked: "2026-11-26", fullName: "facebook/react", stars, topics: [], archived: false } } }, null, 2);

const remoteLog = (remote: string) => git(remote, "log", "--format=%s", "main").trim().split("\n");
const workingTreeStatus = (dir: string) => git(dir, "status", "--porcelain").trim();

describe("Unsynced Changes", () => {
  it("are empty right after publishing", async () => {
    const { vault } = await publishedVault();

    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("list added, edited and deleted Entries and Category changes, ignoring other files", async () => {
    const { dir, vault } = await publishedVault();
    await vault.addEntry({ url: "https://github.com/run-llama/llama_index", category: "Tool", summary: "RAG" });
    await vault.editEntry("facebook/react", { summary: "A UI library" });
    await vault.deleteEntry("vercel/next.js");
    await vault.addCategory("Agents");
    await vault.removeCategory("RAG");
    writeFile(dir, "README.md", "# My Vault, edited\n");
    writeFile(dir, "src/notes.ts", "export {};\n");

    expect(await vault.unsyncedChanges()).toEqual(
      expect.arrayContaining([
        { kind: "entry", action: "add", repoSlug: "run-llama/llama_index" },
        { kind: "entry", action: "edit", repoSlug: "facebook/react" },
        { kind: "entry", action: "delete", repoSlug: "vercel/next.js" },
        { kind: "category", action: "add", name: "Agents" },
        { kind: "category", action: "remove", name: "RAG" },
      ]),
    );
    expect(await vault.unsyncedChanges()).toHaveLength(5);
  });

  it("wait for a Sync that is running, so that reading them can't get in its way", async () => {
    const { vault } = await publishedVault();
    await vault.editEntry("facebook/react", { summary: "A UI library" });

    const syncing = vault.sync();
    const seen = await vault.unsyncedChanges();

    expect(seen).toEqual([]);
    expect(await syncing).toMatchObject({ status: "synced", published: 1 });
  });

  it("show a URL correction as the old Repo Slug deleted and the new one added", async () => {
    const { vault } = await publishedVault();

    await vault.editEntry("facebook/react", { url: "https://github.com/react-team/react" });

    expect(await vault.unsyncedChanges()).toEqual(
      expect.arrayContaining([
        { kind: "entry", action: "delete", repoSlug: "facebook/react" },
        { kind: "entry", action: "add", repoSlug: "react-team/react" },
      ]),
    );
  });

  it("list everything as added in a Vault that was never committed", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "categories.yml", '- "Tool"\n');
    const vault = openVault(dir, options);
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", summary: "UI" });

    expect(await vault.unsyncedChanges()).toEqual(
      expect.arrayContaining([
        { kind: "entry", action: "add", repoSlug: "facebook/react" },
        { kind: "category", action: "add", name: "Tool" },
      ]),
    );
  });
});

describe("Sync", () => {
  it("commits only Vault data with a generated message, then pushes", async () => {
    const { dir, vault, remote } = await publishedVault();
    await vault.addEntry({ url: "https://github.com/run-llama/llama_index", category: "Tool", summary: "RAG" });
    await vault.editEntry("facebook/react", { summary: "A UI library" });
    writeFile(dir, "README.md", "# Work in progress\n");

    const result = await vault.sync();

    expect(result).toEqual({ status: "synced", published: 2, pulled: 0 });
    expect(remoteLog(remote)[0]).toBe("Add run-llama/llama_index; Edit facebook/react");
    expect(git(remote, "show", "--name-only", "--format=", "main").trim().split("\n").sort()).toEqual([
      "entries/facebook__react.md",
      "entries/run-llama__llama_index.md",
    ]);
    expect(workingTreeStatus(dir)).toBe("M README.md");
    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("summarises a long list of changes in the commit subject and lists them all in the body", async () => {
    const { vault, remote } = await publishedVault();
    for (const name of ["a", "b", "c", "d", "e", "f"]) {
      await vault.addEntry({ url: `https://github.com/owner/${name}`, category: "Tool", summary: name });
    }

    await vault.sync();

    expect(remoteLog(remote)[0]).toBe("Add owner/a; Add owner/b; Add owner/c; and 3 more");
    const body = git(remote, "log", "-1", "--format=%b", "main");
    for (const name of ["a", "b", "c", "d", "e", "f"]) expect(body).toContain(`Add owner/${name}`);
  });

  it("merges cleanly with edits to other Entries made elsewhere", async () => {
    const { vault, other, remote } = await publishedVault();
    await other.editEntry("vercel/next.js", { summary: "Edited on another machine" });
    expect(await other.sync()).toMatchObject({ status: "synced", published: 1 });
    await vault.editEntry("facebook/react", { summary: "Edited here" });

    const result = await vault.sync();

    expect(result).toEqual({ status: "synced", published: 1, pulled: 1 });
    expect((await vault.getEntry("vercel/next.js"))?.summary).toBe("Edited on another machine");
    expect(remoteLog(remote).slice(0, 2)).toEqual(["Edit facebook/react", "Edit vercel/next.js"]);
  });

  it("never publishes GitHub Facts written on this machine, nor counts them as an Unsynced Change", async () => {
    const { dir, vault, remote } = await publishedVault();
    writeFile(dir, "github-facts.json", factsFile(1));
    expect(await vault.unsyncedChanges()).toEqual([]);
    await vault.editEntry("facebook/react", { summary: "Edited here" });

    expect(await vault.sync()).toEqual({ status: "synced", published: 1, pulled: 0 });

    expect(git(remote, "ls-tree", "-r", "--name-only", "main")).not.toContain("github-facts.json");
    expect(workingTreeStatus(dir)).toBe("?? github-facts.json");
  });

  it("brings in new GitHub Facts next to local edits, of the same Entry too", async () => {
    const { dir, vault, otherDir } = await publishedVault();
    for (const stars of [1, 2]) {
      // As the scheduled refresh does.
      writeFile(otherDir, "github-facts.json", factsFile(stars));
      git(otherDir, "add", "github-facts.json");
      git(otherDir, "commit", "-q", "-m", "Refresh GitHub Facts");
      git(otherDir, "push", "-q");
      await vault.editEntry("facebook/react", { summary: `Edit ${stars}` });

      expect(await vault.sync()).toEqual({ status: "synced", published: 1, pulled: 0 });

      expect(await vault.getEntry("facebook/react")).toMatchObject({ summary: `Edit ${stars}`, gitHubFacts: { stars } });
      expect(workingTreeStatus(dir)).toBe("");
      git(otherDir, "pull", "-q");
    }
  });

  it("still pulls when there is nothing to publish", async () => {
    const { dir, vault, other, remote } = await publishedVault();
    await other.addEntry({ url: "https://github.com/run-llama/llama_index", category: "Tool", summary: "RAG" });
    await other.sync();

    const result = await vault.sync();

    expect(result).toEqual({ status: "synced", published: 0, pulled: 1 });
    expect(await vault.getEntry("run-llama/llama_index")).toBeDefined();
    expect(git(dir, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "main"));
  });

  it("stops on the same Entry changed in two places, naming it and keeping the local edit", async () => {
    const { dir, vault, other, remote } = await publishedVault();
    await other.editEntry("facebook/react", { summary: "Their edit" });
    await other.editEntry("vercel/next.js", { summary: "Their other edit" });
    await other.sync();
    const remoteHead = git(remote, "rev-parse", "main");
    await vault.editEntry("facebook/react", { summary: "My edit" });

    const result = await vault.sync();

    expect(result).toMatchObject({ status: "conflict", files: ["entries/facebook__react.md"] });
    expect(workingTreeStatus(dir)).toBe("");
    expect((await vault.getEntry("facebook/react"))?.summary).toBe("My edit");
    expect(await vault.unsyncedChanges()).toEqual([{ kind: "entry", action: "edit", repoSlug: "facebook/react" }]);
    expect(git(remote, "rev-parse", "main")).toBe(remoteHead);
  });

  it("keeps unrelated work in progress through a pull", async () => {
    const { dir, vault, other } = await publishedVault();
    await other.editEntry("vercel/next.js", { summary: "Edited elsewhere" });
    await other.sync();
    writeFile(dir, "README.md", "# Work in progress\n");

    expect(await vault.sync()).toMatchObject({ status: "synced", pulled: 1 });
    expect(workingTreeStatus(dir)).toBe("M README.md");
  });

  it("reports a missing remote clearly and keeps the changes unsynced", async () => {
    const dir = makeWorkingDir();
    writeFile(dir, "categories.yml", '- "Tool"\n');
    const vault = openVault(dir, options);
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", summary: "UI" });

    const result = await vault.sync();

    expect(result).toMatchObject({ status: "no-remote" });
    expect(await vault.unsyncedChanges()).toContainEqual({ kind: "entry", action: "add", repoSlug: "facebook/react" });
  });

  it("reports a folder that is not a git repository yet as having no remote", async () => {
    const dir = mkdtempSync(join(tmpdir(), "vault-plain-"));
    writeFile(dir, "categories.yml", '- "Tool"\n');

    expect(await openVault(dir, options).sync()).toMatchObject({ status: "no-remote" });
  });

  it("reports a detached HEAD as a failure to act on, without committing", async () => {
    const { dir, vault } = await publishedVault();
    git(dir, "checkout", "-q", "--detach");
    await vault.editEntry("facebook/react", { summary: "Edited" });
    const head = git(dir, "rev-parse", "HEAD");

    expect(await vault.sync()).toMatchObject({ status: "failed", message: expect.stringMatching(/detached HEAD/) });
    expect(git(dir, "rev-parse", "HEAD")).toBe(head);
  });

  it("reports a remote that does not exist as missing", async () => {
    const { dir, vault } = await publishedVault();
    git(dir, "remote", "set-url", "origin", `${dir}-gone`);
    await vault.editEntry("facebook/react", { summary: "Edited" });

    expect(await vault.sync()).toMatchObject({ status: "no-remote" });
  });

  describe("limited to approved Entries", () => {
    it("publishes them when there is nothing else, whatever the case of the Repo Slug", async () => {
      const { dir, vault, remote } = await publishedVault();
      await vault.editEntry("facebook/react", { summary: "A UI library" });
      writeFile(dir, "README.md", "# Work in progress\n");

      expect(await vault.sync({ approved: ["Facebook/React"] })).toEqual({ status: "synced", published: 1, pulled: 0 });
      expect(remoteLog(remote)[0]).toBe("Edit facebook/react");
      expect(workingTreeStatus(dir)).toBe("M README.md");
    });

    it("publishes and commits nothing when another Entry or a Category changed, and names what did", async () => {
      const { dir, vault, remote } = await publishedVault();
      await vault.editEntry("facebook/react", { summary: "A UI library" });
      await vault.deleteEntry("vercel/next.js");
      await vault.addCategory("Agents");
      const before = git(dir, "rev-parse", "HEAD");

      const result = await vault.sync({ approved: ["facebook/react"] });

      expect(result).toMatchObject({ status: "not-approved", message: expect.stringMatching(/Delete vercel\/next\.js; Add Category "Agents"/) });
      expect(result).not.toMatchObject({ message: expect.stringContaining("facebook/react") });
      expect(git(dir, "rev-parse", "HEAD")).toBe(before);
      expect(git(remote, "rev-parse", "main")).toBe(before);
      expect(await vault.unsyncedChanges()).toHaveLength(3);
    });

    it("counts a change that is committed but not pushed yet", async () => {
      const { dir, vault } = await publishedVault();
      await vault.editEntry("vercel/next.js", { summary: "Other" });
      git(dir, "commit", "-q", "-a", "-m", "By hand");
      await vault.editEntry("facebook/react", { summary: "A UI library" });

      expect(await vault.sync({ approved: ["facebook/react"] })).toMatchObject({ status: "not-approved", message: expect.stringContaining("Edit vercel/next.js") });
      expect(await vault.sync({ approved: ["facebook/react", "vercel/next.js"] })).toMatchObject({ status: "synced", published: 2 });
    });

    it("stops at a local commit with files outside the Vault's data, even if a later one removed them", async () => {
      const { dir, vault, remote } = await publishedVault();
      const before = git(remote, "rev-parse", "main");
      writeFile(dir, "src/บันทึก.ts", "export {};\n");
      git(dir, "add", "src");
      git(dir, "commit", "-q", "-m", "Notes");
      git(dir, "rm", "-q", "-r", "src");
      git(dir, "commit", "-q", "-m", "No notes");
      await vault.editEntry("facebook/react", { summary: "A UI library" });

      const result = await vault.sync({ approved: ["facebook/react"] });

      expect(result).toMatchObject({ status: "not-approved", message: expect.stringContaining("Commit with src/บันทึก.ts") });
      expect(git(remote, "rev-parse", "main")).toBe(before);
    });
  });

  it("publishes the first Sync to an empty GitHub repository", async () => {
    const remote = makeBareRemote();
    const dir = makeWorkingDir();
    git(dir, "remote", "add", "origin", remote);
    writeFile(dir, "categories.yml", '- "Tool"\n');
    const vault = openVault(dir, options);
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", summary: "UI" });

    const result = await vault.sync();

    expect(result).toEqual({ status: "synced", published: 2, pulled: 0 });
    expect(git(remote, "ls-tree", "-r", "--name-only", "main").trim().split("\n").sort()).toEqual([
      "categories.yml",
      "entries/facebook__react.md",
    ]);
  });
});

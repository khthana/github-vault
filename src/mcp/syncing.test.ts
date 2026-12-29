import { describe, expect, it } from "vitest";
import { git, makeBareRemote, vaultWith } from "../vault/testVault";
import { connectTo } from "./testClient";

/** A client connected to a server on a Vault with a "GitHub" remote, where only the Categories are published. */
async function connected() {
  const remote = makeBareRemote();
  const { dir, vault } = vaultWith();
  git(dir, "remote", "add", "origin", remote);
  await vault.sync();
  const { call } = await connectTo(vault);
  const save = (name: string) => vault.addEntry({ url: `https://github.com/acme/${name}`, category: "Tool", summary: name });
  return { remote, vault, call, save };
}

describe("syncing approved Entries", () => {
  it("publishes the Entries given, by URL or Repo Slug", async () => {
    const { remote, vault, call, save } = await connected();
    await save("one");
    await save("two");

    const { isError, texts } = await call("sync", { entries: ["https://github.com/acme/one", "acme/two"] });

    expect(isError, texts[0]).toBe(false);
    expect(JSON.parse(texts[0]!)).toEqual({ status: "synced", published: 2, pulled: 0 });
    expect(git(remote, "ls-tree", "-r", "--name-only", "main")).toContain("entries/acme__one.md");
    expect(await vault.unsyncedChanges()).toEqual([]);
  });

  it("refuses when anything else would be published too, and says what", async () => {
    const { remote, vault, call, save } = await connected();
    await save("one");
    await save("unseen");

    const { isError, texts } = await call("sync", { entries: ["acme/one"] });

    expect(isError).toBe(true);
    expect(texts[0]).toMatch(/^not-approved: .*Add acme\/unseen/);
    expect(git(remote, "ls-tree", "-r", "--name-only", "main")).not.toContain("entries/");
    expect(await vault.unsyncedChanges()).toHaveLength(2);
  });

  it("needs to be told which Entries", async () => {
    const { vault, call, save } = await connected();
    await save("one");

    expect((await call("sync")).isError).toBe(true);
    expect((await call("sync", { entries: [] })).isError).toBe(true);
    expect((await call("sync", { entries: ["not a repository"] })).isError).toBe(true);
    expect(await vault.unsyncedChanges()).toHaveLength(1);
  });
});

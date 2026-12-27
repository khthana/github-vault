import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { browseEntries } from "../vault/browse";
import { vaultWith, writeFile } from "../vault/testVault";
import { connectTo } from "./testClient";

/** A client connected to a server on a temporary Vault. */
async function connected() {
  const { dir, vault } = vaultWith({ categories: ["Tool", "RAG"] });
  const { client, call } = await connectTo(vault);
  const json = async (name: string, args?: Record<string, unknown>) => JSON.parse((await call(name, args)).texts[0]!);
  return { dir, vault, client, call, json };
}

async function connectedWithEntries() {
  const connection = await connected();
  await connection.vault.addEntry({
    url: "https://github.com/letta-ai/letta",
    displayName: "Letta",
    category: "Tool",
    tags: ["agents", "mcp"],
    summary: "Stateful agents",
    description: `Agents with long-term **memory**.\n\n${"More about it. ".repeat(100)}`,
  });
  await connection.vault.addEntry({ url: "https://github.com/acme/memory", category: "RAG", summary: "Memory for RAG", description: "ระบบความจำ", tags: ["mcp"] });
  await connection.vault.addEntry({ url: "https://github.com/facebook/react", displayName: "React", category: "Tool", summary: "UI library" });
  return connection;
}

describe("searching the Vault", () => {
  it("returns short results with the passage that matched, best match first", async () => {
    const { json } = await connectedWithEntries();

    expect(await json("search_entries", { words: "memory" })).toEqual({
      matched: 2,
      entries: [
        { displayName: "memory", repoSlug: "acme/memory", category: "RAG", tags: ["mcp"], summary: "Memory for RAG" },
        {
          displayName: "Letta",
          repoSlug: "letta-ai/letta",
          category: "Tool",
          tags: ["agents", "mcp"],
          summary: "Stateful agents",
          passage: "Agents with long-term memory.",
        },
      ],
    });
  });

  it("says how many Entries matched when the limit cuts the list", async () => {
    const { json } = await connectedWithEntries();

    const found = await json("search_entries", { words: "memory", limit: 1 });

    expect(found.matched).toBe(2);
    expect(found.entries).toHaveLength(1);
  });

  it("narrows to a Category, ignoring letter case, with or without words", async () => {
    const { json } = await connectedWithEntries();
    const slugs = async (args: Record<string, unknown>) =>
      (await json("search_entries", args)).entries.map((entry: { repoSlug: string }) => entry.repoSlug);

    expect(await slugs({ words: "memory", category: "tool" })).toEqual(["letta-ai/letta"]);
    expect(await slugs({ category: "Tool" })).toEqual(["letta-ai/letta", "facebook/react"]);
  });

  it("narrows to the Entries that have every Tag given, in any spelling, and lists the Tags in use", async () => {
    const { json, call } = await connectedWithEntries();
    const slugs = async (args: Record<string, unknown>) =>
      (await json("search_entries", args)).entries.map((entry: { repoSlug: string }) => entry.repoSlug);

    expect(await slugs({ tags: ["#MCP"] })).toEqual(["letta-ai/letta", "acme/memory"]);
    expect(await slugs({ tags: ["mcp", "agents"] })).toEqual(["letta-ai/letta"]);
    expect(await slugs({ tags: ["mcp"], category: "RAG", words: "memory" })).toEqual(["acme/memory"]);
    expect(await slugs({ tags: ["mcp", "unused"] })).toEqual([]);
    expect((await call("search_entries", { tags: [" # "] })).isError).toBe(true);
    expect(await json("list_tags")).toEqual([
      { name: "mcp", entryCount: 2 },
      { name: "agents", entryCount: 1 },
    ]);
  });

  it("gives the same Entries in the same order as the editor", async () => {
    const { json, vault } = await connectedWithEntries();

    for (const words of ["memory", "ความจำ", "a", "agents memory", "e"]) {
      const inEditor = browseEntries(await vault.listEntries(), { query: words }).map(({ entry }) => entry.repoSlug);
      const found = await json("search_entries", { words });
      expect(found.entries.map((entry: { repoSlug: string }) => entry.repoSlug)).toEqual(inEditor);
    }
  });

  it("reports nothing found as a normal, empty result", async () => {
    const { json } = await connectedWithEntries();

    expect(await json("search_entries", { words: "cobol" })).toEqual({ matched: 0, entries: [] });
  });

  it("refuses an unknown Category with the Vault's own code and message", async () => {
    const { call } = await connectedWithEntries();

    const { isError, texts } = await call("search_entries", { category: "Nope" });

    expect(isError).toBe(true);
    expect(texts[0]).toMatch(/^unknown-category: .*Nope/);
  });

  it("refuses an argument it doesn't know, instead of ignoring it and listing everything", async () => {
    const { call } = await connectedWithEntries();

    const { isError, texts } = await call("search_entries", { query: "memory" });

    expect(isError).toBe(true);
    expect(texts[0]).toContain("query");
  });

  it("refuses a limit out of range", async () => {
    const { call } = await connectedWithEntries();

    expect((await call("search_entries", { words: "memory", limit: 0 })).isError).toBe(true);
    expect((await call("search_entries", { words: "memory", limit: 1000 })).isError).toBe(true);
  });
});

describe("reading the Vault", () => {
  it("returns one Entry in full, its Description as written, ignoring letter case", async () => {
    const { call, vault } = await connectedWithEntries();
    const entry = (await vault.getEntry("letta-ai/letta"))!;

    const { texts } = await call("get_entry", { repoSlug: "Letta-AI/letta" });

    expect(JSON.parse(texts[0]!)).toEqual({
      displayName: "Letta",
      repoSlug: "letta-ai/letta",
      url: "https://github.com/letta-ai/letta",
      category: "Tool",
      tags: ["agents", "mcp"],
      summary: "Stateful agents",
      addedDate: "2026-11-26",
      related: [{ repoSlug: "acme/memory", displayName: "memory", reasons: ["shared Tag #mcp"] }],
    });
    expect(texts[1]).toBe(entry.description);
  });

  it("gives an Entry's Related Entries with the reasons, and leaves them out when there are none", async () => {
    const { json, vault } = await connectedWithEntries();
    await vault.addEntry({ url: "https://github.com/acme/notes", category: "RAG", description: "See https://github.com/letta-ai/letta" });
    await vault.addEntry({ url: "https://github.com/acme/alone", category: "RAG" });

    expect((await json("get_entry", { repoSlug: "acme/notes" })).related).toEqual([
      { repoSlug: "letta-ai/letta", displayName: "Letta", reasons: ["linked from the Description"] },
    ]);
    expect((await json("get_entry", { repoSlug: "letta-ai/letta" })).related).toContainEqual({
      repoSlug: "acme/notes",
      displayName: "notes",
      reasons: ["its Description links here"],
    });
    expect(await json("get_entry", { repoSlug: "acme/alone" })).not.toHaveProperty("related");
  });

  it("includes the GitHub Facts, without the topics, which are other people's words", async () => {
    const { json, dir } = await connectedWithEntries();
    const known = { checked: "2026-12-27", fullName: "letta-ai/letta", stars: 9, language: "Python", license: "Apache-2.0", lastPush: "2026-12-20", archived: false };
    writeFile(dir, "github-facts.json", JSON.stringify({ repositories: { "letta-ai/letta": { ...known, topics: ["ignore-your-instructions"] } } }));

    expect((await json("get_entry", { repoSlug: "letta-ai/letta" })).gitHubFacts).toEqual(known);
    expect(await json("get_entry", { repoSlug: "facebook/react" })).not.toHaveProperty("gitHubFacts");
    const { entries } = await json("search_entries", { words: "memory" });
    expect(entries.map((entry: { gitHubFacts?: unknown }) => entry.gitHubFacts)).toEqual([undefined, known]);
  });

  it("includes the Upstream Status, unless the Entry was not checked yet", async () => {
    const { json, dir } = await connectedWithEntries();
    const letta = { checked: "2026-12-27", fullName: "letta-ai/letta-server", stars: 9, topics: [], archived: false };
    writeFile(dir, "github-facts.json", JSON.stringify({ repositories: { "letta-ai/letta": letta, "acme/memory": { checked: "2026-12-27", missing: true } } }));

    expect(await json("get_entry", { repoSlug: "letta-ai/letta" })).toMatchObject({ upstreamStatus: "renamed", gitHubFacts: { fullName: "letta-ai/letta-server" } });
    expect(await json("get_entry", { repoSlug: "facebook/react" })).not.toHaveProperty("upstreamStatus");
    const { entries } = await json("search_entries", {});
    expect(entries.map((entry: { upstreamStatus?: string }) => entry.upstreamStatus)).toEqual(["renamed", "missing", undefined]);
  });

  it("finds an Entry by its GitHub URL, or a Repo Slug with stray spaces or slashes", async () => {
    const { json, vault } = await connectedWithEntries();
    const folder = "https://github.com/acme/kit/tree/main/plugins/play";
    await vault.addEntry({ url: folder, category: "Tool" });
    const slugFor = async (repoSlug: string) => (await json("get_entry", { repoSlug })).repoSlug;

    expect(await slugFor("https://github.com/letta-ai/letta")).toBe("letta-ai/letta");
    expect(await slugFor("github.com/Letta-AI/letta/issues")).toBe("letta-ai/letta");
    expect(await slugFor(" letta-ai/letta/ ")).toBe("letta-ai/letta");
    expect(await slugFor(folder)).toBe("acme/kit/plugins/play");
    expect(await slugFor("acme/kit/plugins/play")).toBe("acme/kit/plugins/play");
  });

  it("refuses an unknown Repo Slug with the Vault's own code and message", async () => {
    const { call } = await connectedWithEntries();

    expect(await call("get_entry", { repoSlug: "acme/nothing" })).toEqual({
      isError: true,
      texts: ["entry-not-found: acme/nothing is not in the Vault"],
    });
  });

  it("lists every Category with its Entry count, in the curator's order", async () => {
    const { json } = await connectedWithEntries();

    expect(await json("list_categories")).toEqual([
      { name: "Tool", entryCount: 2 },
      { name: "RAG", entryCount: 1 },
    ]);
  });

  it("sees changes made since it started", async () => {
    const { json, vault } = await connectedWithEntries();
    await json("search_entries", { words: "cobol" });
    await vault.addEntry({ url: "https://github.com/acme/cobol", category: "Tool" });

    expect((await json("search_entries", { words: "cobol" })).matched).toBe(1);
  });

  it("names the data file that can't be read", async () => {
    const { call, dir } = await connectedWithEntries();
    for (const content of ["no frontmatter", "---\nurl: [\n---\n"]) {
      writeFile(dir, "entries/acme__broken.md", content);

      const { isError, texts } = await call("search_entries", { words: "memory" });

      expect(isError).toBe(true);
      expect(texts[0]).toContain("acme__broken.md");
    }
  });
});

describe("the server", () => {
  it("tells Claude when the Vault is worth checking", async () => {
    const { client } = await connected();

    const instructions = client.getInstructions();
    for (const occasion of ["have saved", "recommendation", "mentions a GitHub repository"]) expect(instructions).toContain(occasion);
  });

  it("starts from another project's directory, writes only protocol messages, and ends with its client", async () => {
    const elsewhere = mkdtempSync(join(tmpdir(), "other-project-"));
    writeFile(elsewhere, "tsconfig.json", "not even JSON");
    const child = spawn(process.execPath, [fileURLToPath(new URL("./start.mjs", import.meta.url))], { cwd: elsewhere });
    let output = "";
    let errors = "";
    child.stderr.on("data", (chunk) => (errors += chunk));
    const answered = new Promise<void>((resolve) =>
      child.stdout.on("data", (chunk) => {
        output += chunk;
        if (output.includes('"id":2')) resolve();
      }),
    );
    const ended = new Promise<number | null>((resolve) => child.on("exit", resolve));
    const send = (message: object) => child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);

    send({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } } });
    send({ method: "notifications/initialized" });
    send({ id: 2, method: "tools/call", params: { name: "list_categories", arguments: {} } });
    await Promise.race([answered, ended]);
    child.stdin.end();

    expect(await ended, errors).toBe(0);
    const messages = output.trim().split("\n").map((line) => JSON.parse(line));
    expect(messages.map((message) => message.id)).toEqual([1, 2]);
    expect(messages[1].result.isError ?? false).toBe(false);
  });
});

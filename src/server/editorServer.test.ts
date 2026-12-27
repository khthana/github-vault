import { once } from "node:events";
import { request, type IncomingHttpHeaders, type OutgoingHttpHeaders } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { git, makeBareRemote, vaultWith, writeFile } from "../vault/testVault";
import { createEditorServer, HOST } from "./editorServer";

const stops: (() => void)[] = [];
afterEach(() => {
  for (const stop of stops.splice(0)) stop();
});

/** The editor on a free port, with a stand-in UI, over a temporary Vault that Sync could publish to a remote. */
async function runningEditor() {
  const { dir, vault } = vaultWith();
  const remote = makeBareRemote();
  git(dir, "remote", "add", "origin", remote);

  const server = createEditorServer(vault, (_req, res) => res.end("the UI"));
  server.listen(0, HOST);
  await once(server, "listening");
  stops.push(() => server.close());
  const { port } = server.address() as AddressInfo;

  /** Sends exactly these headers, which `fetch` would not allow for Host and Origin. */
  async function send(method: string, path: string, headers: OutgoingHttpHeaders = {}, body?: string) {
    const req = request({ host: HOST, port, method, path, headers, agent: false });
    req.end(body);
    const [res] = await once(req, "response");
    let text = "";
    for await (const chunk of res) text += chunk;
    return { status: res.statusCode as number, headers: res.headers as IncomingHttpHeaders, text };
  }

  return { dir, vault, remote, port, ownHost: `${HOST}:${port}`, send };
}

const NEW_ENTRY = JSON.stringify({ url: "https://github.com/facebook/react", category: "Tool" });

describe("requests from the editor itself", () => {
  it.each(["127.0.0.1", "localhost"])("are answered at %s, on whatever port it runs", async (host) => {
    const { vault, port, send } = await runningEditor();
    const own = { host: `${host}:${port}`, origin: `http://${host}:${port}`, "sec-fetch-site": "same-origin" };

    expect((await send("POST", "/api/entries", { ...own, "content-type": "application/json" }, NEW_ENTRY)).status).toBe(200);
    expect((await vault.listEntries()).map((entry) => entry.repoSlug)).toEqual(["facebook/react"]);
  });
});

describe("Tag upkeep", () => {
  it("renames and removes a Tag in any script, and tells a repository's known GitHub topics", async () => {
    const { dir, vault, ownHost, send } = await runningEditor();
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool", tags: ["ทำงาน", "c#"] });
    const facts = { checked: "2026-12-27", fullName: "facebook/react", stars: 1, topics: ["ui"], archived: false };
    writeFile(dir, "github-facts.json", JSON.stringify({ repositories: { "facebook/react": facts } }));
    const own = { host: ownHost };

    expect((await send("PUT", `/api/tags/${encodeURIComponent("ทำงาน")}`, own, JSON.stringify({ name: "Work" }))).status).toBe(200);
    expect((await send("DELETE", `/api/tags/${encodeURIComponent("c#")}`, own)).status).toBe(200);
    expect((await vault.existingEntry("facebook/react")).tags).toEqual(["work"]);

    await vault.addEntry({ url: "https://github.com/acme/tool", category: "Tool", tags: ["job"] });
    const mergeWork = (merge?: boolean) => send("PUT", "/api/tags/work", own, JSON.stringify({ name: "job", merge }));
    expect(JSON.parse((await mergeWork()).text)).toMatchObject({ code: "tag-in-use" });
    expect(JSON.parse((await mergeWork(true)).text)).toEqual({ name: "job", entryCount: 2 });

    const topics = await send("GET", `/api/topics/${encodeURIComponent("facebook/react")}`, own);
    expect(JSON.parse(topics.text)).toEqual(["ui"]);
  });
});

describe("requests addressed to another host (DNS rebinding)", () => {
  it.each(["evil.example", "evil.example:5173", "127.0.0.1:1", "127.0.0.1"])("are refused for Host %s", async (host) => {
    const { vault, send } = await runningEditor();
    await vault.addEntry({ url: "https://github.com/vercel/next.js", category: "Tool" });

    const read = await send("GET", "/api/entries", { host });
    expect(read.status).toBe(403);
    expect(read.text).not.toContain("next.js");

    expect((await send("DELETE", "/api/entries/vercel%2Fnext.js", { host })).status).toBe(403);
    expect(await vault.listEntries()).toHaveLength(1);
  });
});

describe("requests sent by another site's page", () => {
  it.each(["https://evil.example", "http://localhost:3000", "https://127.0.0.1", "null"])(
    "cannot add an Entry from Origin %s, even as a simple post without a preflight",
    async (origin) => {
      const { vault, ownHost, send } = await runningEditor();

      const refused = await send(
        "POST",
        "/api/entries",
        { host: ownHost, origin, "content-type": "text/plain" },
        NEW_ENTRY,
      );

      expect(refused.status).toBe(403);
      expect(await vault.listEntries()).toEqual([]);
    },
  );

  it("cannot start a Sync", async () => {
    const { vault, remote, ownHost, send } = await runningEditor();
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool" });
    const unsynced = await vault.unsyncedChanges();

    const refused = await send("POST", "/api/sync", { host: ownHost, origin: "https://evil.example" });

    expect(refused.status).toBe(403);
    expect(await vault.unsyncedChanges()).toEqual(unsynced);
    expect(git(remote, "for-each-ref")).toBe("");
  });
});

describe("requests without an Origin", () => {
  it("are answered when no browser sent them (a local command-line tool)", async () => {
    const { ownHost, send } = await runningEditor();
    expect((await send("GET", "/api/entries", { host: ownHost })).status).toBe(200);
  });

  it("are answered when the curator opens the address directly", async () => {
    const { ownHost, send } = await runningEditor();
    const typed = { host: ownHost, "sec-fetch-site": "none" };
    expect((await send("GET", "/api/entries", typed)).status).toBe(200);
  });

  it.each(["cross-site", "same-site"])("are refused when the browser says they are %s (e.g. an image or script tag)", async (site) => {
    const { ownHost, send } = await runningEditor();
    const embedded = { host: ownHost, "sec-fetch-site": site };
    expect((await send("GET", "/api/unsynced", embedded)).status).toBe(403);
  });
});

describe("the editor's page", () => {
  it("opens from its own address and from a link on another site", async () => {
    const { ownHost, send } = await runningEditor();
    expect((await send("GET", "/", { host: ownHost })).text).toBe("the UI");

    const followedLink = { host: ownHost, "sec-fetch-site": "cross-site", "sec-fetch-mode": "navigate" };
    expect((await send("GET", "/", followedLink)).text).toBe("the UI");
  });

  it("and its files (which can include the data files) can't be read by another site's page", async () => {
    const { ownHost, send } = await runningEditor();
    for (const headers of [{ host: ownHost, origin: "http://localhost:3000" }, { host: "evil.example" }]) {
      const refused = await send("GET", "/App.tsx", headers);
      expect(refused.status).toBe(403);
      expect(refused.text).not.toContain("the UI");
    }
  });

  it("can't be framed by another site, which could trick the curator into clicking Sync", async () => {
    const { ownHost, send } = await runningEditor();
    const page = await send("GET", "/", { host: ownHost });
    expect(page.headers["content-security-policy"]).toBe("frame-ancestors 'none'");
  });
});

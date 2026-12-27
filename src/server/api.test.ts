import { once } from "node:events";
import { createServer, request, type OutgoingHttpHeaders } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { git, makeBareRemote, vaultWith } from "../vault/testVault";
import { createApi } from "./api";

const stops: (() => void)[] = [];
afterEach(() => {
  for (const stop of stops.splice(0)) stop();
});

/** The editor's API on a free port, over a temporary Vault that Sync could publish to a remote. */
async function runningEditor() {
  const { dir, vault } = vaultWith();
  const remote = makeBareRemote();
  git(dir, "remote", "add", "origin", remote);

  const handleApi = createApi(vault);
  const server = createServer(async (req, res) => {
    if (!(await handleApi(req, res))) res.writeHead(404).end("not the API");
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  stops.push(() => server.close());
  const { port } = server.address() as AddressInfo;

  /** Sends exactly these headers, which `fetch` would not allow for Host and Origin. */
  async function send(method: string, path: string, headers: OutgoingHttpHeaders = {}, body?: string) {
    const req = request({ host: "127.0.0.1", port, method, path, headers, agent: false });
    req.end(body);
    const [res] = await once(req, "response");
    let text = "";
    for await (const chunk of res) text += chunk;
    return { status: res.statusCode as number, text };
  }

  return { vault, remote, port, send };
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
      const { vault, port, send } = await runningEditor();

      const refused = await send(
        "POST",
        "/api/entries",
        { host: `127.0.0.1:${port}`, origin, "content-type": "text/plain" },
        NEW_ENTRY,
      );

      expect(refused.status).toBe(403);
      expect(await vault.listEntries()).toEqual([]);
    },
  );

  it("cannot start a Sync", async () => {
    const { vault, remote, port, send } = await runningEditor();
    await vault.addEntry({ url: "https://github.com/facebook/react", category: "Tool" });
    const unsynced = await vault.unsyncedChanges();

    const refused = await send("POST", "/api/sync", { host: `127.0.0.1:${port}`, origin: "https://evil.example" });

    expect(refused.status).toBe(403);
    expect(await vault.unsyncedChanges()).toEqual(unsynced);
    expect(git(remote, "for-each-ref")).toBe("");
  });
});

describe("requests without an Origin", () => {
  it("are answered when no browser sent them (a local command-line tool)", async () => {
    const { port, send } = await runningEditor();
    expect((await send("GET", "/api/entries", { host: `127.0.0.1:${port}` })).status).toBe(200);
  });

  it("are answered when the curator opens the address directly", async () => {
    const { port, send } = await runningEditor();
    const typed = { host: `127.0.0.1:${port}`, "sec-fetch-site": "none" };
    expect((await send("GET", "/api/entries", typed)).status).toBe(200);
  });

  it.each(["cross-site", "same-site"])("are refused when the browser says they are %s (e.g. an image or script tag)", async (site) => {
    const { port, send } = await runningEditor();
    const embedded = { host: `127.0.0.1:${port}`, "sec-fetch-site": site };
    expect((await send("GET", "/api/unsynced", embedded)).status).toBe(403);
  });
});

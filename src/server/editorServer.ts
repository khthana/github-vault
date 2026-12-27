/** The local editor's server: its UI, and a JSON API that is a thin HTTP layer over the Vault module. */
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { VaultError, type EntryChanges, type NewEntry, type Vault } from "../vault/vault";

/** The only address the editor may listen on, so other machines can't reach it. */
export const HOST = "127.0.0.1";

type Handler = (body: unknown) => Promise<unknown>;
type ItemHandler = (id: string, body: unknown) => Promise<unknown>;

/** `serveUi` answers everything that is not an API request. */
export function createEditorServer(vault: Vault, serveUi: (req: IncomingMessage, res: ServerResponse) => void): Server {
  /** JSON routes map one-to-one onto Vault module operations. */
  const routes: Record<string, Handler> = {
    "GET /api/entries": () => vault.listEntries(),
    "GET /api/categories": () => vault.listCategories(),
    "POST /api/entries": (body) => vault.addEntry(body as NewEntry),
    "POST /api/categories": (body) => vault.addCategory(nameIn(body)),
    "GET /api/unsynced": () => vault.unsyncedChanges(),
    // Every Sync outcome, conflict and failures included, is a normal result for the UI to show.
    "POST /api/sync": () => vault.sync(),
  };

  /**
   * Routes on one item, at `/api/<collection>/<id>`. The id (a Repo Slug, Category name or Tag) may
   * contain "/", so it arrives URL-encoded as a single path segment.
   */
  const itemRoutes: Record<string, ItemHandler> = {
    "PUT entries": (repoSlug, body) => vault.editEntry(repoSlug, body as EntryChanges),
    "DELETE entries": (repoSlug) => vault.deleteEntry(repoSlug).then(() => ({})),
    "PUT categories": (name, body) => vault.renameCategory(name, nameIn(body)),
    "DELETE categories": (name) => vault.removeCategory(name).then(() => ({})),
    "PUT tags": (tag, body) => vault.renameTag(tag, nameIn(body), { merge: (body as { merge?: unknown } | null)?.merge === true }),
    "DELETE tags": (tag) => vault.removeTag(tag).then(() => ({})),
    "GET topics": (repoSlug) => vault.knownTopics(repoSlug),
  };

  function routeFor(method: string, path: string): Handler | undefined {
    const fixed = routes[`${method} ${path}`];
    if (fixed) return fixed;
    const [, collection, encodedId] = /^\/api\/(entries|categories|tags|topics)\/([^/]+)$/.exec(path) ?? [];
    const onItem = itemRoutes[`${method} ${collection}`];
    if (encodedId === undefined || !onItem) return undefined;
    let id: string;
    try {
      id = decodeURIComponent(encodedId);
    } catch {
      return undefined;
    }
    return (body) => onItem(id, body);
  }

  return createServer(async (req, res) => {
    const path = (req.url ?? "").split("?")[0]!;
    // Another site could frame the editor and trick the curator into clicking Sync.
    res.setHeader("content-security-policy", "frame-ancestors 'none'");
    // Checked before anything reads the Vault. The UI's files are covered too: Vite's development
    // server serves any file in the repository, data files included.
    if (isFromAnotherSite(req) || (path.startsWith("/api/") && isCausedByAnotherSite(req))) {
      return sendJson(res, 403, { error: "Refused: this request came from another site, not the GitHub Vault editor" });
    }
    const handle = routeFor(req.method ?? "", path);
    if (!handle) return serveUi(req, res);
    try {
      const body = req.method === "POST" || req.method === "PUT" ? await readJson(req) : undefined;
      sendJson(res, 200, await handle(body));
    } catch (e) {
      if (e instanceof VaultError) sendJson(res, 400, { error: e.message, code: e.code, ...e.details });
      else sendJson(res, 500, { error: (e as Error).message });
    }
  });
}

/**
 * Whether a page of another site sent this request. Listening on localhost only keeps other machines
 * out, not web pages: any page open in a browser on this machine can send requests here.
 * - Host: anything but the editor's address means another site's name was pointed at this machine
 *   (DNS rebinding).
 * - Origin: names the page that sent the request.
 *
 * A request without an Origin passes. If no browser sent it, refusing it would protect nothing: a
 * program already running on this machine could edit the data files anyway.
 */
function isFromAnotherSite(req: IncomingMessage): boolean {
  const { host, origin } = req.headers;
  const addresses = [HOST, "localhost"].map((name) => new URL(`http://${name}:${req.socket.localPort}`));
  return !addresses.some((own) => host === own.host && (origin === undefined || origin === own.origin));
}

/**
 * Whether the browser says another site caused this request, which covers what it sends without an
 * Origin: a link, or an image or script tag. Following a link to the editor's page is fine; no other
 * site has a reason to link to the API.
 */
function isCausedByAnotherSite(req: IncomingMessage): boolean {
  const site = req.headers["sec-fetch-site"];
  return site !== undefined && site !== "same-origin" && site !== "none";
}

/** The `name` field of a Category or Tag request body. */
function nameIn(body: unknown): string {
  const name = (body as { name?: unknown } | null)?.name;
  return typeof name === "string" ? name : "";
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

/** The local editor's JSON API: a thin HTTP layer over the Vault module. */
import type { IncomingMessage, ServerResponse } from "node:http";
import { VaultError, type EntryChanges, type NewEntry, type openVault } from "../vault/vault";

type Handler = (body: unknown) => Promise<unknown>;
type ItemHandler = (id: string, body: unknown) => Promise<unknown>;

/** Answers API requests; resolves to false, leaving the response alone, for anything that is not one. */
export type ApiHandler = (req: IncomingMessage, res: ServerResponse) => Promise<boolean>;

export function createApi(vault: ReturnType<typeof openVault>): ApiHandler {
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
   * Routes on one item, at `/api/<collection>/<id>`. The id (a Repo Slug or Category name) may
   * contain "/", so it arrives URL-encoded as a single path segment.
   */
  const itemRoutes: Record<string, ItemHandler> = {
    "PUT entries": (repoSlug, body) => vault.editEntry(repoSlug, body as EntryChanges),
    "DELETE entries": (repoSlug) => vault.deleteEntry(repoSlug).then(() => ({})),
    "PUT categories": (name, body) => vault.renameCategory(name, nameIn(body)),
    "DELETE categories": (name) => vault.removeCategory(name).then(() => ({})),
  };

  function routeFor(method: string, path: string): Handler | undefined {
    const fixed = routes[`${method} ${path}`];
    if (fixed) return fixed;
    const [, collection, encodedId] = /^\/api\/(entries|categories)\/([^/]+)$/.exec(path) ?? [];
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

  return async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
    const path = (req.url ?? "").split("?")[0]!;
    // Checked for every API path, known or not, before anything reads the Vault.
    if (path.startsWith("/api/") && !isFromEditor(req)) {
      sendJson(res, 403, { error: "Refused: this request did not come from the GitHub Vault editor" });
      return true;
    }
    const handle = routeFor(req.method ?? "", path);
    if (!handle) return false;
    try {
      const body = req.method === "POST" || req.method === "PUT" ? await readJson(req) : undefined;
      sendJson(res, 200, await handle(body));
    } catch (e) {
      if (e instanceof VaultError) sendJson(res, 400, { error: e.message, code: e.code, ...e.details });
      else sendJson(res, 500, { error: (e as Error).message });
    }
    return true;
  };
}

/**
 * Whether a request comes from the editor's own page. Listening on localhost only keeps other
 * machines out, not web pages: any page open in a browser on this machine can send requests here.
 * - Host: anything but the editor's address means another site's name was pointed at this machine
 *   (DNS rebinding).
 * - Origin: names the page that sent the request.
 * - Sec-Fetch-Site: covers what browsers send without an Origin, e.g. for an image or script tag.
 *
 * With neither of the last two, no browser page sent it. That is allowed: a program already running
 * on this machine could edit the data files anyway.
 */
function isFromEditor(req: IncomingMessage): boolean {
  const { host, origin, "sec-fetch-site": site } = req.headers;
  const addresses = ["127.0.0.1", "localhost"].map((name) => new URL(`http://${name}:${req.socket.localPort}`));
  return (
    addresses.some((own) => host === own.host && (origin === undefined || origin === own.origin)) &&
    (site === undefined || site === "same-origin" || site === "none")
  );
}

/** The `name` field of a Category request body. */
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

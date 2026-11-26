import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createServer as createViteServer } from "vite";
import { lookupGitHubAbout } from "../vault/githubAbout";
import { openVault, VaultError, type EntryChanges, type NewEntry } from "../vault/vault";

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT ?? 5173);

const vault = openVault(process.cwd(), { lookupAbout: lookupGitHubAbout });

type Handler = (body: unknown) => Promise<unknown>;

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

type ItemHandler = (id: string, body: unknown) => Promise<unknown>;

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

/** The `name` field of a Category request body. */
function nameIn(body: unknown): string {
  const name = (body as { name?: unknown } | null)?.name;
  return typeof name === "string" ? name : "";
}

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

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const handle = routeFor(req.method ?? "", (req.url ?? "").split("?")[0]!);
  if (!handle) return false;
  try {
    const body = req.method === "POST" || req.method === "PUT" ? await readJson(req) : undefined;
    sendJson(res, 200, await handle(body));
  } catch (e) {
    if (e instanceof VaultError) sendJson(res, 400, { error: e.message, code: e.code, ...e.details });
    else sendJson(res, 500, { error: (e as Error).message });
  }
  return true;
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

const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });

createServer(async (req, res) => {
  if (await handleApi(req, res)) return;
  vite.middlewares(req, res);
}).listen(PORT, HOST, () => {
  console.log(`GitHub Vault editor: http://${HOST}:${PORT}`);
});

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
};

/** Routes on one Entry, at `/api/entries/<Repo Slug>`; the slug contains "/", so it arrives URL-encoded. */
const entryRoutes: Record<string, (repoSlug: string, body: unknown) => Promise<unknown>> = {
  PUT: (repoSlug, body) => vault.editEntry(repoSlug, body as EntryChanges),
  DELETE: (repoSlug) => vault.deleteEntry(repoSlug).then(() => ({})),
};

function routeFor(method: string, path: string): Handler | undefined {
  const fixed = routes[`${method} ${path}`];
  if (fixed) return fixed;
  const encodedSlug = /^\/api\/entries\/([^/]+)$/.exec(path)?.[1];
  const onEntry = entryRoutes[method];
  if (encodedSlug === undefined || !onEntry) return undefined;
  let repoSlug: string;
  try {
    repoSlug = decodeURIComponent(encodedSlug);
  } catch {
    return undefined;
  }
  return (body) => onEntry(repoSlug, body);
}

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const handle = routeFor(req.method ?? "", (req.url ?? "").split("?")[0]!);
  if (!handle) return false;
  try {
    const body = req.method === "POST" || req.method === "PUT" ? await readJson(req) : undefined;
    sendJson(res, 200, await handle(body));
  } catch (e) {
    if (e instanceof VaultError) sendJson(res, 400, { error: e.message, code: e.code });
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

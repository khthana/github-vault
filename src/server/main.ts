import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createServer as createViteServer } from "vite";
import { lookupGitHubAbout } from "../vault/githubAbout";
import { openVault, VaultError, type NewEntry } from "../vault/vault";

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT ?? 5173);

const vault = openVault(process.cwd(), { lookupAbout: lookupGitHubAbout });

/** JSON routes map one-to-one onto Vault module operations. */
const routes: Record<string, (body: unknown) => Promise<unknown>> = {
  "GET /api/entries": () => vault.listEntries(),
  "GET /api/categories": () => vault.listCategories(),
  "POST /api/entries": (body) => vault.addEntry(body as NewEntry),
};

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const path = (req.url ?? "").split("?")[0];
  const handler = routes[`${req.method} ${path}`];
  if (!handler) return false;
  try {
    sendJson(res, 200, await handler(req.method === "GET" ? undefined : await readJson(req)));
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

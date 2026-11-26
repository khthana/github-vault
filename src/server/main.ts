import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createServer as createViteServer } from "vite";
import { openVault } from "../vault/vault";

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT ?? 5173);

const vault = openVault(process.cwd());

/** JSON routes map one-to-one onto Vault module operations. */
const routes: Record<string, () => Promise<unknown>> = {
  "GET /api/entries": () => vault.listEntries(),
  "GET /api/categories": () => vault.listCategories(),
};

async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<boolean> {
  const path = (req.url ?? "").split("?")[0];
  const handler = routes[`${req.method} ${path}`];
  if (!handler) return false;
  try {
    sendJson(res, 200, await handler());
  } catch (e) {
    sendJson(res, 500, { error: (e as Error).message });
  }
  return true;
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

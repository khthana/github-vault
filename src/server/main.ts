import { createServer } from "node:http";
import { createServer as createViteServer } from "vite";
import { lookupGitHubAbout } from "../vault/githubAbout";
import { openVault } from "../vault/vault";
import { createApi } from "./api";

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT ?? 5173);

const handleApi = createApi(openVault(process.cwd(), { lookupAbout: lookupGitHubAbout }));

const vite = await createViteServer({ server: { middlewareMode: true }, appType: "spa" });

createServer(async (req, res) => {
  if (await handleApi(req, res)) return;
  vite.middlewares(req, res);
}).listen(PORT, HOST, () => {
  console.log(`GitHub Vault editor: http://${HOST}:${PORT}`);
});

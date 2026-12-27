import { createServer as createViteServer } from "vite";
import { lookupGitHubAbout } from "../vault/githubAbout";
import { openVault } from "../vault/vault";
import { createEditorServer, HOST } from "./editorServer";

const PORT = Number(process.env.PORT ?? 5173);

const vault = openVault(process.cwd(), { lookupAbout: lookupGitHubAbout });
const vite = await createViteServer({
  // Live reload has its own port, which Vite would otherwise open to the whole network.
  server: { middlewareMode: true, hmr: { host: HOST } },
  appType: "spa",
});

createEditorServer(vault, vite.middlewares).listen(PORT, HOST, () => {
  console.log(`GitHub Vault editor: http://${HOST}:${PORT}`);
});

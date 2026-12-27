import { fileURLToPath } from "node:url";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { openGitHub } from "../vault/github";
import { openVault } from "../vault/vault";
import { createVaultServer } from "./vaultServer";

// Claude Code starts this from whatever project is open, so the Vault is found from here instead.
const vault = openVault(fileURLToPath(new URL("../..", import.meta.url)), {
  github: openGitHub({ token: process.env.GITHUB_TOKEN }),
});

// Standard output carries the protocol: anything else written there breaks the connection.
serveStdio(() => createVaultServer(vault), { onerror: (e) => console.error(e) });

import { Client, InMemoryTransport } from "@modelcontextprotocol/client";
import type { Vault } from "../vault/vault";
import { createVaultServer } from "./vaultServer";

/** A client connected to a server on the given Vault, as Claude Code would be. */
export async function connectTo(vault: Vault) {
  const client = new Client({ name: "test", version: "1.0.0" });
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await createVaultServer(vault).connect(serverSide);
  await client.connect(clientSide);
  /** Calls a tool; `texts` are the text parts of its result. */
  async function call(name: string, args: Record<string, unknown> = {}) {
    const result = await client.callTool({ name, arguments: args });
    const texts = result.content.map((part) => (part.type === "text" ? part.text : ""));
    return { isError: result.isError ?? false, texts };
  }
  return { client, call };
}

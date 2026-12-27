/** The MCP server: lets Claude Code search and read the Vault. A thin caller of the Vault module. */
import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import { z } from "zod";
import { browseEntries } from "../vault/browse";
import { VaultError, type Vault } from "../vault/vault";

const INSTRUCTIONS = `GitHub Vault is the user's own catalogue of GitHub repositories worth remembering, each with their notes. One repository, or one folder inside it, is an Entry.

Check it with search_entries when the user:
- asks what they have saved, noted or already found about a topic
- wants a recommendation for a tool, library, framework, plugin, skill or learning resource, or is comparing some
- mentions a GitHub repository they may have notes on

Search first, then use get_entry for the few Entries that matter. Say which suggestions come from the Vault and which don't. If nothing fits, say so and go on without it.`;

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

const READ_ONLY = { readOnlyHint: true, openWorldHint: false };

export function createVaultServer(vault: Vault): McpServer {
  const server = new McpServer({ name: "github-vault", version: "1.0.0" }, { instructions: INSTRUCTIONS });

  server.registerTool(
    "search_entries",
    {
      title: "Search the Vault",
      description:
        "Finds Entries by words in the Display Name, Repo Slug, Summary or Description, best match first. " +
        "Every word must appear somewhere in the Entry, so use one or two; if little is found, try other words. " +
        "The notes mix Thai and English: try both. Matches parts of words, ignoring letter case. " +
        "`matched` is the total found, which can be more than the Entries returned. " +
        "`passage` is the part of the Description that matched; get_entry returns the whole Description.",
      inputSchema: z.object({
        words: z.string().default("").describe("Words to look for, separated by spaces. Leave out to list Entries by name."),
        category: z.string().optional().describe("Only this Category; see list_categories."),
        limit: z.number().int().min(1).max(MAX_LIMIT).default(DEFAULT_LIMIT).describe("The most Entries to return."),
      }),
      annotations: READ_ONLY,
    },
    ({ words, category, limit }) =>
      answer(async () => {
        const wanted = category === undefined ? {} : { category: await vault.knownCategory(category) };
        const found = browseEntries(await vault.listEntries(), { query: words, ...wanted });
        const entries = found.slice(0, limit).map(({ entry, passage }) => ({
          displayName: entry.displayName,
          repoSlug: entry.repoSlug,
          category: entry.category,
          summary: entry.summary,
          ...(passage ? { passage: passage.map(({ text }) => text).join("") } : {}),
        }));
        return [JSON.stringify({ matched: found.length, entries })];
      }),
  );

  server.registerTool(
    "get_entry",
    {
      title: "Read an Entry",
      description: "Returns one Entry in full: its fields, then its Description (the user's notes, in Markdown).",
      inputSchema: z.object({
        repoSlug: z.string().describe("The Entry's Repo Slug as search_entries gives it: `owner/repo`, or `owner/repo/folder`."),
      }),
      annotations: READ_ONLY,
    },
    ({ repoSlug }) =>
      answer(async () => {
        const { description, ...fields } = await vault.existingEntry(repoSlug);
        return [JSON.stringify(fields), description];
      }),
  );

  server.registerTool(
    "list_categories",
    {
      title: "List the Categories",
      description: "Returns every Category in the Vault with its number of Entries.",
      annotations: READ_ONLY,
    },
    () => answer(async () => [JSON.stringify(await vault.listCategories())]),
  );

  return server;
}

/** The texts as a tool result. A broken rule of the Vault becomes a tool error Claude can act on. */
async function answer(texts: () => Promise<string[]>): Promise<CallToolResult> {
  try {
    return { content: (await texts()).map((text) => ({ type: "text", text })) };
  } catch (e) {
    if (!(e instanceof VaultError)) throw e;
    return { isError: true, content: [{ type: "text", text: `${e.code}: ${e.message}` }] };
  }
}

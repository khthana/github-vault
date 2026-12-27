import { describe, expect, it } from "vitest";
import { vaultWith } from "../vault/testVault";
import { connectTo } from "./testClient";

const urlOf = (repoSlug: string) => `https://github.com/${repoSlug}`;

/** Entries with different Gaps. GitHub is asked nothing unless a test looks something up. */
async function connected() {
  const asked: string[] = [];
  const setup = vaultWith({ about: async (repository) => void asked.push(repository) });
  const add = (repoSlug: string, category: string, fields: object = {}) =>
    setup.vault.addEntry({ url: urlOf(repoSlug), category, summary: "Mine", description: "My **notes**\n", tags: ["mine"], ...fields });
  await add("a/zed", "Tool", { tags: [] });
  await add("a/full", "Tool");
  await add("a/no-text", "RAG", { description: " \n" });
  await add("a/alpha", "Tool", { tags: [], description: `Opening **line**.\n\n${"ก".repeat(2000)}` });
  await add("a/bare", "RAG", { summary: "", description: "", tags: [] });
  asked.length = 0;

  const { client, call } = await connectTo(setup.vault);
  const gaps = async (args: Record<string, unknown> = {}) => JSON.parse((await call("list_gaps", args)).texts[0]!);
  const slugs = async (args?: Record<string, unknown>) => (await gaps(args)).entries.map((entry: { repoSlug: string }) => entry.repoSlug);
  return { ...setup, client, call, gaps, slugs, asked };
}

describe("listing Gaps", () => {
  it("counts them by kind, and says what each Entry lacks, one Category after the other", async () => {
    const { gaps, asked } = await connected();

    const { remaining, entries } = await gaps();

    expect(remaining).toEqual({ entries: 4, summary: 1, description: 2, tags: 3 });
    expect(entries.map(({ repoSlug, missing }: { repoSlug: string; missing: string[] }) => [repoSlug, ...missing])).toEqual([
      ["a/alpha", "tags"],
      ["a/zed", "tags"],
      ["a/bare", "summary", "description", "tags"],
      ["a/no-text", "description"],
    ]);
    expect(asked).toEqual([]);
  });

  it("gives what Tags can be proposed from: the Summary and the start of the Description, as plain text", async () => {
    const { gaps } = await connected();

    const [alpha, zed, bare] = (await gaps()).entries;

    expect(alpha).toMatchObject({ displayName: "alpha", url: urlOf("a/alpha"), category: "Tool", summary: "Mine" });
    expect(alpha.descriptionStart).toMatch(/^Opening line\.\nก+…$/);
    expect([...alpha.descriptionStart]).toHaveLength(800);
    expect(zed.descriptionStart).toBe("My notes");
    expect(bare).not.toHaveProperty("descriptionStart");
  });

  it("can be asked for one kind of Gap, with a limit; the totals count what is beyond the limit too", async () => {
    const { gaps, slugs, call } = await connected();

    expect(await slugs({ gap: "description" })).toEqual(["a/bare", "a/no-text"]);
    expect(await gaps({ gap: "tags", limit: 1 })).toMatchObject({ remaining: { entries: 3, description: 2, tags: 3 }, entries: [{ repoSlug: "a/alpha" }] });
    expect((await call("list_gaps", { gap: "category" })).isError).toBe(true);
  });

  it("leaves out the ones to skip, so that they don't come back in the next batch", async () => {
    const { gaps, slugs } = await connected();

    expect(await slugs({ skip: ["A/alpha", urlOf("a/bare")], limit: 1 })).toEqual(["a/zed"]);
    expect((await gaps({ skip: ["a/alpha", "a/bare", "a/zed", "a/no-text"] })).remaining.entries).toBe(0);
  });
});

describe("filling Gaps", () => {
  it("saves a batch as Unsynced Changes, which are then no longer Gaps", async () => {
    const { call, slugs, vault } = await connected();

    const { texts } = await call("fill_empty_fields", {
      entries: [
        { repoSlug: "a/alpha", tags: ["#MCP"] },
        { repoSlug: urlOf("a/no-text"), description: "Text" },
      ],
    });

    expect(JSON.parse(texts[0]!)).toMatchObject([{ repoSlug: "a/alpha", tags: ["mcp"] }, { repoSlug: "a/no-text", tags: ["mine"] }]);
    expect(await slugs()).toEqual(["a/zed", "a/bare"]);
    expect((await vault.getEntry("a/no-text"))?.description).toBe("Text");
  });

  it("refuses to replace anything, whatever Claude asks for", async () => {
    const { call, vault } = await connected();
    const before = await vault.listEntries();
    const { isError, texts } = await call("fill_empty_fields", { entries: [{ repoSlug: "a/alpha", tags: ["x"] }, { repoSlug: "a/full", tags: ["x"] }] });

    expect(isError).toBe(true);
    expect(texts[0]).toMatch(/^field-not-empty: .*a\/full.*Tags/);
    for (const entry of [{ repoSlug: "a/alpha" }, { repoSlug: "a/alpha", tags: [] }, { repoSlug: "a/bare", summary: " " }, { repoSlug: "a/bare", displayName: "x" }]) {
      expect((await call("fill_empty_fields", { entries: [entry] })).isError, JSON.stringify(entry)).toBe(true);
    }
    expect(await vault.listEntries()).toEqual(before);
  });

  it("has a command that works in batches, waits for approval each time and can be picked up later", async () => {
    const { client } = await connected();
    const prompt = async (args: Record<string, string>) => {
      const { messages } = await client.getPrompt({ name: "fill_gaps", arguments: args });
      return messages.map(({ content }) => (content.type === "text" ? content.text : "")).join("\n");
    };

    const text = await prompt({});
    for (const rule of [/list_gaps.*list_tags/is, /look_up_repository/, /already in use/i, /approv.*fill_empty_fields/is, /refuse.*show.*wait/is, /turned down.*`skip`/is, /star/i, /Unsynced Change/]) {
      expect(text).toMatch(rule);
    }
    expect(text).not.toContain("edit_entry");
    expect(await prompt({ gap: "tags" })).toContain('`gap` "tags"');
    expect(await prompt({ gap: "tags" })).not.toMatch(/Summary: one line|Description: Markdown|at most two/);
    expect(await prompt({ gap: "summary" })).not.toMatch(/Tags: three|Description: Markdown|at most two/);
    await expect(prompt({ gap: "category" })).rejects.toThrow();
  });
});

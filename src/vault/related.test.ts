import { describe, expect, it } from "vitest";
import { relatedEntries } from "./related";
import type { Entry } from "./shared";

function entry(repoSlug: string, fields: Partial<Entry> = {}): Entry {
  return {
    repoSlug,
    url: `https://github.com/${repoSlug}`,
    displayName: repoSlug.split("/").at(-1)!,
    category: "Tool",
    tags: [],
    summary: "",
    addedDate: "2026-01-01",
    description: "",
    ...fields,
  };
}

/** The Entries related to the first one, as `Repo Slug: reasons`. */
const relatedTo = (first: Entry, ...others: Entry[]) =>
  relatedEntries(first, [...others, first]).map(({ repoSlug, reasons }) => `${repoSlug}: ${reasons.join("; ")}`);

/** The same without the reasons, in the order given. */
const slugsRelatedTo = (first: Entry, ...others: Entry[]) => relatedEntries(first, [...others, first]).map(({ repoSlug }) => repoSlug);

describe("Related Entries", () => {
  it("are those one Description links to, in both directions", () => {
    const linking = entry("a/linking", { description: "Compare with [the other](https://github.com/B/Linked)." });
    const linked = entry("b/linked", { displayName: "Linked" });

    expect(relatedTo(linking, linked)).toEqual(["b/linked: linked from the Description"]);
    expect(relatedTo(linked, linking)).toEqual(["a/linking: its Description links here"]);
    expect(relatedEntries(linking, [linking, linked])[0]).toMatchObject({ repoSlug: "b/linked", displayName: "Linked" });
  });

  it("say so when the two Descriptions link to each other", () => {
    const one = entry("a/one", { description: "See https://github.com/b/two" });
    const two = entry("b/two", { description: "See https://github.com/a/one" });

    expect(relatedTo(one, two)).toEqual(["b/two: linked from the Description; its Description links here"]);
  });

  it("count a link to any page of the repository, however it is written", () => {
    const tool = entry("b/tool");
    const isRelated = (description: string) => slugsRelatedTo(entry("a/one", { description }), tool).length === 1;

    expect(isRelated("[issues](https://github.com/b/tool/issues/12)")).toBe(true);
    expect(isRelated("[a file](https://github.com/b/tool/blob/main/docs/x.md#top)")).toBe(true);
    expect(isRelated("<https://github.com/b/tool.git>")).toBe(true);
    expect(isRelated("- **see** [it][1]\n\n[1]: http://www.github.com/b/tool")).toBe(true);
    expect(isRelated("<b>\nSee [it](https://github.com/b/tool)\n</b>")).toBe(true);
  });

  it("don't count a repository whose name merely starts the same, another site, or an address in code", () => {
    const tool = entry("b/tool");
    const related = (description: string) => slugsRelatedTo(entry("a/one", { description }), tool);

    expect(related("https://github.com/b/tool-kit and https://github.com/b/tools")).toEqual([]);
    expect(related("https://github.com/bb/tool and https://github.com/b")).toEqual([]);
    expect(related("https://example.com/b/tool and https://github.com.example.com/b/tool")).toEqual([]);
    expect(related("`git clone https://github.com/b/tool`")).toEqual([]);
  });

  it("are those for other folders of the same repository, and for the repository itself", () => {
    const one = entry("acme/kit/plugins/one", { description: "Part of https://github.com/acme/kit" });

    expect(relatedTo(one, entry("ACME/kit/plugins/two"), entry("acme/kit"), entry("acme/kitchen"))).toEqual([
      "acme/kit: linked from the Description; same repository",
      "ACME/kit/plugins/two: same repository",
    ]);

    const toFolder = entry("acme/kit/plugins/one", { description: "Used by https://github.com/acme/kit/tree/main/plugins/two" });
    expect(relatedTo(toFolder, entry("acme/kit"), entry("acme/kit/plugins/two"))).toEqual([
      "acme/kit/plugins/two: linked from the Description; same repository",
      "acme/kit: same repository",
    ]);
  });

  it("are those that share Tags, a rare one counting for more than a common one", () => {
    const one = entry("a/one", { tags: ["common", "rare"] });
    const others = ["b", "c", "d"].map((owner) => entry(`${owner}/common`, { tags: ["common"] }));

    expect(relatedTo(one, ...others, entry("z/rare", { tags: ["rare"] }), entry("z/both", { tags: ["rare", "common", "own"] }))).toEqual([
      "z/both: shared Tags #common, #rare",
      "z/rare: shared Tag #rare",
      "b/common: shared Tag #common",
      "c/common: shared Tag #common",
      "d/common: shared Tag #common",
    ]);
  });

  it("come strongest reason first: a link, the same repository, shared Tags", () => {
    const one = entry("acme/kit/one", { tags: ["x", "y"], description: "https://github.com/z/linked" });

    expect(
      slugsRelatedTo(one, entry("a/tags", { tags: ["x", "y"] }), entry("acme/kit/two"), entry("z/linked"), entry("acme/kit/zed", { tags: ["x"] })),
    ).toEqual(["z/linked", "acme/kit/zed", "acme/kit/two", "a/tags"]);
  });

  it("are never related by their Category alone, which only breaks ties", () => {
    const one = entry("a/one", { category: "RAG", tags: ["x"] });

    expect(slugsRelatedTo(one, entry("b/same", { category: "RAG" }))).toEqual([]);
    expect(
      slugsRelatedTo(one, entry("b/other", { tags: ["x"] }), entry("c/same", { category: "rag", tags: ["x"] }), entry("d/other", { tags: ["x"] })),
    ).toEqual(["c/same", "b/other", "d/other"]);
  });

  it("are five at most", () => {
    const many = Array.from({ length: 8 }, (_, i) => entry(`b/n${i}`, { tags: ["x"] }));

    expect(slugsRelatedTo(entry("a/one", { tags: ["x"] }), ...many)).toEqual(["b/n0", "b/n1", "b/n2", "b/n3", "b/n4"]);
  });
});

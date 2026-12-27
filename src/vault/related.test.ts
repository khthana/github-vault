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
    expect(isRelated("<details>\n\nSee [it](https://github.com/b/tool)\n\n</details>")).toBe(true);
    expect(isRelated('See <a class="x" href="https://github.com/b/tool">it</a>')).toBe(true);
    expect(isRelated("<p>\n<A HREF='https://github.com/b/tool'>it</A>\n</p>")).toBe(true);
    expect(isRelated("[a release](https://github.com/b/tool/releases/tag/pkg%2Fv1.0)")).toBe(true);
    expect(isRelated("[a file](https://github.com/b/tool/blob/main/100%.md)")).toBe(true);
  });

  it("don't count a repository whose name merely starts the same, another site, or an address in code", () => {
    const tool = entry("b/tool");
    const related = (description: string) => slugsRelatedTo(entry("a/one", { description }), tool);

    expect(related("https://github.com/b/tool-kit and https://github.com/b/tools")).toEqual([]);
    expect(related("https://github.com/bb/tool and https://github.com/b")).toEqual([]);
    expect(related("https://example.com/b/tool and https://github.com.example.com/b/tool")).toEqual([]);
    expect(related("`git clone https://github.com/b/tool`")).toEqual([]);
    expect(related("<pre><code>git clone https://github.com/b/tool</code></pre>")).toEqual([]);
    expect(related('<!-- <a href="https://github.com/b/tool">it</a> -->')).toEqual([]);
  });

  it("put the folder a link goes to before the other folders of its repository", () => {
    const folders = ["a1", "a2", "a3", "a4", "a5", "zed"].map((name) => entry(`acme/kit/plugins/${name}`));
    const linkingTo = (page: string) => entry("a/one", { description: `See https://github.com/acme/kit/${page}` });

    expect(slugsRelatedTo(linkingTo("tree/main/plugins/zed"), ...folders)[0]).toBe("acme/kit/plugins/zed");
    expect(slugsRelatedTo(linkingTo("blob/main/plugins/zed/docs/use.md"), ...folders)[0]).toBe("acme/kit/plugins/zed");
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

  it("let the Category decide between Tags that are equally rare, whatever their order", () => {
    const one = entry("a/one", { category: "RAG", tags: ["a", "b", "c", "x", "y", "z"] });
    const having = (tag: string, count: number) =>
      Array.from({ length: count }, (_, i) => entry(`zz/${tag}${i}`, { displayName: `zz${tag}${i}`, tags: [tag] }));
    // Each of these has one Tag on two Entries, one on three and one on four.
    const others = [
      entry("b/other", { tags: ["a", "b", "c"] }),
      entry("c/same", { category: "RAG", tags: ["x", "y", "z"] }),
      ...having("b", 1), ...having("c", 2), ...having("y", 1), ...having("x", 2),
    ];

    expect(slugsRelatedTo(one, ...others).slice(0, 2)).toEqual(["c/same", "b/other"]);
  });

  it("are the same whatever order the Entries come in, even with one Display Name", () => {
    const one = entry("a/one", { tags: ["x"] });
    const others = ["b", "c", "d", "e", "f", "g"].map((owner) => entry(`${owner}/skills`, { tags: ["x"] }));

    expect(slugsRelatedTo(one, ...[...others].reverse())).toEqual(slugsRelatedTo(one, ...others));
  });

  it("are five at most", () => {
    const many = Array.from({ length: 8 }, (_, i) => entry(`b/n${i}`, { tags: ["x"] }));

    expect(slugsRelatedTo(entry("a/one", { tags: ["x"] }), ...many)).toEqual(["b/n0", "b/n1", "b/n2", "b/n3", "b/n4"]);
  });
});

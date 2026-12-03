import { describe, expect, it } from "vitest";
import { browseEntries, DEFAULT_BROWSE, parseRoute, routeHash, type Route } from "./browse";
import type { Entry } from "./shared";

function entry(repoSlug: string, fields: Partial<Entry> = {}): Entry {
  return {
    repoSlug,
    url: `https://github.com/${repoSlug}`,
    displayName: repoSlug.split("/")[1] ?? repoSlug,
    category: "Tool",
    summary: "",
    addedDate: "2026-01-01",
    description: "",
    ...fields,
  };
}

const react = entry("facebook/react", { displayName: "React", summary: "UI library", addedDate: "2026-03-01" });
const llama = entry("run-llama/llama_index", {
  displayName: "LlamaIndex",
  category: "RAG",
  summary: "เฟรมเวิร์กสำหรับค้นหาเอกสาร",
  addedDate: "2026-05-10",
});
const arrow = entry("apache/arrow", { displayName: "arrow", summary: "Columnar data", addedDate: "2026-04-02" });
const cocoindex = entry("cocoindex-io/cocoindex", {
  displayName: "CocoIndex",
  category: "RAG",
  summary: "Data indexing for RAG",
  addedDate: "2026-05-10",
});
const vault = [react, llama, arrow, cocoindex];

const slugs = (entries: Entry[]) => entries.map((e) => e.repoSlug);

describe("browsing Entries", () => {
  it("shows every Entry by name by default, ignoring letter case", () => {
    expect(slugs(browseEntries(vault, DEFAULT_BROWSE))).toEqual([
      "apache/arrow",
      "cocoindex-io/cocoindex",
      "run-llama/llama_index",
      "facebook/react",
    ]);
  });

  it("searches Display Name, Repo Slug and Summary, ignoring letter case", () => {
    const search = (query: string) => slugs(browseEntries(vault, { ...DEFAULT_BROWSE, query }));

    expect(search("REACT")).toEqual(["facebook/react"]);
    expect(search("run-llama")).toEqual(["run-llama/llama_index"]);
    expect(search("columnar")).toEqual(["apache/arrow"]);
    expect(search("  index ")).toEqual(["cocoindex-io/cocoindex", "run-llama/llama_index"]);
    expect(search("nothing like this")).toEqual([]);
  });

  it("finds Thai text anywhere in a Summary", () => {
    expect(slugs(browseEntries(vault, { ...DEFAULT_BROWSE, query: "ค้นหา" }))).toEqual(["run-llama/llama_index"]);
  });

  it("matches Thai text typed in a different Unicode form", () => {
    // "ำ" (SARA AM) is often typed as NIKHAHIT + SARA AA; both must match.
    const typedApart = "สำหรับ".normalize("NFC").replace("ำ", "ํา");

    expect(slugs(browseEntries(vault, { ...DEFAULT_BROWSE, query: typedApart }))).toEqual(["run-llama/llama_index"]);
  });

  it("filters by Category, ignoring letter case, together with search", () => {
    expect(slugs(browseEntries(vault, { ...DEFAULT_BROWSE, category: "rag" }))).toEqual([
      "cocoindex-io/cocoindex",
      "run-llama/llama_index",
    ]);
    expect(slugs(browseEntries(vault, { ...DEFAULT_BROWSE, category: "RAG", query: "data" }))).toEqual([
      "cocoindex-io/cocoindex",
    ]);
  });

  it("sorts newest Added Date first, by name within a day, together with search and filter", () => {
    expect(slugs(browseEntries(vault, { ...DEFAULT_BROWSE, sort: "newest" }))).toEqual([
      "cocoindex-io/cocoindex",
      "run-llama/llama_index",
      "apache/arrow",
      "facebook/react",
    ]);
    expect(slugs(browseEntries(vault, { query: "a", category: "Tool", sort: "newest" }))).toEqual([
      "apache/arrow",
      "facebook/react",
    ]);
  });
});

describe("routes", () => {
  const roundTrip = (route: Route) => parseRoute(routeHash(route));

  it("start on the full list", () => {
    expect(parseRoute("")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
    expect(parseRoute("#/")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
    expect(routeHash({ view: "list", browse: DEFAULT_BROWSE })).toBe("#/");
  });

  it("link to a search, Category filter and sort, Thai and spaces included", () => {
    const route: Route = { view: "list", browse: { query: "ค้นหา เอกสาร & more", category: "AI-Coding :: Tools & Frameworks", sort: "newest" } };

    expect(roundTrip(route)).toEqual(route);
  });

  it("link to one Entry's detail, keeping the list state to return to", () => {
    const route: Route = { view: "entry", repoSlug: "owner/repo/plugins/playground", browse: { ...DEFAULT_BROWSE, category: "RAG" } };

    expect(roundTrip(route)).toEqual(route);
    expect(routeHash(route)).toMatch(/^#\/entry\/owner\/repo\/plugins\/playground\?/);
  });

  it("fall back to the list for a link they don't recognise", () => {
    expect(parseRoute("#/nowhere")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
    expect(parseRoute("#/?sort=sideways")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
    expect(parseRoute("#/entry/%E0")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
  });
});

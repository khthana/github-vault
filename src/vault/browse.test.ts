import { describe, expect, it } from "vitest";
import {
  browseEntries,
  DEFAULT_BROWSE,
  parseRoute,
  routeHash,
  sortInEffect,
  sortsOffered,
  toggleTag,
  withTagReplaced,
  type BrowseState,
  type FoundEntry,
  type Route,
} from "./browse";
import { withDescriptions, type Entry, type ListedEntry } from "./shared";
import { entryLike as entry } from "./testVault";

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

const slugs = (found: FoundEntry<ListedEntry>[]) => found.map(({ entry }) => entry.repoSlug);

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

describe("sorting by GitHub Facts", () => {
  const checked = "2026-12-27";
  const vault: ListedEntry[] = [
    entry("a/unchecked"),
    { ...entry("b/few"), gitHubFacts: { checked, stars: 0, lastPush: "2026-12-20" } },
    { ...entry("c/missing"), gitHubFacts: { checked, notFound: "repository" } },
    { ...entry("d/many"), gitHubFacts: { checked, stars: 900, lastPush: "2025-02-03" } },
    { ...entry("e/some"), gitHubFacts: { checked, stars: 50, lastPush: "2026-12-20" } },
  ];

  it("puts the most stars first, and Entries without facts last, by name", () => {
    expect(slugs(browseEntries(vault, { query: "", sort: "stars" }))).toEqual(["d/many", "e/some", "b/few", "c/missing", "a/unchecked"]);
  });

  it("puts the latest push first, by name within a day, and Entries without facts last", () => {
    expect(slugs(browseEntries(vault, { query: "", sort: "active" }))).toEqual(["b/few", "e/some", "d/many", "c/missing", "a/unchecked"]);
  });

  it("has a link for each", () => {
    for (const sort of ["stars", "active"] as const) {
      const route: Route = { view: "list", browse: { query: "", sort } };
      expect(routeHash(route)).toBe(`#/?sort=${sort}`);
      expect(parseRoute(routeHash(route))).toEqual(route);
    }
  });
});

describe("filtering to what needs attention", () => {
  const checked = "2026-12-27";
  const vault = [
    entry("a/active", { gitHubFacts: { checked, fullName: "A/Active", stars: 1 } }),
    entry("b/archived", { gitHubFacts: { checked, fullName: "b/archived", archived: true }, tags: ["mcp"] }),
    entry("c/missing", { gitHubFacts: { checked, notFound: "repository" }, category: "RAG", tags: ["mcp"] }),
    entry("d/renamed", { gitHubFacts: { checked, fullName: "e/renamed", stars: 5 }, summary: "Agents" }),
    entry("f/unchecked"),
  ];

  it("lists exactly the missing, renamed and archived Entries, together with the other filters", () => {
    expect(slugs(browseEntries(vault, { query: "", attention: true }))).toEqual(["b/archived", "c/missing", "d/renamed"]);
    expect(slugs(browseEntries(vault, { query: "", attention: true, tags: ["mcp"] }))).toEqual(["b/archived", "c/missing"]);
    expect(slugs(browseEntries(vault, { query: "", attention: true, tags: ["mcp"], category: "RAG" }))).toEqual(["c/missing"]);
    expect(slugs(browseEntries(vault, { query: "agents", attention: true }))).toEqual(["d/renamed"]);
    expect(browseEntries(vault, { query: "" })).toHaveLength(5);
  });

  it("has a link, alone and with the other filters", () => {
    const route: Route = { view: "list", browse: { query: "", attention: true } };
    expect(routeHash(route)).toBe("#/?attention=yes");
    expect(parseRoute("#/?attention=yes")).toEqual(route);

    const all: Route = { view: "entry", repoSlug: "a/b", browse: { query: "x", category: "RAG", tags: ["mcp"], attention: true, sort: "stars" } };
    expect(parseRoute(routeHash(all))).toEqual(all);
    expect(parseRoute("#/?attention=no")).toEqual({ view: "list", browse: DEFAULT_BROWSE });
  });
});

describe("a filter by a Tag that is renamed or removed", () => {
  const browse = { query: "x", tags: ["agent", "ui"] };

  it("follows the Tag to its new name, once, or lets go of it", () => {
    expect(withTagReplaced(browse, "agent", "agents")).toEqual({ query: "x", tags: ["agents", "ui"] });
    expect(withTagReplaced(browse, "agent", "ui")).toEqual({ query: "x", tags: ["ui"] });
    expect(withTagReplaced(browse, "agent")).toEqual({ query: "x", tags: ["ui"] });
    expect(withTagReplaced(browse, "web", "site")).toEqual(browse);
    expect(withTagReplaced({ query: "" }, "web", "site")).toEqual({ query: "" });
  });
});

describe("filtering by Tag", () => {
  const vault = [
    entry("a/one", { category: "Tool", tags: ["mcp", "agent-memory"], summary: "One" }),
    entry("a/two", { category: "RAG", tags: ["mcp"], summary: "Two" }),
    entry("a/three", { category: "RAG", tags: ["mcp-server"], summary: "Two" }),
  ];
  const shown = (browse: Partial<BrowseState>) => slugs(browseEntries(vault, { ...DEFAULT_BROWSE, ...browse }));

  it("shows every Entry that has the Tag, across Categories", () => {
    expect(shown({ tags: ["mcp"] })).toEqual(["a/one", "a/two"]);
    expect(shown({ tags: ["nobody"] })).toEqual([]);
    expect(shown({ tags: [] })).toHaveLength(3);
  });

  it("narrows with each further Tag, and with a Category and a search", () => {
    expect(shown({ tags: ["mcp", "agent-memory"] })).toEqual(["a/one"]);
    expect(shown({ tags: ["mcp"], category: "RAG" })).toEqual(["a/two"]);
    expect(shown({ tags: ["mcp"], query: "one" })).toEqual(["a/one"]);
  });

  it("takes any spelling of the Tag", () => {
    expect(shown({ tags: ["#MCP"] })).toEqual(["a/one", "a/two"]);
  });

  it("adds a Tag to the view, or takes it away when it is already chosen", () => {
    const browse = { query: "x", category: "RAG", tags: ["mcp"] };

    expect(toggleTag(browse, "ui")).toEqual({ ...browse, tags: ["mcp", "ui"] });
    expect(toggleTag(browse, "mcp")).toEqual({ ...browse, tags: [] });
    expect(toggleTag(DEFAULT_BROWSE, "ui")).toEqual({ query: "", tags: ["ui"] });
  });
});

describe("searching everything written about an Entry", () => {
  const letta = entry("letta-ai/letta", { displayName: "Letta", summary: "Stateful agents", description: "Agents with long-term **memory**." });
  const mem = entry("acme/engram", { displayName: "engram", summary: "Memory server", description: "Written in Rust." });
  const thai = entry("acme/thai", { displayName: "Thai", description: "ระบบ**ความจำ**ระยะยาวสำหรับ agent" });
  const entries = [letta, mem, thai];
  const search = (query: string) => slugs(browseEntries(entries, { query }));

  it("finds words that are only in the Description, in English and Thai", () => {
    expect(search("long-term")).toEqual(["letta-ai/letta"]);
    expect(search("ระยะยาว")).toEqual(["acme/thai"]);
  });

  it("reads through Markdown syntax in the middle of a phrase", () => {
    expect(search("ระบบความจำ")).toEqual(["acme/thai"]);
  });

  it("finds an Entry by an address linked from its Description", () => {
    const linking = entry("acme/linking", { description: "See [the original](https://github.com/other/tool)." });
    expect(slugs(browseEntries([linking, mem], { query: "github.com/other/tool" }))).toEqual(["acme/linking"]);
  });

  it("keeps asterisks that are part of the text, and reads HTML entities", () => {
    const code = entry("acme/code", { description: "Pass **kwargs on.\n\nSo 2**3 is 8.\n\nFrom AT&amp;T &#3585;." });
    const found = (query: string) => browseEntries([code], { query }).length;
    expect(["**kwargs", "2**3", "AT&T", "ก"].map(found)).toEqual([1, 1, 1, 1]);
    expect(found("amp")).toBe(0);
  });

  it("matches Thai with the tone mark typed after NIKHAHIT", () => {
    const water = entry("acme/water", { description: "ใช้น้ำมัน" });
    expect(slugs(browseEntries([water], { query: "น\u0e4d\u0e49\u0e32มัน" }))).toEqual(["acme/water"]);
  });

  it("needs every word, in any order and in any field", () => {
    expect(search("rust memory")).toEqual(["acme/engram"]);
    expect(search("memory  rust")).toEqual(["acme/engram"]);
    expect(search("memory cobol")).toEqual([]);
  });
});

describe("browsing before the Descriptions have loaded", () => {
  const { description: _, ...listed } = entry("acme/tool", { displayName: "Tool", category: "RAG", tags: ["mcp"], summary: "Small" });
  const search = (entries: ListedEntry[], query: string) => browseEntries(entries, { ...DEFAULT_BROWSE, query });

  it("searches, filters and sorts by everything else", () => {
    expect(slugs(search([listed], "tool mcp small"))).toEqual(["acme/tool"]);
    expect(slugs(browseEntries([react, listed], { query: "", category: "rag", tags: ["mcp"], sort: "newest" }))).toEqual(["acme/tool"]);
  });

  it("finds a word in a Description only once it is there", () => {
    expect(search([listed], "hidden")).toEqual([]);

    const [found] = search(withDescriptions([listed], { "acme/tool": "A hidden word" }), "hidden");

    expect(found?.passage?.map(({ text }) => text).join("")).toBe("A hidden word");
  });
});

describe("the passage that matched", () => {
  /** The passage for a search of one Entry with this Description, with the highlighted parts in [brackets]. */
  function passage(description: string, query: string, fields: Partial<Entry> = {}): string | undefined {
    const [found] = browseEntries([entry("acme/tool", { description, ...fields })], { query });
    return found?.passage?.map(({ text, matched }) => (matched ? `[${text}]` : text)).join("");
  }

  it("is plain text from the Description, with every searched word highlighted", () => {
    const description = "# Overview\n\nKeeps **long-term** `memory` for [agents](https://example.com).\n\nUnrelated.";
    expect(passage(description, "memory agents")).toBe("Keeps long-term [memory] for [agents].");
    expect(passage("ระบบ**ความจำ**ระยะยาว", "ระบบความจำ")).toBe("[ระบบความจำ]ระยะยาว");
  });

  it("is shown only when the Description is what matched", () => {
    expect(passage("All about memory.", "memory", { summary: "A memory server" })).toBeUndefined();
    expect(passage("All about memory.", "memory", { displayName: "Memory" })).toBeUndefined();
    expect(passage("All about memory.", "")).toBeUndefined();
    expect(passage("All about memory in Rust.", "rust memory", { summary: "A memory server" })).toBe(
      "All about [memory] in [Rust].",
    );
  });

  it("is a short part of a long text, cut between words", () => {
    const text = passage(`${"before ".repeat(60)}needle ${"after ".repeat(60)}`, "needle")!;
    expect(text).toMatch(/^…(before )+\[needle\]( after)+…$/);
    expect(text.length).toBeLessThan(200);
  });

  it("shows the word that was found only in the Description, not just the first word searched for", () => {
    const description = `An agent ${"does things ".repeat(40)}with memory.`;
    const text = passage(description, "agent memory", { displayName: "My agent" });
    expect(text).toMatch(/^….*with \[memory\]\.$/);
  });

  it("is in the right place when folding changes the length of the text", () => {
    // Folding makes each "ำ" two characters and "ﬁ" two letters.
    expect(passage(`${"ำ".repeat(30)} เป้าหมาย`, "เป้าหมาย")).toBe(`${"ำ".repeat(30)} [เป้าหมาย]`);
    expect(passage(`${"จำนำ".repeat(100)}เป้าหมาย${"จำนำ".repeat(100)}`, "เป้าหมาย")).toMatch(/^….*ำ\[เป้าหมาย\]จำ.*…$/);
    expect(passage("ﬁne ﬁx", "x")).toBe("ﬁne ﬁ[x]");
    expect(passage("By ΣΟΦΟΣ here", "ΣΟΦΟΣ")).toBe("By [ΣΟΦΟΣ] here");
  });

  it("never cuts a character in half", () => {
    expect(passage("ใช้น้ำมัน", "น้")).toBe("ใช้[น้ำ]มัน");
    const family = "👩‍👩‍👧";
    expect(passage(`${family.repeat(80)}needle${family.repeat(200)}`, "needle")).toMatch(
      new RegExp(`^…(${family})+\\[needle\\](${family})+…$`, "u"),
    );
  });

  it("keeps HTML written in a Description as text", () => {
    expect(passage("Avoid `<img src=x onerror=alert(1)>` here.", "onerror")).toBe(
      "Avoid <img src=x [onerror]=alert(1)> here.",
    );
  });

  it("reads Markdown that follows an HTML tag", () => {
    const description = "<empty-block/>\n## Overview\nHas **long-term** memory, see [docs](https://example.com/guide).";
    expect(passage(description, "long-term")).toBe("Has [long-term] memory, see docs.");
    expect(passage(description, "example.com")).toBe("https://[example.com]/guide");
    expect(passage("<table><tr><td>First</td><td>Second</td></tr></table>", "second")).toBe("[Second]");
    expect(passage("<!-- never closed", "closed")).toBe("<!-- never [closed]");
  });

  it("is the address when only a link's address matched", () => {
    expect(passage("See [the original](https://github.com/other/tool).", "other/tool")).toBe("https://github.com/[other/tool]");
  });
});

describe("best match first", () => {
  const ranked = [
    entry("x/in-description", { displayName: "A1", description: "An agent." }),
    entry("x/in-summary", { displayName: "A2", summary: "An agent." }),
    entry("x/contains", { displayName: "My Agent" }),
    entry("x/prefix", { displayName: "Agent Kit" }),
    entry("x/exact", { displayName: "Agent" }),
    entry("x/agent", { displayName: "Z, by its repository name" }),
  ];

  it("ranks the name (exact, prefix, anywhere), then Summary, then Description; ties go by name", () => {
    expect(slugs(browseEntries(ranked, { query: "agent" }))).toEqual([
      "x/exact",
      "x/agent",
      "x/prefix",
      "x/contains",
      "x/in-summary",
      "x/in-description",
    ]);
  });

  it("puts a name made of all the words before names that hold them apart", () => {
    const names = [entry("x/a", { displayName: "Code for Claude" }), entry("x/b", { displayName: "Claude Code" })];
    expect(slugs(browseEntries(names, { query: "claude code" }))).toEqual(["x/b", "x/a"]);
  });

  it("ranks a match in the owner's name after matches in names, before Summary", () => {
    const owners = [
      entry("x/summary", { displayName: "A", summary: "Learning" }),
      entry("LearningCircuit/research", { displayName: "B" }),
      entry("x/edurag", { displayName: "EduRAG, a Learning Assistant" }),
    ];
    expect(slugs(browseEntries(owners, { query: "learning" }))).toEqual(["x/edurag", "LearningCircuit/research", "x/summary"]);
  });

  it("ranks a match in a Tag after matches in names, before Summary, however the Tag is typed", () => {
    const vault = [
      entry("a/summary", { summary: "About agent memory" }),
      entry("a/tagged", { tags: ["agent-memory"], summary: "x" }),
      entry("agent-memory/owner"),
      entry("a/agent-memory"),
    ];
    const search = (query: string) => slugs(browseEntries(vault, { query }));

    expect(search("agent memory")).toEqual(["a/agent-memory", "agent-memory/owner", "a/tagged", "a/summary"]);
    expect(search("#agent-memory")).toEqual(["a/tagged"]);
    expect(browseEntries(vault, { query: "#agent-memory" })[0]).not.toHaveProperty("passage");
  });

  it("puts the Entry whose whole Repo Slug was typed first", () => {
    const pair = [entry("facebook/react-native", { displayName: "A" }), entry("facebook/react", { displayName: "React" })];
    expect(slugs(browseEntries(pair, { query: "Facebook/React" }))).toEqual(["facebook/react", "facebook/react-native"]);
  });

  it("gives way to a chosen sort", () => {
    const byName = slugs(browseEntries(ranked, { query: "agent", sort: "name" }));
    expect(byName.slice(0, 2)).toEqual(["x/in-description", "x/in-summary"]);
  });

  it("applies only while searching; otherwise Entries go by name", () => {
    expect(sortInEffect({ query: "agent" })).toBe("best");
    expect(sortInEffect({ query: "  " })).toBe("name");
    expect(sortInEffect({ query: "", sort: "best" })).toBe("name");
    expect(sortInEffect({ query: "agent", sort: "newest" })).toBe("newest");
    expect(sortsOffered({ query: "agent" })).toEqual(["best", "name", "newest", "stars", "active"]);
    expect(sortsOffered({ query: " " })).toEqual(["name", "newest", "stars", "active"]);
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

  it("carry the chosen Tags", () => {
    const route: Route = { view: "list", browse: { query: "x", category: "RAG", tags: ["mcp", "ทำงาน", "c#"] } };

    expect(parseRoute(routeHash(route))).toEqual(route);
    expect(routeHash({ view: "list", browse: { query: "", tags: ["mcp", "ui"] } })).toBe("#/?tag=mcp&tag=ui");
    expect(routeHash({ view: "list", browse: { query: "", tags: [] } })).toBe("#/");
  });

  it("read a Tag typed by hand in any spelling", () => {
    expect(parseRoute("#/?tag=MCP&tag=mcp&tag=&tag=Agent+Memory")).toEqual({ view: "list", browse: { query: "", tags: ["mcp", "agent-memory"] } });
  });

  it("keep a sort chosen over the best match", () => {
    const route: Route = { view: "list", browse: { query: "agent", sort: "name" } };

    expect(roundTrip(route)).toEqual(route);
  });

  it("still open links made before Descriptions were searched", () => {
    expect(parseRoute("#/?q=rag&category=RAG&sort=newest")).toEqual({
      view: "list",
      browse: { query: "rag", category: "RAG", sort: "newest" },
    });
    expect(parseRoute("#/entry/owner/repo?q=rag")).toEqual({ view: "entry", repoSlug: "owner/repo", browse: { query: "rag" } });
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

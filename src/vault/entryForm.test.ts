import { describe, expect, it } from "vitest";
import { parseRoute } from "./browse";
import { addFormHash, alreadyInVault, bookmarkletFor, changedFields, urlToAdd, type EntryFields } from "./entryForm";
import { vaultWith } from "./testVault";

const FOLDER_PAGE = "https://github.com/acme/kit/tree/main/plugins/play?tab=readme#use & more";

describe("a link to the add form", () => {
  it("carries the page's URL whole", () => {
    expect(urlToAdd(addFormHash(FOLDER_PAGE))).toBe(FOLDER_PAGE);
    expect(urlToAdd("#/add?url=https%3A%2F%2Fgithub.com%2Facme%2Fkit")).toBe("https://github.com/acme/kit");
  });

  it("opens an empty form when it has no URL", () => {
    expect(urlToAdd("#/add")).toBe("");
  });

  it("is not any other link, not even one to an Entry of someone called add", () => {
    for (const hash of ["", "#/", "#/?q=add&url=x", "#/entry/add/repo?url=x", "#/address?url=x"]) {
      expect(urlToAdd(hash)).toBeUndefined();
    }
  });

  it("is only a link to the list where there is no add form, as on the public site", () => {
    expect(parseRoute(addFormHash(FOLDER_PAGE))).toEqual({ view: "list", browse: { query: "" } });
  });
});

describe("the bookmarklet", () => {
  /** Runs it as a browser does on `page`: percent-decoded, with nothing but the page's own globals. */
  function clickedOn(page: string, bookmarklet: string): unknown[][] {
    const opened: unknown[][] = [];
    const code = decodeURIComponent(bookmarklet.replace(/^javascript:/, ""));
    const result: unknown = new Function("location", "open", `return eval(${JSON.stringify(code)})`)(
      { href: page },
      (...args: unknown[]) => opened.push(args),
    );
    // Anything else would replace the page it was clicked on.
    expect(result).toBeUndefined();
    return opened;
  }

  it("opens the add form of the editor it came from, in a new tab, with the page's URL", () => {
    const opened = clickedOn(FOLDER_PAGE, bookmarkletFor("http://127.0.0.1:5180"));

    expect(opened).toHaveLength(1);
    const [address, target] = opened[0] as [string, string];
    const { origin, pathname, hash } = new URL(address);
    expect(origin + pathname).toBe("http://127.0.0.1:5180/");
    expect(urlToAdd(hash)).toBe(FOLDER_PAGE);
    expect(target).toBe("_blank");
  });

  it("holds no character that a browser may change when it is dragged or typed", () => {
    expect(bookmarkletFor("http://127.0.0.1:5173")).toMatch(/^javascript:[A-Za-z0-9%._~!*'()-]+$/);
  });
});

describe("a repository that is already in the Vault", () => {
  async function entries() {
    const { vault } = vaultWith({ categories: ["Tool"] });
    for (const url of ["https://github.com/acme/kit", "https://github.com/acme/kit/tree/main/plugins/play", "https://github.com/acme/kitchen"]) {
      await vault.addEntry({ url, category: "Tool" });
    }
    return vault.listEntries();
  }

  async function found(url: string) {
    const { same, sameRepository } = alreadyInVault(url, await entries());
    return { same: same?.repoSlug, sameRepository: sameRepository.map(({ repoSlug }) => repoSlug) };
  }

  it("is found from any page of it, ignoring letter case", async () => {
    const expected = { same: "acme/kit", sameRepository: ["acme/kit/plugins/play"] };

    expect(await found("https://github.com/ACME/Kit/issues/12")).toEqual(expected);
    expect(await found("github.com/acme/kit.git")).toEqual(expected);
  });

  it("is told apart from its folders", async () => {
    expect(await found("https://github.com/acme/kit/tree/dev/plugins/play")).toEqual({ same: "acme/kit/plugins/play", sameRepository: ["acme/kit"] });
    expect(await found("https://github.com/acme/kit/tree/main/docs")).toEqual({
      same: undefined,
      sameRepository: ["acme/kit", "acme/kit/plugins/play"],
    });
  });

  it("is not found for another repository, or while the URL is not one yet", async () => {
    const nothing = { same: undefined, sameRepository: [] };

    expect(await found("https://github.com/acme/ki")).toEqual(nothing);
    expect(await found("https://github.com/acme")).toEqual(nothing);
    expect(await found("")).toEqual(nothing);
  });
});

describe("the fields an edit saves", () => {
  const before: EntryFields = {
    url: "https://github.com/acme/kit",
    displayName: "Kit",
    category: "Tool",
    tags: ["mcp", "ui"],
    summary: "A kit",
    description: "Notes\r\n",
  };

  it("are only those that were changed, an emptied one included", () => {
    expect(changedFields(before, { ...before, tags: ["mcp", "ui"] })).toEqual({});
    expect(changedFields(before, { ...before, summary: "", tags: ["mcp"] })).toEqual({ summary: "", tags: ["mcp"] });
    expect(changedFields(before, { ...before, tags: [] })).toEqual({ tags: [] });
  });

  it("leave a change made elsewhere to another field in place", async () => {
    const { vault } = vaultWith({ categories: ["Tool"] });
    const opened = await vault.addEntry(before);

    await vault.editEntry("acme/kit", { tags: ["from-claude"], description: "Longer notes" });
    const saved = await vault.editEntry("acme/kit", changedFields(opened, { ...opened, summary: "Mine" }));

    expect(saved).toMatchObject({ summary: "Mine", tags: ["from-claude"], description: "Longer notes" });
  });
});

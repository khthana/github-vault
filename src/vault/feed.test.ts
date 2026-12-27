import { describe, expect, it } from "vitest";
import { parseRoute } from "./browse";
import { atomFeed, FEED_MAX } from "./feed";
import { entryLike, vaultWith } from "./testVault";

const SITE = "https://example.github.io/vault/";
const idsIn = (feed: string) => [...feed.matchAll(/<entry>\s*<id>([^<]*)<\/id>/g)].map(([, id]) => id);

describe("the Atom feed", () => {
  it("tells of each Entry with its dates, Category, Tags and links to its detail view and repository", async () => {
    const { vault } = vaultWith({ categories: ["AI :: Skills & Plugins"] });
    await vault.addEntry({
      url: "https://github.com/Acme/Kit/tree/main/skills/my%20play",
      displayName: 'เครื่องมือ <Play> & "Co"',
      category: "AI :: Skills & Plugins",
      tags: ["ภาษาไทย", "c#"],
      summary: "ช่วยเขียนโค้ด & อื่น ๆ",
      description: "Not in the feed",
    });

    expect(atomFeed((await vault.buildSnapshot()).listing.entries, SITE)).toBe(`<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>https://example.github.io/vault/</id>
  <title>GitHub Vault</title>
  <subtitle>New Entries</subtitle>
  <author><name>GitHub Vault</name></author>
  <updated>2026-11-26T00:00:00Z</updated>
  <link rel="alternate" type="text/html" href="https://example.github.io/vault/"/>
  <link rel="self" type="application/atom+xml" href="https://example.github.io/vault/feed.xml"/>
  <icon>https://example.github.io/vault/icon.svg</icon>
  <entry>
    <id>https://example.github.io/vault/#/entry/acme/kit/skills/my%20play</id>
    <title>เครื่องมือ &lt;Play&gt; &amp; &quot;Co&quot;</title>
    <published>2026-11-26T00:00:00Z</published>
    <updated>2026-11-26T00:00:00Z</updated>
    <link rel="alternate" type="text/html" href="https://example.github.io/vault/#/entry/Acme/Kit/skills/my%20play"/>
    <link rel="related" type="text/html" href="https://github.com/Acme/Kit/tree/main/skills/my%20play"/>
    <category term="AI :: Skills &amp; Plugins"/>
    <category term="ภาษาไทย"/>
    <category term="c#"/>
    <summary>ช่วยเขียนโค้ด &amp; อื่น ๆ</summary>
  </entry>
</feed>
`);
  });

  it("holds the 50 newest by Added Date, newest first, those of one day by Display Name", () => {
    const day = (n: number) => new Date(Date.UTC(2026, 0, n)).toISOString().slice(0, 10);
    const older = Array.from({ length: 60 }, (_, i) => entryLike(`a/n${i + 1}`, { addedDate: day(i + 1) }));
    const sameDay = [entryLike("z/one", { displayName: "Beta", addedDate: day(60) }), entryLike("y/two", { displayName: "Alpha", addedDate: day(60) })];

    const feed = atomFeed([...sameDay, ...older], SITE);

    expect(FEED_MAX).toBe(50);
    expect(idsIn(feed)).toHaveLength(50);
    expect(idsIn(feed).slice(0, 4).map((id) => id!.split("#/entry/")[1])).toEqual(["y/two", "z/one", "a/n60", "a/n59"]);
    expect(feed).toContain(`<updated>${day(60)}T00:00:00Z</updated>\n  <link`);
  });

  it("gives an Entry the same id in every build while its Repo Slug is the same", () => {
    const entry = entryLike("Acme/Kit", { summary: "Before" });
    const later = entryLike("acme/kit", { summary: "After", displayName: "New name", tags: ["mcp"] });

    expect(idsIn(atomFeed([entry], SITE))).toEqual(idsIn(atomFeed([entryLike("b/two"), later], SITE)).filter((id) => id!.includes("acme")));
    expect(atomFeed([entry], SITE)).toBe(atomFeed([entry], SITE));
  });

  it("links to addresses the site opens as that Entry", () => {
    const [, link] = /<entry>[\s\S]*?rel="alternate" type="text\/html" href="([^"]*)"/.exec(atomFeed([entryLike("Acme/Kit/ชุด")], SITE))!;
    expect(parseRoute(new URL(link!).hash)).toMatchObject({ view: "entry", repoSlug: "Acme/Kit/ชุด" });
  });

  it("links to the repository by its full address, however its URL was typed by hand", () => {
    const linkTo = (url: string) => /rel="related" type="text\/html" href="([^"]*)"/.exec(atomFeed([entryLike("a/one", { url })], SITE))![1];

    expect(linkTo("github.com/a/one")).toBe("https://github.com/a/one");
    expect(linkTo(" https://github.com/a/one/tree/main/ชุด my ")).toBe("https://github.com/a/one/tree/main/%E0%B8%8A%E0%B8%B8%E0%B8%94%20my");
  });

  it("leaves out characters XML can't hold, and a Summary that is empty", () => {
    const feed = atomFeed([entryLike("a/one", { displayName: "A\u0000\u0008\u001b\ufffe\ud800B 🎉\tC", summary: "" })], SITE);

    expect(feed).toContain("<title>AB 🎉\tC</title>");
    expect(feed).not.toContain("<summary>");
  });

  it("still has the date Atom requires when the Vault has no Entries", () => {
    expect(atomFeed([], SITE)).toMatch(/<updated>\d{4}-\d\d-\d\dT00:00:00Z<\/updated>/);
  });
});

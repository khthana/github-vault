/** The Atom feed of new Entries (RFC 4287), made from the Snapshot's listing at deploy time. */
import { browseEntries, DEFAULT_BROWSE, routeHash } from "./browse";
import { readGitHubLink } from "./repoSlug";
import type { ListedEntry } from "./shared";

/** The feed's file name, next to index.html in the published site. */
export const FEED_FILE = "feed.xml";

export const FEED_MAX = 50;

/** `siteUrl` is the published site's absolute address, ending in a slash. */
export function atomFeed(entries: ListedEntry[], siteUrl: string): string {
  const newest = browseEntries(entries, { ...DEFAULT_BROWSE, sort: "newest" }).slice(0, FEED_MAX);
  // Atom requires a date even when there are no Entries to take it from.
  const updated = newest[0]?.entry.addedDate ?? "1970-01-01";
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${xml(siteUrl)}</id>
  <title>GitHub Vault</title>
  <subtitle>New Entries</subtitle>
  <author><name>GitHub Vault</name></author>
  <updated>${midnight(updated)}</updated>
  <link rel="alternate" type="text/html" href="${xml(siteUrl)}"/>
  <link rel="self" type="application/atom+xml" href="${xml(siteUrl + FEED_FILE)}"/>
  <icon>${xml(siteUrl)}icon.svg</icon>
${newest.map(({ entry }) => feedEntry(entry, siteUrl)).join("")}</feed>
`;
}

function feedEntry({ repoSlug, url, displayName, category, tags, summary, addedDate }: ListedEntry, siteUrl: string): string {
  const addressOf = (slug: string) => siteUrl + routeHash({ view: "entry", repoSlug: slug, browse: DEFAULT_BROWSE });
  // The id ignores letter case, as Repo Slugs do: readers take a new id for a new Entry. An Entry holds
  // no date of later edits, so `updated` is the Added Date too.
  // A URL typed by hand may lack its scheme or hold spaces, which is valid data but not a valid link.
  const repositoryUrl = readGitHubLink(url)?.url ?? url;
  return `  <entry>
    <id>${xml(addressOf(repoSlug.toLowerCase()))}</id>
    <title>${xml(displayName)}</title>
    <published>${midnight(addedDate)}</published>
    <updated>${midnight(addedDate)}</updated>
    <link rel="alternate" type="text/html" href="${xml(addressOf(repoSlug))}"/>
    <link rel="related" type="text/html" href="${xml(repositoryUrl)}"/>
${[category, ...tags].map((term) => `    <category term="${xml(term)}"/>\n`).join("")}${summary ? `    <summary>${xml(summary)}</summary>\n` : ""}  </entry>
`;
}

/** Atom wants a time; an Added Date is only a day. */
function midnight(date: string): string {
  return `${date}T00:00:00Z`;
}

/** Text for XML, without the characters XML can't hold even when escaped. */
function xml(text: string): string {
  return text
    .replace(/[^\t\n\r\u{20}-\u{d7ff}\u{e000}-\u{fffd}\u{10000}-\u{10ffff}]/gu, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

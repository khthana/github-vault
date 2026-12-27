/** What the published page says about itself to link previews and feed readers, which need absolute addresses. */
import type { HtmlTagDescriptor } from "vite";
import { FEED_FILE } from "../vault/feed";

/** The site's address from the VAULT_SITE_URL setting, ending in a slash; undefined when it is not set. */
export function siteUrlFrom(setting: string | undefined): string | undefined {
  if (!setting) return undefined;
  if (!/^https?:\/\//.test(setting)) throw new Error(`VAULT_SITE_URL must be a full address starting with https:// or http://, not "${setting}"`);
  return new URL(setting.replace(/\/*$/, "/")).href;
}

export function siteHead(siteUrl: string): HtmlTagDescriptor[] {
  const property = (name: string, content: string) => meta({ property: name, content });
  return [
    property("og:url", siteUrl),
    property("og:image", `${siteUrl}preview.png`),
    property("og:image:width", "1200"),
    property("og:image:height", "630"),
    property("og:image:alt", "GitHub Vault: GitHub repositories worth remembering, with the curator's own notes"),
    meta({ name: "twitter:card", content: "summary_large_image" }),
    { tag: "link", attrs: { rel: "alternate", type: "application/atom+xml", title: "GitHub Vault: new Entries", href: siteUrl + FEED_FILE }, injectTo: "head" },
  ];
}

function meta(attrs: Record<string, string>): HtmlTagDescriptor {
  return { tag: "meta", attrs, injectTo: "head" };
}

import DOMPurify from "dompurify";
import { marked } from "marked";
import { useMemo, type MouseEvent } from "react";

/** Renders curator-written Markdown with HTML sanitised, so no script can run. */
export function Markdown({ source }: { source: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(source, { async: false })), [source]);
  return <div className="markdown" onClick={scrollToInPageAnchor} dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * The URL hash holds the current view, so an in-page link such as `[Install](#install)` would
 * navigate away. Scroll to the element it names instead, if there is one.
 */
function scrollToInPageAnchor(event: MouseEvent<HTMLDivElement>) {
  const href = (event.target as Element).closest("a")?.getAttribute("href");
  if (!href?.startsWith("#")) return;
  event.preventDefault();
  document.getElementById(href.slice(1))?.scrollIntoView();
}

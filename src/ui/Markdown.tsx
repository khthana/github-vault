import DOMPurify from "dompurify";
import { marked } from "marked";
import { useMemo } from "react";

/** Renders curator-written Markdown with HTML sanitised, so no script can run. */
export function Markdown({ source }: { source: string }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(source, { async: false })), [source]);
  return <div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />;
}

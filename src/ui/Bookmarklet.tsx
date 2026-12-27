import { useCallback } from "react";
import { bookmarkletFor } from "../vault/entryForm";

/** Offers the bookmarklet for this editor, to be dragged to the bookmarks bar. */
export function Bookmarklet() {
  // React refuses `javascript:` addresses in `href`, as they usually come from data. This one is our own.
  const offer = useCallback((link: HTMLAnchorElement | null) => link?.setAttribute("href", bookmarkletFor(window.location.origin)), []);
  return (
    <details className="bookmarklet">
      <summary>Add from any GitHub page</summary>
      <p>
        Drag{" "}
        <a ref={offer} className="button" onClick={(e) => e.preventDefault()}>
          Add to GitHub Vault
        </a>{" "}
        to your bookmarks bar. Click it on a repository's page, or on a folder inside one, and this form opens with the URL
        filled in. Nothing is saved until you press Add Entry.
      </p>
      <p className="hint">It opens {window.location.origin}, so the editor has to be running there.</p>
    </details>
  );
}

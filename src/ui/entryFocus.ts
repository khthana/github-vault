/**
 * Giving the focus to an Entry where the page shows it, which also scrolls it into view.
 * Entries are found by Repo Slug, because their elements are replaced as the list changes.
 */
import { sameRepoSlug } from "../vault/repoSlug";

/** The card or detail view of an Entry; both carry `data-repo-slug`. */
function shown(repoSlug: string): HTMLElement | undefined {
  const all = document.querySelectorAll<HTMLElement>("[data-repo-slug]");
  return [...all].find((element) => sameRepoSlug(element.dataset.repoSlug!, repoSlug));
}

/** Returns whether the Entry has a card on the page. */
export function focusCard(repoSlug: string): boolean {
  const link = shown(repoSlug)?.querySelector<HTMLElement>(".card-link");
  link?.focus();
  return link != null;
}

/** Returns whether the Entry is on the page. */
export function focusEditButton(repoSlug: string): boolean {
  const button = shown(repoSlug)?.querySelector<HTMLElement>(".edit-entry");
  button?.focus();
  return button != null;
}

/** The Entry whose card comes after this one's, or before it at the end of the list. */
export function neighbourOf(repoSlug: string): string | undefined {
  const card = shown(repoSlug);
  const neighbour = card?.nextElementSibling ?? card?.previousElementSibling;
  return neighbour instanceof HTMLElement ? neighbour.dataset.repoSlug : undefined;
}

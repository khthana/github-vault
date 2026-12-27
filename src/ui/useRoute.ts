import { useCallback, useEffect, useState } from "react";
import { parseRoute, routeHash, withTagReplaced, type Route } from "../vault/browse";
import { sameRepoSlug } from "../vault/repoSlug";

export interface NavigateOptions {
  /** Update the URL without a new history step (used while typing a search). */
  replace?: boolean;
}

export type Navigate = (route: Route, options?: NavigateOptions) => void;

/**
 * The current view, kept in the URL hash so every view can be bookmarked and shared, and Back works.
 */
export function useRoute(): [Route, Navigate] {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    const follow = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  const navigate = useCallback<Navigate>((next, { replace = false } = {}) => {
    const hash = routeHash(next);
    if (replace) {
      history.replaceState(history.state, "", hash);
      setRoute(next);
    } else {
      window.location.hash = hash; // fires hashchange, which sets the route
    }
  }, []);

  return [route, navigate];
}

/**
 * Keeps an open detail view on its Entry after an edit: to the new Repo Slug after a URL correction
 * (it is the same Entry), or back to the list once the Entry is deleted (`to` undefined).
 */
export function followEntry(from: string, to: string | undefined): void {
  const route = parseRoute(window.location.hash);
  if (route.view !== "entry" || !sameRepoSlug(route.repoSlug, from)) return;
  if (to !== undefined && sameRepoSlug(from, to)) return;
  const next: Route = to === undefined ? { view: "list", browse: route.browse } : { ...route, repoSlug: to };
  window.location.replace(routeHash(next)); // fires hashchange, without leaving the stale view in history
}

/** Keeps a list filtered by a Tag on its Entries once the Tag is renamed, or drops the filter once it is removed (`to` undefined). */
export function followTag(from: string, to: string | undefined): void {
  const route = parseRoute(window.location.hash);
  const browse = withTagReplaced(route.browse, from, to);
  if (browse !== route.browse) window.location.replace(routeHash({ ...route, browse }));
}

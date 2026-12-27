import { useCallback, useEffect, useState } from "react";
import { LISTING_FILE, withDescriptions, type CategoryUsage, type ListedEntry, type SnapshotDescriptions, type SnapshotListing } from "../vault/shared";

/** Whether the Descriptions are there yet; until then, Entries come without them. */
export type DescriptionsState = { state: "loading" } | { state: "ready" } | { state: "failed"; message: string; retry: () => void };

type SnapshotState =
  | { state: "loading" }
  | { state: "failed"; message: string }
  | { state: "ready"; categories: CategoryUsage[]; entries: ListedEntry[]; descriptions: DescriptionsState };

/** Loads the Snapshot: the listing first, to show it at once, then the Descriptions. */
export function useSnapshot(): SnapshotState {
  const [snapshot, setSnapshot] = useState<SnapshotState>({ state: "loading" });

  const load = useCallback(async () => {
    try {
      // Ask whether it changed: a copy the browser kept from before a deploy names a Descriptions file that is gone.
      const { categories, entries, descriptionsFile } = await fetchJson<SnapshotListing>(LISTING_FILE, { cache: "no-cache" });
      setSnapshot({ state: "ready", categories, entries, descriptions: { state: "loading" } });
      const descriptions = await fetchJson<SnapshotDescriptions>(descriptionsFile);
      setSnapshot({ state: "ready", categories, entries: withDescriptions(entries, descriptions), descriptions: { state: "ready" } });
    } catch (e) {
      const { message } = e as Error;
      // A list that is already there stays.
      setSnapshot((shown) => (shown.state === "ready" ? { ...shown, descriptions: { state: "failed", message, retry } } : { state: "failed", message }));
    }

    /** From the listing on: after a deploy it names another Descriptions file. */
    function retry() {
      setSnapshot((shown) => (shown.state === "ready" ? { ...shown, descriptions: { state: "loading" } } : shown));
      void load();
    }
  }, []);

  useEffect(() => void load(), [load]);

  return snapshot;
}

async function fetchJson<T>(file: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}${file}`, options);
  if (!response.ok) throw new Error(`${file}: ${response.status} ${response.statusText}`.trim());
  return response.json() as Promise<T>;
}

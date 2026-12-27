import { useEffect, useState } from "react";
import { SNAPSHOT_FILE, type VaultSnapshot } from "../vault/shared";
import { VaultBrowser } from "./VaultBrowser";

type LoadState = { state: "loading" } | { state: "error"; message: string } | { state: "ready"; snapshot: VaultSnapshot };

/** The public, read-only Vault: reads only the snapshot built at deploy time. */
export function SiteApp() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });

  useEffect(() => {
    // Ask whether it changed: a copy the browser kept from before a deploy may not fit this version of the page.
    fetch(`${import.meta.env.BASE_URL}${SNAPSHOT_FILE}`, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`${SNAPSHOT_FILE}: ${response.status} ${response.statusText}`);
        return response.json() as Promise<VaultSnapshot>;
      })
      .then((snapshot) => setLoad({ state: "ready", snapshot }))
      .catch((e: Error) => setLoad({ state: "error", message: e.message }));
  }, []);

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.snapshot.entries.length} Entries</p>}
      </header>
      {load.state === "loading" && <p className="status">Loading…</p>}
      {load.state === "error" && <p className="status error">Could not load the Vault: {load.message}</p>}
      {load.state === "ready" && <VaultBrowser entries={load.snapshot.entries} categories={load.snapshot.categories} />}
    </main>
  );
}

/** main.tsx imports `App` from "@app"; the site build points that alias here. */
export { SiteApp as App };

import { useSnapshot } from "./useSnapshot";
import { VaultBrowser } from "./VaultBrowser";

/** The public, read-only Vault: reads only the Snapshot built at deploy time. */
export function SiteApp() {
  const snapshot = useSnapshot();

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {snapshot.state === "ready" && <p className="count">{snapshot.entries.length} Entries</p>}
      </header>
      {snapshot.state === "loading" && <p className="status">Loading…</p>}
      {snapshot.state === "failed" && <p className="status error">Could not load the Vault: {snapshot.message}</p>}
      {snapshot.state === "ready" && (
        <VaultBrowser entries={snapshot.entries} categories={snapshot.categories} descriptions={snapshot.descriptions} />
      )}
    </main>
  );
}

/** main.tsx imports `App` from "@app"; the site build points that alias here. */
export { SiteApp as App };

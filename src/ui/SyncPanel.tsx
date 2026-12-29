import { useState } from "react";
import { describeChange, type SyncResult, type UnsyncedChange } from "../vault/shared";
import { api } from "./api";

interface Props {
  changes: UnsyncedChange[];
  /** Called after every Sync attempt, so the editor shows what was pulled. */
  onSynced: () => void;
  onClose: () => void;
}

/** The list of Unsynced Changes and the Sync button. */
export function SyncPanel({ changes, onSynced, onClose }: Props) {
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState<SyncResult | undefined>();

  async function sync() {
    setSyncing(true);
    setResult(undefined);
    try {
      setResult(await api.sync());
    } catch (e) {
      setResult({ status: "failed", message: e instanceof Error ? e.message : String(e) });
    } finally {
      setSyncing(false);
      onSynced();
    }
  }

  return (
    <section className="panel" aria-label="Unsynced Changes">
      <div className="masthead">
        <h2>Unsynced Changes</h2>
        <button type="button" className="secondary push-right" onClick={onClose}>
          Done
        </button>
      </div>

      {changes.length === 0 ? (
        <p className="hint">Nothing to publish. Sync still pulls changes made elsewhere.</p>
      ) : (
        <ul className="change-list">
          {changes.map((change) => {
            const line = describeChange(change);
            return <li key={line}>{line}</li>;
          })}
        </ul>
      )}

      {result && <SyncOutcome result={result} />}

      <div className="actions">
        <button type="button" onClick={() => void sync()} disabled={syncing}>
          {syncing ? "Syncing…" : "Sync"}
        </button>
      </div>
    </section>
  );
}

function SyncOutcome({ result }: { result: SyncResult }) {
  if (result.status === "synced") {
    return (
      <div role="status">
        <p className="success">
          Synced: published {result.published} {result.published === 1 ? "change" : "changes"}; pulled{" "}
          {result.pulled} changed {result.pulled === 1 ? "file" : "files"}.
        </p>
        {result.warning && <p className="error">{result.warning}</p>}
      </div>
    );
  }
  return (
    <div className="error sync-error" role="alert">
      <strong>{SYNC_PROBLEM[result.status]}</strong>
      <pre>{result.message}</pre>
      {result.status === "conflict" && (
        <ul>
          {result.files.map((file) => (
            <li key={file}>{file}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const SYNC_PROBLEM: Record<Exclude<SyncResult["status"], "synced">, string> = {
  conflict: "Sync stopped: the same Entry changed in two places",
  "not-approved": "Sync stopped: there are changes you did not approve",
  "no-remote": "Sync stopped: no GitHub repository",
  "auth-failed": "Sync stopped: GitHub login failed",
  "network-failed": "Sync stopped: GitHub unreachable",
  failed: "Sync failed",
};

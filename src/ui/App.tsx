import { useCallback, useEffect, useMemo, useRef, useState, type Ref } from "react";
import { urlToAdd } from "../vault/entryForm";
import type { CategoryUsage, Entry, EntryWithFacts, UnsyncedChange } from "../vault/shared";
import { sameRepoSlug } from "../vault/repoSlug";
import { tagsInUse } from "../vault/tags";
import { api } from "./api";
import { CategoryManager } from "./CategoryManager";
import { EntryActions } from "./EntryActions";
import { focusEditButton, neighbourOf } from "./entryFocus";
import { EntryForm } from "./EntryForm";
import { SyncPanel } from "./SyncPanel";
import { TagManager } from "./TagManager";
import { followEntry } from "./useRoute";
import { VaultBrowser } from "./VaultBrowser";

type LoadState =
  | { state: "loading" }
  | { state: "error"; message: string }
  /** `problem`: why the last reload failed; what was loaded before it stays. */
  | { state: "ready"; entries: EntryWithFacts[]; categories: CategoryUsage[]; problem?: string };

/** The panel open above the cards: none, the add form, the edit form for one Entry, Categories, Tags, or Sync. */
type Panel =
  | { kind: "none" }
  | { kind: "add"; url: string }
  | { kind: "edit"; entry: Entry }
  | { kind: "categories" }
  | { kind: "tags" }
  | { kind: "sync" };

/** Unsynced Changes, or why they can't be read (e.g. the folder is not a git repository). */
type UnsyncedState = { changes: UnsyncedChange[] } | { problem: string };

export function App() {
  const [load, setLoad] = useState<LoadState>({ state: "loading" });
  const [panel, setPanel] = useState<Panel>(() => panelFromLink() ?? { kind: "none" });
  const [unsynced, setUnsynced] = useState<UnsyncedState>({ changes: [] });
  const editHeading = useRef<HTMLHeadingElement>(null);
  /**
   * The Entry to go back to once the edit form is closed and, after a change, once `load` is no longer the one `before`
   * it; `orTo` if the change took it out of the list.
   */
  const returnTo = useRef<{ repoSlug: string; before?: LoadState; orTo?: string }>(undefined);

  const reloads = useRef(0);

  const reload = useCallback(() => {
    // Reloads can overlap, and an older answer must not replace a newer one.
    const reloadNumber = ++reloads.current;
    const ifNewest = (show: () => void) => {
      if (reloadNumber === reloads.current) show();
    };
    Promise.all([api.listEntries(), api.listCategories()])
      .then(([entries, categories]) =>
        ifNewest(() => setLoad((shown) => ({ state: "ready", entries: keepingUnchanged(entries, shown), categories }))),
      )
      .catch((e: Error) =>
        ifNewest(() =>
          // An open form is part of what is shown, so what was loaded stays.
          setLoad((shown) => (shown.state === "ready" ? { ...shown, problem: e.message } : { state: "error", message: e.message })),
        ),
      );
    // Browsing and editing still work when git can't be read; only Sync is unavailable.
    api
      .unsyncedChanges()
      .then((changes) => ifNewest(() => setUnsynced({ changes })))
      .catch((e: Error) => ifNewest(() => setUnsynced({ problem: e.message })));
  }, []);

  useEffect(reload, [reload]);

  // Claude Code, or a hand edit, may have changed the Vault while the curator was elsewhere.
  useEffect(() => {
    window.addEventListener("focus", reload);
    return () => window.removeEventListener("focus", reload);
  }, [reload]);

  useEffect(() => {
    forgetAddLink();
    const followLink = () => {
      const linked = panelFromLink();
      if (!linked) return;
      forgetAddLink();
      // A form that is open already may hold unsaved work, so a link doesn't replace it.
      setPanel((open) => (open.kind === "add" || open.kind === "edit" ? open : linked));
    };
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);

  // The edit form opens above the cards, perhaps far from the button pressed.
  useEffect(() => {
    if (panel.kind === "edit") editHeading.current?.focus();
  }, [panel]);

  useEffect(() => {
    if (!returnTo.current || returnTo.current.before === load) return;
    // Someone who has gone on to something else in the meantime stays there.
    const { repoSlug, orTo } = returnTo.current;
    if (document.activeElement === document.body && !focusEditButton(repoSlug) && orTo !== undefined) focusEditButton(orTo);
    returnTo.current = undefined;
  }, [panel, load]);

  /** Closes the form after a change; `next` is the Entry to go back to. */
  const closeAndReload = (next: string | undefined) => {
    returnTo.current = next === undefined ? undefined : { repoSlug: next, before: load };
    setPanel({ kind: "none" });
    reload();
  };

  /** After a corrected URL, which leaves any open panel as it is. */
  const followCorrection = (from: string, corrected: Entry) => {
    const { repoSlug } = corrected;
    returnTo.current = { repoSlug, before: load, orTo: neighbourOf(from) };
    followEntry(from, repoSlug);
    // Shown at once: until the reload, its buttons would be for an Entry that is gone.
    const correct = (entry: EntryWithFacts) =>
      sameRepoSlug(entry.repoSlug, from) ? { ...corrected, gitHubFacts: entry.gitHubFacts } : entry;
    setLoad((shown) => (shown.state === "ready" ? { ...shown, entries: shown.entries.map(correct) } : shown));
    reload();
  };

  const cancel = () => {
    returnTo.current = panel.kind === "edit" ? { repoSlug: panel.entry.repoSlug } : undefined;
    setPanel({ kind: "none" });
  };

  return (
    <main className="page">
      <header className="masthead">
        <h1>GitHub Vault</h1>
        {load.state === "ready" && <p className="count">{load.entries.length} Entries</p>}
        {load.state === "ready" && panel.kind === "none" && (
          <span className="push-right row-actions">
            <UnsyncedIndicator unsynced={unsynced} onOpen={() => setPanel({ kind: "sync" })} />
            <button className="secondary" onClick={() => setPanel({ kind: "categories" })}>
              Categories
            </button>
            <button className="secondary" onClick={() => setPanel({ kind: "tags" })}>
              Tags
            </button>
            <button onClick={() => setPanel({ kind: "add", url: "" })}>Add Entry</button>
          </span>
        )}
      </header>
      {load.state === "ready" && load.problem !== undefined && (
        <p className="error" role="alert">
          Could not reload the Vault, so this may be out of date: {load.problem}
        </p>
      )}
      <VaultView
        load={load}
        panel={panel}
        editHeading={editHeading}
        onEdit={(entry) => setPanel({ kind: "edit", entry })}
        onDone={closeAndReload}
        onCancel={cancel}
        onChanged={reload}
        onCorrected={followCorrection}
        unsyncedChanges={"changes" in unsynced ? unsynced.changes : []}
      />
    </main>
  );
}

/** The add form, if the page's address is a link to it. */
function panelFromLink(): Panel | undefined {
  const url = urlToAdd(window.location.hash);
  return url === undefined ? undefined : { kind: "add", url };
}

/** Once the form is open the link has done its work; left in the address, Back or a page reload would open the form again. */
function forgetAddLink(): void {
  if (panelFromLink()) history.replaceState(history.state, "", "#/");
}

/** The Entries just read, but the same objects for those that didn't change: what was worked out for them is kept by object. */
function keepingUnchanged(entries: EntryWithFacts[], shown: LoadState): EntryWithFacts[] {
  if (shown.state !== "ready") return entries;
  const before = new Map(shown.entries.map((entry) => [entry.repoSlug, entry]));
  return entries.map((entry) => {
    const known = before.get(entry.repoSlug);
    return known && JSON.stringify(known) === JSON.stringify(entry) ? known : entry;
  });
}

function VaultView({
  load,
  panel,
  editHeading,
  onEdit,
  onDone,
  onCancel,
  onChanged,
  onCorrected,
  unsyncedChanges,
}: {
  load: LoadState;
  panel: Panel;
  editHeading: Ref<HTMLHeadingElement>;
  onEdit: (entry: Entry) => void;
  onDone: (next: string | undefined) => void;
  onCancel: () => void;
  onChanged: () => void;
  onCorrected: (from: string, corrected: Entry) => void;
  unsyncedChanges: UnsyncedChange[];
}) {
  const tags = useMemo(() => (load.state === "ready" ? tagsInUse(load.entries) : []), [load]);
  switch (load.state) {
    case "loading":
      return <p className="status">Loading…</p>;
    case "error":
      return <p className="status error">Could not load the Vault: {load.message}</p>;
    case "ready":
      return (
        <>
          {panel.kind === "sync" && <SyncPanel changes={unsyncedChanges} onSynced={onChanged} onClose={onCancel} />}
          {panel.kind === "categories" && (
            <CategoryManager categories={load.categories} onChanged={onChanged} onClose={onCancel} />
          )}
          {panel.kind === "tags" && <TagManager tags={tags} onChanged={onChanged} onClose={onCancel} />}
          {(panel.kind === "add" || panel.kind === "edit") && (
            <EntryForm
              // A fresh form per Entry, so switching Entries resets the fields.
              key={panel.kind === "edit" ? panel.entry.repoSlug.toLowerCase() : "add"}
              categories={load.categories.map((category) => category.name)}
              entries={load.entries}
              entry={panel.kind === "edit" ? panel.entry : undefined}
              url={panel.kind === "add" ? panel.url : undefined}
              heading={editHeading}
              onSaved={(saved) => {
                if (panel.kind === "edit") followEntry(panel.entry.repoSlug, saved.repoSlug);
                onDone(panel.kind === "edit" ? saved.repoSlug : undefined);
              }}
              onDeleted={() => {
                if (panel.kind !== "edit") return;
                const next = neighbourOf(panel.entry.repoSlug);
                followEntry(panel.entry.repoSlug, undefined);
                onDone(next);
              }}
              onCancel={onCancel}
            />
          )}
          <VaultBrowser
            entries={load.entries}
            categories={load.categories}
            actions={(entry) => (
              <EntryActions
                key={entry.repoSlug}
                entry={entry}
                entries={load.entries}
                editing={panel.kind === "edit" && sameRepoSlug(panel.entry.repoSlug, entry.repoSlug)}
                onEdit={() => onEdit(entry)}
                onCorrected={(corrected) => onCorrected(entry.repoSlug, corrected)}
              />
            )}
          />
        </>
      );
  }
}

function UnsyncedIndicator({ unsynced, onOpen }: { unsynced: UnsyncedState; onOpen: () => void }) {
  if ("problem" in unsynced) {
    return (
      <span className="hint error" title={unsynced.problem}>
        Sync unavailable
      </span>
    );
  }
  const count = unsynced.changes.length;
  return (
    <button className={count > 0 ? "unsynced" : "secondary"} onClick={onOpen}>
      {count === 0 ? "Synced" : `${count} Unsynced ${count === 1 ? "Change" : "Changes"}`}
    </button>
  );
}

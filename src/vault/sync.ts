/**
 * Unsynced Changes and Sync (ADR-0001). Shells out to the system `git` and relies on the
 * curator's own credentials; only Vault data paths are ever staged or committed.
 */
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  CATEGORIES_FILE,
  DATA_PATHS,
  isDataPath,
  parseCategories,
  parseEntry,
  repoSlugFromEntryPath,
} from "./dataFiles";
import { sameRepoSlug } from "./repoSlug";
import { describeChange, type SyncResult, type UnsyncedChange } from "./shared";

/** git's well-known empty tree: the base when nothing has been published yet. */
const EMPTY_TREE = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
/** Up to this many changes are all named in the commit subject… */
const MAX_CHANGES_IN_SHORT_SUBJECT = 5;
/** …beyond it, the subject names this many and the body lists every change. */
const CHANGES_NAMED_IN_LONG_SUBJECT = 3;

/** `git diff --name-status` letters, as Vault actions; anything else (M, T) is an edit. */
const ENTRY_ACTION: Record<string, "add" | "delete"> = { A: "add", D: "delete" };

interface GitOutput {
  ok: boolean;
  stdout: string;
  stderr: string;
}

/** A changed data file and what the change means for the Vault. */
interface FileChange {
  path: string;
  changes: UnsyncedChange[];
}

/** Where Sync publishes to. */
interface Upstream {
  remote: string;
  branch: string;
}

/** A Sync that cannot go on; carries the result to report. */
class SyncStop extends Error {
  constructor(readonly result: SyncResult) {
    super(result.status);
  }
}

export function openSync(dir: string) {
  /** Runs git; `input` is written to its stdin (used for long path lists). */
  function git(args: string[], input?: string): Promise<GitOutput> {
    return new Promise((resolve) => {
      const child = execFile(
        "git",
        ["-c", "core.quotepath=false", ...args],
        {
          cwd: dir,
          maxBuffer: 64 * 1024 * 1024,
          env: {
            ...process.env,
            // Never wait for a password prompt nobody can see; fail with a message instead.
            GIT_TERMINAL_PROMPT: "0",
            // English messages, so failures can be told apart.
            LC_ALL: "C",
          },
        },
        (error, stdout, stderr) => resolve({ ok: !error, stdout, stderr }),
      );
      // git may exit without reading its stdin, which breaks the pipe. That is not a failure in
      // itself, and an unhandled one would end the process; git's exit code says how it went.
      child.stdin?.on("error", () => {});
      child.stdin?.end(input);
    });
  }

  async function gitOrThrow(args: string[], input?: string): Promise<string> {
    const result = await git(args, input);
    if (!result.ok) throw new Error(`git ${args[0]} failed: ${result.stderr.trim()}`);
    return result.stdout;
  }

  async function resolveCommit(ref: string): Promise<string | undefined> {
    const result = await git(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`]);
    return result.ok ? result.stdout.trim() : undefined;
  }

  /** The current branch's configured upstream, else `origin` (or the only remote) and the same branch name. */
  async function findUpstream(): Promise<Upstream | undefined> {
    const remotes = (await gitOrThrow(["remote"])).split("\n").filter(Boolean);
    const fallbackRemote = remotes.includes("origin") ? "origin" : remotes[0];
    const branch = await git(["symbolic-ref", "--quiet", "--short", "HEAD"]);
    if (!fallbackRemote || !branch.ok) return undefined;
    const configured = await git(["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{upstream}"]);
    const [remote, ...branchParts] = configured.ok ? configured.stdout.trim().split("/") : [];
    if (remote && remotes.includes(remote) && branchParts.length > 0) return { remote, branch: branchParts.join("/") };
    return { remote: fallbackRemote, branch: branch.stdout.trim() };
  }

  /**
   * The last Vault state shared with GitHub: where this machine's history and GitHub's last-seen
   * history meet. Using the meeting point, not GitHub's tip, keeps changes fetched from GitHub but
   * not yet pulled (e.g. after a conflict) from showing as local changes.
   */
  async function lastShared(): Promise<string> {
    const upstream = await findUpstream();
    const remoteTip = upstream && (await resolveCommit(`refs/remotes/${upstream.remote}/${upstream.branch}`));
    if (!remoteTip) return EMPTY_TREE;
    const meeting = await git(["merge-base", "HEAD", remoteTip]);
    return meeting.ok ? meeting.stdout.trim() : EMPTY_TREE;
  }

  async function fileAt(base: string, path: string): Promise<string | undefined> {
    if (base === EMPTY_TREE) return undefined;
    const result = await git(["show", `${base}:${path}`]);
    return result.ok ? result.stdout : undefined;
  }

  async function workingFile(path: string): Promise<string | undefined> {
    try {
      return await readFile(join(dir, path), "utf8");
    } catch {
      return undefined;
    }
  }

  /** Data files that differ between `base` and the working tree, including new untracked ones. */
  async function changedFilesSince(base: string): Promise<{ path: string; status: string }[]> {
    const tracked = nulSeparated(
      await gitOrThrow(["diff", "--name-status", "-z", "--no-renames", base, "--", ...DATA_PATHS]),
    );
    const files: { path: string; status: string }[] = [];
    for (let i = 0; i + 1 < tracked.length; i += 2) files.push({ status: tracked[i]!, path: tracked[i + 1]! });
    const untracked = nulSeparated(
      await gitOrThrow(["ls-files", "-z", "--others", "--exclude-standard", "--", ...DATA_PATHS]),
    );
    for (const path of untracked) files.push({ status: "A", path });
    return files.filter(({ path }) => isDataPath(path));
  }

  async function describeEntryFile(base: string, path: string, status: string): Promise<UnsyncedChange[]> {
    const action = ENTRY_ACTION[status] ?? "edit";
    const text = action === "delete" ? await fileAt(base, path) : await workingFile(path);
    let repoSlug = repoSlugFromEntryPath(path);
    try {
      if (text !== undefined) repoSlug = parseEntry(path.slice(path.indexOf("/") + 1), text).entry.repoSlug;
    } catch {
      // A hand edit broke the file; its name still identifies the Entry.
    }
    return [{ kind: "entry", action, repoSlug }];
  }

  async function describeCategoryFile(base: string): Promise<UnsyncedChange[]> {
    const before = readNames(await fileAt(base, CATEGORIES_FILE));
    const after = readNames(await workingFile(CATEGORIES_FILE));
    if (!before || !after) return [{ kind: "category-list" }];
    const changes: UnsyncedChange[] = [
      ...after.filter((name) => !before.includes(name)).map((name) => ({ kind: "category", action: "add", name }) as const),
      ...before.filter((name) => !after.includes(name)).map((name) => ({ kind: "category", action: "remove", name }) as const),
    ];
    return changes.length > 0 ? changes : [{ kind: "category-list" }];
  }

  async function fileChangesSince(base: string): Promise<FileChange[]> {
    const files = await changedFilesSince(base);
    return Promise.all(
      files.map(async ({ path, status }) => ({
        path,
        changes:
          path === CATEGORIES_FILE ? await describeCategoryFile(base) : await describeEntryFile(base, path, status),
      })),
    );
  }

  async function unsyncedChanges(): Promise<UnsyncedChange[]> {
    return inReadingOrder((await fileChangesSince(await lastShared())).flatMap((file) => file.changes));
  }

  /** Files outside the Vault's data in commits GitHub doesn't have yet: a push publishes those too. */
  async function otherFilesToPush(): Promise<string[]> {
    if (!(await resolveCommit("HEAD"))) return [];
    const base = await lastShared();
    const unpushed = base === EMPTY_TREE ? ["HEAD"] : [`${base}..HEAD`];
    const files = nulSeparated(await gitOrThrow(["log", "--format=", "--name-only", "-z", ...unpushed]));
    return [...new Set(files)].filter((path) => !isDataPath(path));
  }

  /** Stops unless the Entries in `approved` (Repo Slugs) are all that a Sync would publish. */
  async function stopUnlessApproved(approved: string[]): Promise<void> {
    const others = (await unsyncedChanges()).filter(
      (change) => change.kind !== "entry" || !approved.some((slug) => sameRepoSlug(slug, change.repoSlug)),
    );
    const lines = [...others.map(describeChange), ...(await otherFilesToPush()).map((path) => `Commit with ${path}`)];
    if (lines.length === 0) return;
    throw new SyncStop({
      status: "not-approved",
      message: `Nothing was published, because a Sync publishes everything and this is not among the approved Entries: ${lines.join("; ")}.`,
    });
  }

  /** Commits the data files changed since the last commit, and nothing else. */
  async function commitDataChanges(): Promise<void> {
    const files = await fileChangesSince((await resolveCommit("HEAD")) ?? EMPTY_TREE);
    if (files.length === 0) return;
    // Paths go through stdin: a first Sync of hundreds of Entries would overflow the command line.
    const pathList = files.map((file) => file.path).join("\0");
    const pathsFromStdin = ["--pathspec-from-file=-", "--pathspec-file-nul"];
    await gitOrThrow(["add", "-A", ...pathsFromStdin], pathList);
    const lines = inReadingOrder(files.flatMap((file) => file.changes)).map(describeChange);
    const paragraphs =
      lines.length <= MAX_CHANGES_IN_SHORT_SUBJECT
        ? [lines.join("; ")]
        : [
            `${lines.slice(0, CHANGES_NAMED_IN_LONG_SUBJECT).join("; ")}; and ${lines.length - CHANGES_NAMED_IN_LONG_SUBJECT} more`,
            lines.join("\n"),
          ];
    await gitOrThrow(["commit", "-q", ...paragraphs.flatMap((p) => ["-m", p]), "--only", ...pathsFromStdin], pathList);
  }

  async function rebaseInProgress(): Promise<boolean> {
    for (const marker of ["rebase-merge", "rebase-apply"]) {
      const path = (await git(["rev-parse", "--git-path", marker])).stdout.trim();
      if (path && existsSync(join(dir, path))) return true;
    }
    return false;
  }

  /** Checks Sync can start, and reaches GitHub before anything is committed. */
  async function prepare(): Promise<{ upstream: Upstream; remoteHasBranch: boolean }> {
    if (!(await git(["rev-parse", "--is-inside-work-tree"])).ok) {
      throw new SyncStop({
        status: "no-remote",
        message:
          "This folder is not a git repository yet. Create the Vault's GitHub repository and connect this folder to it, then Sync again.",
      });
    }
    if (await rebaseInProgress()) {
      throw new SyncStop({
        status: "failed",
        message: "A git rebase is in progress. Finish or abort it (git rebase --abort), then Sync again.",
      });
    }
    const upstream = await findUpstream();
    if (!upstream) {
      const detached = !(await git(["symbolic-ref", "--quiet", "HEAD"])).ok;
      throw new SyncStop(
        detached
          ? { status: "failed", message: "No branch is checked out (detached HEAD). Check out the Vault's branch, then Sync again." }
          : { status: "no-remote", message: "This Vault has no GitHub remote yet. Add one (git remote add origin <url>), then Sync again." },
      );
    }
    const probe = await git(["ls-remote", "--heads", upstream.remote, upstream.branch]);
    if (!probe.ok) throw new SyncStop(failure(probe.stderr));
    return { upstream, remoteHasBranch: probe.stdout.trim() !== "" };
  }

  /** Pulls with rebase; returns how many data files changed, and a warning if other local work needs attention. */
  async function pull({ remote, branch }: Upstream): Promise<{ pulled: number; warning?: string }> {
    const before = (await resolveCommit("HEAD")) ?? EMPTY_TREE;
    const result = await git(["pull", "--rebase", "--autostash", remote, branch]);
    if (!result.ok) {
      const conflicted = nulSeparated((await git(["diff", "--name-only", "-z", "--diff-filter=U"])).stdout);
      if (await rebaseInProgress()) await git(["rebase", "--abort"]);
      if (conflicted.length > 0) {
        throw new SyncStop({
          status: "conflict",
          files: conflicted,
          message:
            `Changed both here and on GitHub: ${conflicted.join(", ")}. Your edits are kept in a local commit; ` +
            "combine the two versions with git (git pull --rebase --autostash), then Sync again.",
        });
      }
      throw new SyncStop(failure(result.stderr));
    }
    const pulled = nulSeparated(
      await gitOrThrow(["diff", "--name-only", "-z", before, "HEAD", "--", ...DATA_PATHS]),
    ).filter(isDataPath).length;
    const stashTrouble = /autostash resulted in conflicts|changes are safe in the stash/i.test(result.stdout + result.stderr);
    if (!stashTrouble) return { pulled };
    return {
      pulled,
      warning:
        "Your other (non-Vault) uncommitted work could not be put back automatically. It is safe in git stash; restore it with git stash pop.",
    };
  }

  async function sync(approved?: string[]): Promise<SyncResult> {
    try {
      const { upstream, remoteHasBranch } = await prepare();
      if (approved) await stopUnlessApproved(approved);
      await commitDataChanges();
      const { pulled, warning } = remoteHasBranch ? await pull(upstream) : { pulled: 0, warning: undefined };
      const published = (await unsyncedChanges()).length;
      const push = await git(["push", "-u", upstream.remote, `HEAD:refs/heads/${upstream.branch}`]);
      if (!push.ok) return failure(push.stderr);
      return warning ? { status: "synced", published, pulled, warning } : { status: "synced", published, pulled };
    } catch (e) {
      if (e instanceof SyncStop) return e.result;
      return { status: "failed", message: `Sync failed: ${(e as Error).message}` };
    }
  }

  let last: Promise<unknown> = Promise.resolve();
  /** Waits for the work before it: two git commands at once can fail on git's lock, and half a Sync is not worth reading. */
  function inTurn<T>(work: () => Promise<T>): Promise<T> {
    const result = last.then(work);
    last = result.catch(() => {});
    return result;
  }

  return {
    unsyncedChanges: () => inTurn(unsyncedChanges),
    /** With `approved` (Repo Slugs), publishes only if there is nothing to publish besides those Entries. */
    sync: ({ approved }: { approved?: string[] } = {}) => inTurn(() => sync(approved)),
  };
}

function nulSeparated(output: string): string[] {
  return output.split("\0").filter(Boolean);
}

function readNames(text: string | undefined): string[] | undefined {
  if (text === undefined) return [];
  try {
    return parseCategories(text);
  } catch {
    return undefined;
  }
}

/** Added, edited, then deleted Entries, then Category changes; alphabetical within each group. */
function inReadingOrder(changes: UnsyncedChange[]): UnsyncedChange[] {
  const rank = (change: UnsyncedChange): number => {
    switch (change.kind) {
      case "entry":
        return ["add", "edit", "delete"].indexOf(change.action);
      case "category":
        return 3 + ["add", "remove"].indexOf(change.action);
      case "category-list":
        return 5;
    }
  };
  return [...changes].sort((a, b) => rank(a) - rank(b) || describeChange(a).localeCompare(describeChange(b)));
}

/** Turns git's complaint into one of the Sync outcomes the curator can act on. */
function failure(stderr: string): SyncResult {
  const detail = stderr.trim().split("\n").slice(-3).join("\n");
  const says = (pattern: RegExp) => pattern.test(stderr);
  if (
    says(/Authentication failed|could not read (Username|Password)|terminal prompts disabled|Invalid username or password/i) ||
    says(/Permission denied \(publickey|returned error: 403/i)
  ) {
    return {
      status: "auth-failed",
      message: `GitHub did not accept your login. Sign in for git (e.g. gh auth login), then Sync again.\n${detail}`,
    };
  }
  if (says(/does not appear to be a git repository|Repository not found|repository '.*' not found|returned error: 404/i)) {
    return { status: "no-remote", message: `The Vault's GitHub repository could not be found. Check git remote -v.\n${detail}` };
  }
  if (says(/Could not resolve host|Failed to connect|Connection (refused|timed out|reset)|Network is unreachable|timed out|unable to access/i)) {
    return { status: "network-failed", message: `Could not reach GitHub. Check the internet connection, then Sync again.\n${detail}` };
  }
  if (says(/\[rejected\]|non-fast-forward|fetch first/i)) {
    return { status: "failed", message: `GitHub changed while syncing. Sync again.\n${detail}` };
  }
  return { status: "failed", message: `Sync failed:\n${detail}` };
}

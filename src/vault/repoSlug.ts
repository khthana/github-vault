/**
 * Repo Slug rules (see CONTEXT.md): `owner/repo`, optionally followed by a folder inside the
 * repository, compared case-insensitively.
 */

import type { GitHubFolder } from "./github";

export interface GitHubLink {
  /** `owner/repo[/folder…]` in the casing the curator pasted. */
  repoSlug: string;
  /** The pasted link cleaned up: https, no `www.`, `.git`, query, fragment or unrelated sub-page. */
  url: string;
  /** The folder inside the repository, when the link is to one. */
  folder?: GitHubFolder;
}

const OWNER = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const REPO = /^[A-Za-z0-9._-]{1,100}$/;
/** github.com top-level pages that look like `/<owner>/<repo>` but are not repositories. */
const RESERVED_OWNERS = new Set([
  "about", "apps", "codespaces", "collections", "enterprise", "enterprises", "explore", "features", "issues",
  "login", "marketplace", "notifications", "organizations", "orgs", "pulls", "search", "settings", "sponsors",
  "stars", "topics", "trending", "users",
]);

/**
 * Reads a pasted GitHub link. `/tree/<branch>/…` keeps the folder; `/blob/<branch>/…` keeps the
 * file's containing folder; any other sub-page (issues, pulls, …) means the whole repository.
 * Branch names are taken to be a single path segment. Returns undefined for anything that is not
 * a github.com repository link.
 */
export function readGitHubLink(pasted: string): GitHubLink | undefined {
  const text = pasted.trim();
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return undefined;
  }
  if (!/^https?:$/.test(parsed.protocol) || parsed.port || parsed.username || parsed.password) return undefined;
  if (!/^(www\.)?github\.com$/i.test(parsed.hostname)) return undefined;

  let segments: string[];
  try {
    segments = parsed.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return undefined;
  }

  const [owner, rawRepo, marker, branch, ...rest] = segments;
  const repo = rawRepo?.replace(/\.git$/i, "");
  if (!owner || !repo || !OWNER.test(owner) || !REPO.test(repo) || RESERVED_OWNERS.has(owner.toLowerCase())) {
    return undefined;
  }
  if (rest.some((part) => part.includes("/"))) return undefined;

  const folder = branch === undefined ? [] : marker === "tree" ? rest : marker === "blob" ? rest.slice(0, -1) : [];
  const repoSlug = [owner, repo, ...folder].join("/");
  const inRepo = folder.length > 0 ? { path: folder.join("/"), branch: branch! } : undefined;
  return { repoSlug, url: gitHubUrl(`${owner}/${repo}`, inRepo), ...(inRepo ? { folder: inRepo } : {}) };
}

/** The URL of a repository (`owner/repo`), or of a folder in it. */
export function gitHubUrl(repository: string, folder?: GitHubFolder): string {
  const path = folder ? ["tree", folder.branch, ...folder.path.split("/")].map((part) => `/${encodeURIComponent(part)}`).join("") : "";
  return `https://github.com/${repository}${path}`;
}

/** The Repo Slug meant by a Repo Slug or a GitHub link, as someone may type or paste it. */
export function repoSlugFrom(typed: string): string {
  return readGitHubLink(typed)?.repoSlug ?? typed.trim().replace(/\/+$/, "");
}

export function sameRepoSlug(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

/** The `owner/repo` part of a Repo Slug, without any in-repo folder. */
export function repositoryOf(repoSlug: string): string {
  return repoSlug.split("/").slice(0, 2).join("/");
}

/** Whether two Repo Slugs are of one repository, whatever folder of it each is for. */
export function sameRepository(a: string, b: string): boolean {
  return sameRepoSlug(repositoryOf(a), repositoryOf(b));
}

/** The repository's own name (the `repo` in `owner/repo`). */
export function repositoryNameOf(repoSlug: string): string {
  return repoSlug.split("/")[1]!;
}

/** The Entry file name for a Repo Slug: lowercased, `/` → `__`. */
export function entryFileNameOf(repoSlug: string): string {
  return `${repoSlug.toLowerCase().replaceAll("/", "__")}.md`;
}

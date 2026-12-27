/** Upstream Status: what became of an Entry's repository on GitHub, worked out from its GitHub Facts. Browser-safe. */
import { gitHubUrl, readGitHubLink, repositoryOf, sameRepoSlug } from "./repoSlug";
import type { ListedEntry } from "./shared";

export type UpstreamStatus = "missing" | "renamed" | "archived" | "active";

/** When several apply, the first in that order; undefined for an Entry not checked yet. */
export function upstreamStatus({ repoSlug, gitHubFacts }: Pick<ListedEntry, "repoSlug" | "gitHubFacts">): UpstreamStatus | undefined {
  if (!gitHubFacts) return undefined;
  const { notFound, fullName, archived } = gitHubFacts;
  if (notFound) return "missing";
  if (fullName !== undefined && !sameRepoSlug(fullName, repositoryOf(repoSlug))) return "renamed";
  return archived ? "archived" : "active";
}

export function needsAttention(entry: ListedEntry): boolean {
  const status = upstreamStatus(entry);
  return status !== undefined && status !== "active";
}

/** The URL of a renamed Entry with the repository's current name, the folder kept; undefined for any other Entry. */
export function correctedUrl(entry: ListedEntry): string | undefined {
  const name = entry.gitHubFacts?.fullName;
  if (upstreamStatus(entry) !== "renamed" || name === undefined) return undefined;
  return gitHubUrl(name, readGitHubLink(entry.url)?.folder);
}

/**
 * Fetches a repository's GitHub "About" text via the unauthenticated REST API
 * (60 requests/hour). Returns undefined for anything other than a usable answer.
 */
export async function lookupGitHubAbout(ownerAndRepo: string): Promise<string | undefined> {
  const response = await fetch(`https://api.github.com/repos/${ownerAndRepo}`, {
    headers: { accept: "application/vnd.github+json", "user-agent": "github-vault" },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return undefined;
  const body = (await response.json()) as { description?: string | null };
  return body.description ?? undefined;
}

/** What the Vault asks GitHub, through its REST API. */
import { VaultError } from "./vault";

/**
 * Where the Vault gets facts from GitHub. `undefined` means GitHub says it does not exist (a private
 * repository looks the same); when it could not be found out, a VaultError says why.
 */
export interface GitHubSource {
  repository(name: string): Promise<GitHubRepository | undefined>;
  /** The README GitHub shows for the repository, or for one folder in it. */
  readme(name: string, folder?: GitHubFolder): Promise<GitHubFile | undefined>;
  file(name: string, folder: GitHubFolder, fileName: string): Promise<GitHubFile | undefined>;
}

export interface GitHubRepository {
  /** `owner/repo` today; differs from the name asked for after a rename. */
  name: string;
  /** The "About" text; blank when there is none. */
  about: string;
  topics: string[];
}

export interface GitHubFolder {
  path: string;
  branch: string;
}

export interface GitHubFile {
  path: string;
  text: string;
}

export interface GitHubOptions {
  /** Raises GitHub's limit from 60 requests an hour to 5,000. */
  token?: string | undefined;
  fetch?: typeof fetch;
}

const API = "https://api.github.com";

export function openGitHub(options: GitHubOptions = {}): GitHubSource {
  const request = options.fetch ?? fetch;
  const token = options.token?.trim() || undefined;

  /** Errors are worded here and never passed on: one from `fetch` can quote the token. */
  async function get(path: string, accept: string): Promise<Response | undefined> {
    let response: Response;
    try {
      response = await request(`${API}/repos/${path}`, {
        headers: {
          accept,
          "user-agent": "github-vault",
          ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      throw new VaultError("github-unavailable", "Could not reach GitHub. Check the network connection and try again.");
    }
    if (response.ok) return response;
    if (response.status === 404) return undefined;
    if (isRateLimit(response)) throw rateLimitError(response, token !== undefined);
    if (response.status === 401) {
      throw new VaultError("github-unavailable", "GitHub refused the token in GITHUB_TOKEN. Replace it, or remove it to go on without one.");
    }
    throw new VaultError("github-unavailable", `GitHub answered with an error (${response.status}). Try again later.`);
  }

  async function getJson<T>(path: string): Promise<T | undefined> {
    const response = await get(path, "application/vnd.github+json");
    try {
      return (await response?.json()) as T | undefined;
    } catch {
      throw new VaultError("github-unavailable", "GitHub's answer could not be read. Try again later.");
    }
  }

  async function getFile(path: string): Promise<GitHubFile | undefined> {
    const file = await getJson<{ path: string; content?: string; encoding?: string }>(path);
    if (!file) return undefined;
    if (file.encoding === "base64") return { path: file.path, text: Buffer.from(file.content ?? "", "base64").toString("utf8") };
    // Over 1 MB, GitHub leaves the content out unless asked for the file itself.
    const raw = await get(path, "application/vnd.github.raw+json");
    return raw && { path: file.path, text: await raw.text() };
  }

  return {
    async repository(name) {
      const found = await getJson<{ full_name: string; description?: string | null; topics?: string[] }>(name);
      return found && { name: found.full_name, about: found.description ?? "", topics: found.topics ?? [] };
    },
    readme: (name, folder) => getFile(folder ? `${name}/readme/${encoded(folder.path)}?${onBranch(folder)}` : `${name}/readme`),
    file: (name, folder, fileName) => getFile(`${name}/contents/${encoded(`${folder.path}/${fileName}`)}?${onBranch(folder)}`),
  };
}

function encoded(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

function onBranch({ branch }: GitHubFolder): string {
  return new URLSearchParams({ ref: branch }).toString();
}

function isRateLimit({ status, headers }: Response): boolean {
  return status === 429 || (status === 403 && (headers.get("x-ratelimit-remaining") === "0" || headers.has("retry-after")));
}

function rateLimitError({ headers }: Response, hasToken: boolean): VaultError {
  const reset = Number(headers.get("x-ratelimit-reset")) * 1000 - Date.now();
  const when = reset > 0 ? `in about ${Math.ceil(reset / 60_000)} minutes` : "later";
  const hint = hasToken ? "" : " Setting GITHUB_TOKEN raises the limit.";
  return new VaultError("github-rate-limited", `GitHub's request limit is used up. Try again ${when}.${hint}`);
}

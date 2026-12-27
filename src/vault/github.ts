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
  /** The names of the files and folders directly in a folder. */
  fileNames(name: string, folder: GitHubFolder): Promise<string[] | undefined>;
  file(name: string, folder: GitHubFolder, fileName: string): Promise<GitHubFile | undefined>;
}

export interface GitHubRepository {
  /** `owner/repo` today; differs from the name asked for after a rename. */
  name: string;
  /** The "About" text; blank when there is none. */
  about: string;
  topics: string[];
  stars: number;
  /** The main language; absent when GitHub sees none. */
  language?: string;
  /** The license's short name, such as `MIT`; `Other` when GitHub doesn't recognise it, absent when it finds none. */
  license?: string;
  /** YYYY-MM-DD, in UTC; absent when nothing was pushed yet. */
  lastPush?: string;
  archived: boolean;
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

/** The parts used of GitHub's answer about a repository. */
interface RepositoryAnswer {
  full_name: string;
  description?: string | null;
  topics?: string[];
  stargazers_count: number;
  language?: string | null;
  /** `NOASSERTION`: there is a license file, but GitHub doesn't recognise it. */
  license?: { spdx_id: string | null; name: string } | null;
  pushed_at?: string | null;
  archived: boolean;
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
    if (await isRateLimit(response)) throw rateLimitError(response, token !== undefined);
    if (response.status === 401) {
      throw new VaultError("github-unavailable", "GitHub refused the token in GITHUB_TOKEN. Replace it, or remove it to go on without one.");
    }
    throw new VaultError("github-unavailable", `GitHub answered with an error (${response.status}). Try again later.`);
  }

  async function getJson<T>(path: string): Promise<T | undefined> {
    const response = await get(path, "application/vnd.github+json");
    return response && readBody(() => response.json() as Promise<T>);
  }

  async function getFile(path: string): Promise<GitHubFile | undefined> {
    const file = await getJson<{ path: string; content?: string; encoding?: string }>(path);
    if (!file) return undefined;
    if (file.encoding === "base64") return { path: file.path, text: decoded(Buffer.from(file.content ?? "", "base64")) };
    // Over 1 MB, GitHub leaves the content out unless asked for the file itself.
    const raw = await get(path, "application/vnd.github.raw+json");
    return raw && { path: file.path, text: decoded(await readBody(() => raw.arrayBuffer())) };
  }

  return {
    async repository(name) {
      const found = await getJson<RepositoryAnswer>(name);
      if (!found) return undefined;
      const { language, license } = found;
      return {
        name: found.full_name,
        about: found.description ?? "",
        topics: found.topics ?? [],
        stars: found.stargazers_count,
        ...(language ? { language } : {}),
        ...(license ? { license: license.spdx_id && license.spdx_id !== "NOASSERTION" ? license.spdx_id : license.name } : {}),
        ...(found.pushed_at ? { lastPush: found.pushed_at.slice(0, 10) } : {}),
        archived: found.archived,
      };
    },
    readme: (name, folder) => getFile(folder ? `${name}/readme/${encoded(folder.path)}?${onBranch(folder)}` : `${name}/readme`),
    async fileNames(name, folder) {
      const found = await getJson<{ name: string }[] | object>(`${name}/contents/${encoded(folder.path)}?${onBranch(folder)}`);
      // Anything but a list is a link to a folder elsewhere, which GitHub doesn't look into.
      return found && (Array.isArray(found) ? found.map((file) => file.name) : []);
    },
    file: (name, folder, fileName) => getFile(`${name}/contents/${encoded(`${folder.path}/${fileName}`)}?${onBranch(folder)}`),
  };
}

function encoded(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

function onBranch({ branch }: GitHubFolder): string {
  return new URLSearchParams({ ref: branch }).toString();
}

/** The connection can still be lost while the body comes in. */
async function readBody<T>(read: () => Promise<T>): Promise<T> {
  try {
    return await read();
  } catch {
    throw new VaultError("github-unavailable", "GitHub's answer could not be read. Try again later.");
  }
}

/** UTF-8, unless the file starts by saying it is UTF-16, as some Windows tools save it. */
function decoded(bytes: ArrayBuffer | Uint8Array): string {
  const [first, second] = new Uint8Array(bytes);
  const encoding = first === 0xff && second === 0xfe ? "utf-16le" : first === 0xfe && second === 0xff ? "utf-16be" : "utf-8";
  return new TextDecoder(encoding).decode(bytes);
}

/** GitHub limits requests per hour, and also bursts; the latter may show only in the text of a 403. */
async function isRateLimit(response: Response): Promise<boolean> {
  if (response.status === 429) return true;
  if (response.status !== 403) return false;
  if (isUsedUp(response) || response.headers.has("retry-after")) return true;
  return /rate limit/i.test(await response.text().catch(() => ""));
}

function isUsedUp({ headers }: Response): boolean {
  return headers.get("x-ratelimit-remaining") === "0";
}

function rateLimitError(response: Response, hasToken: boolean): VaultError {
  const usedUp = isUsedUp(response);
  const untilReset = usedUp ? Number(response.headers.get("x-ratelimit-reset")) - Date.now() / 1000 : 0;
  const minutes = Math.ceil((Number(response.headers.get("retry-after")) || untilReset) / 60);
  const when = minutes > 0 ? `in about ${minutes} minute${minutes === 1 ? "" : "s"}` : "in a few minutes";
  const what = usedUp ? "GitHub's request limit is used up." : "GitHub is limiting requests for the moment.";
  const hint = usedUp && !hasToken ? " Setting GITHUB_TOKEN raises the limit." : "";
  return new VaultError("github-rate-limited", `${what} Try again ${when}.${hint}`);
}

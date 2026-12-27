import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import type { GitHubRepository, GitHubSource } from "./github";
import type { EntryWithFacts } from "./shared";
import { openVault } from "./vault";

/** Local git settings for test repos, so the machine's own config (e.g. autocrlf, signing) can't interfere. */
const TEST_GIT_CONFIG = [
  ["user.name", "Vault Test"],
  ["user.email", "vault-test@example.invalid"],
  ["core.autocrlf", "false"],
  ["commit.gpgsign", "false"],
] as const;

export function git(dir: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

function configureForTests(dir: string): void {
  for (const [key, value] of TEST_GIT_CONFIG) git(dir, "config", key, value);
}

/** A temp working directory initialised as a real git repo, for exercising the Vault module. */
export function makeWorkingDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "vault-test-"));
  git(dir, "init", "-q", "-b", "main");
  configureForTests(dir);
  return dir;
}

/** A temp bare repository standing in for the Vault's GitHub repository. */
export function makeBareRemote(): string {
  const bare = mkdtempSync(join(tmpdir(), "vault-remote-"));
  git(bare, "init", "-q", "--bare", "-b", "main");
  return bare;
}

/** A second clone of the remote: another machine, or edits made on github.com. */
export function cloneOf(bare: string): string {
  const dir = mkdtempSync(join(tmpdir(), "vault-clone-"));
  execFileSync("git", ["clone", "-q", "-c", "core.autocrlf=false", bare, dir], { stdio: "ignore" });
  configureForTests(dir);
  return dir;
}

export function writeFile(dir: string, relPath: string, content: string): void {
  const full = join(dir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

/** An Entry without a Vault around it; only what a test is about needs to be given. */
export function entryLike(repoSlug: string, fields: Partial<EntryWithFacts> = {}): EntryWithFacts {
  return {
    repoSlug,
    url: `https://github.com/${repoSlug}`,
    displayName: repoSlug.split("/")[1] ?? repoSlug,
    category: "Tool",
    tags: [],
    summary: "",
    addedDate: "2026-01-01",
    description: "",
    ...fields,
  };
}

/** A repository as GitHub tells about it; only what a test is about needs to be given. */
export function gitHubRepository(name: string, known: Partial<GitHubRepository> = {}): GitHubRepository {
  return { name, about: "", topics: [], stars: 0, lastPush: "2026-01-01", archived: false, ...known };
}

/** A GitHub that only knows About texts. */
function gitHubWithAbout(about: (repo: string) => Promise<string | undefined>): GitHubSource {
  return {
    repository: async (name) => gitHubRepository(name, { about: (await about(name)) ?? "" }),
    readme: async () => undefined,
    fileNames: async () => undefined,
    file: async () => undefined,
  };
}

interface TestVaultOptions {
  categories?: string[];
  about?: (repo: string) => Promise<string | undefined>;
  /** A whole fake GitHub, instead of `about`. */
  github?: GitHubSource;
}

/** A Vault in a fresh working directory with the given Categories, a fake GitHub and a fixed today. */
export function vaultWith(options: TestVaultOptions = {}) {
  const dir = makeWorkingDir();
  const categories = options.categories ?? ["Tool", "RAG"];
  writeFile(dir, "categories.yml", categories.map((c) => `- ${JSON.stringify(c)}\n`).join(""));
  const vault = openVault(dir, {
    github: options.github ?? gitHubWithAbout(options.about ?? (async () => undefined)),
    today: () => "2026-11-26",
  });
  return { dir, vault };
}

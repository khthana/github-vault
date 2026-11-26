import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { openVault } from "./vault";

/** A temp working directory initialised as a real git repo, for exercising the Vault module. */
export function makeWorkingDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "vault-test-"));
  execFileSync("git", ["init", "-q", "-b", "main"], { cwd: dir });
  return dir;
}

export function writeFile(dir: string, relPath: string, content: string): void {
  const full = join(dir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

/** A Vault in a fresh working directory with the given Categories, a fake About lookup and a fixed today. */
export function vaultWith(options: { categories?: string[]; about?: (repo: string) => Promise<string | undefined> } = {}) {
  const dir = makeWorkingDir();
  const categories = options.categories ?? ["Tool", "RAG"];
  writeFile(dir, "categories.yml", categories.map((c) => `- ${JSON.stringify(c)}\n`).join(""));
  const vault = openVault(dir, {
    lookupAbout: options.about ?? (async () => undefined),
    today: () => "2026-11-26",
  });
  return { dir, vault };
}

/** Whole-Vault checks for data that may have been hand-edited (e.g. on github.com). */
import { CATEGORIES_FILE, ENTRIES_DIR, type ReadEntry } from "./dataFiles";
import { entryFileNameOf, sameRepoSlug } from "./repoSlug";
import { sameCategory, type ValidationProblem } from "./shared";
import { normalTag, TAG_MAX, tagLength } from "./tags";

/** One Entry file as read from disk: the Entry, or why it could not be read. */
export type EntryFile = { fileName: string } & (ReadEntry | { error: string });

/** The Category list as read from disk, or why it could not be read. */
export type CategoryList = { names: string[] } | { error: string };

export function findProblems(entryFiles: EntryFile[], categoryList: CategoryList): ValidationProblem[] {
  const problems: ValidationProblem[] = [];
  const names = "names" in categoryList ? categoryList.names : undefined;
  if ("error" in categoryList) problems.push({ file: CATEGORIES_FILE, message: withoutFilePrefix(categoryList.error) });

  for (const [index, name] of (names ?? []).entries()) {
    const first = names?.find((other) => sameCategory(other, name));
    if (first !== undefined && names?.indexOf(first) !== index) {
      problems.push({ file: CATEGORIES_FILE, message: `"${name}" is listed more than once (as "${first}")` });
    }
  }

  const readable = entryFiles.flatMap((file) => ("entry" in file ? [{ fileName: file.fileName, entry: file.entry }] : []));
  for (const file of entryFiles) {
    const path = `${ENTRIES_DIR}/${file.fileName}`;
    if ("error" in file) {
      problems.push({ file: path, message: withoutFilePrefix(file.error) });
      continue;
    }
    const { entry } = file;
    if (!isIsoDate(entry.addedDate)) {
      problems.push({ file: path, message: `addedDate "${entry.addedDate}" is not a date (YYYY-MM-DD)` });
    }
    if (names && !names.some((name) => sameCategory(name, entry.category))) {
      problems.push({ file: path, message: `"${entry.category}" is not a Category in ${CATEGORIES_FILE}` });
    }
    for (const message of tagProblems(file.writtenTags)) problems.push({ file: path, message });
    const expectedName = entryFileNameOf(entry.repoSlug);
    if (file.fileName !== expectedName) {
      problems.push({
        file: path,
        message: `its URL gives Repo Slug ${entry.repoSlug}, so it must be named ${ENTRIES_DIR}/${expectedName}`,
      });
    }
    const others = readable.filter(
      (other) => other.fileName !== file.fileName && sameRepoSlug(other.entry.repoSlug, entry.repoSlug),
    );
    if (others.length > 0) {
      const otherPaths = others.map((other) => `${ENTRIES_DIR}/${other.fileName}`).join(", ");
      problems.push({ file: path, message: `has the same Repo Slug (${entry.repoSlug}) as ${otherPaths}` });
    }
  }
  return problems;
}

function tagProblems(written: string[]): string[] {
  const normal = written.map(normalTag);
  return written.flatMap((tag, i) => {
    if (!normal[i]) return ["a Tag is blank"];
    if (normal.indexOf(normal[i]) !== i) return [`Tag "${tag}" is listed more than once (as "${written[normal.indexOf(normal[i])]}")`];
    if (tag !== normal[i]) return [`Tag "${tag}" must be written "${normal[i]}"`];
    if (tagLength(tag) > TAG_MAX) return [`Tag "${tag}" is ${tagLength(tag)} characters; the limit is ${TAG_MAX}`];
    return [];
  });
}

/** Read errors already start with "<file>: "; the problem names the file separately. */
function withoutFilePrefix(message: string): string {
  return message.replace(/^[^\s:]+\.(md|yml): /, "");
}

/** A real calendar date written as YYYY-MM-DD. */
export function isIsoDate(text: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number) as [number, number, number];
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

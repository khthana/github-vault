import type { ListedEntry } from "../vault/shared";
import { upstreamStatus } from "../vault/upstream";

/** An Entry's Upstream Status in words, if it needs attention; nothing for an active Entry or one not checked yet. */
export function UpstreamMark({ entry }: { entry: ListedEntry }) {
  const text = markText(entry);
  return text === undefined ? null : <p className="upstream-mark">{text}</p>;
}

function markText(entry: ListedEntry): string | undefined {
  switch (upstreamStatus(entry)) {
    case "missing":
      return entry.gitHubFacts?.notFound === "folder" ? "Folder not found on GitHub" : "Not found on GitHub";
    case "renamed":
      return `Renamed to ${entry.gitHubFacts?.fullName}`;
    case "archived":
      return "Archived";
    default:
      return undefined;
  }
}

import { DEFAULT_BROWSE, routeHash } from "../vault/browse";
import { alreadyInVault } from "../vault/entryForm";
import type { Entry } from "../vault/shared";

interface Props {
  /** The URL as typed so far. */
  url: string;
  entries: Entry[];
  /** An Entry is being opened from here, in this tab. */
  onOpen: () => void;
}

/** Says at once when the repository in the add form has an Entry, and links to it. */
export function AlreadyInVault({ url, entries, onOpen }: Props) {
  const { same, sameRepository } = alreadyInVault(url, entries);
  const linkTo = ({ repoSlug, displayName }: Entry) => (
    <a
      href={routeHash({ view: "entry", repoSlug, browse: DEFAULT_BROWSE })}
      onClick={(e) => {
        if (!e.ctrlKey && !e.metaKey && !e.shiftKey) onOpen();
      }}
    >
      {displayName}
    </a>
  );
  return (
    <div className="already-in-vault" role="status">
      {same && <p className="error">Already in the Vault as {linkTo(same)}.</p>}
      {sameRepository.length > 0 && (
        <p className="hint">
          {same ? "Also from this repository" : "Already in the Vault from this repository"}:{" "}
          {sameRepository.map((entry, i) => (
            <span key={entry.repoSlug}>
              {i > 0 && ", "}
              {linkTo(entry)} ({entry.repoSlug})
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

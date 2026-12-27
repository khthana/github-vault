import { useRef, useState, type FormEvent } from "react";
import { entryCountText, type TagUsage } from "../vault/shared";
import { normalTag, tagTooLong } from "../vault/tags";
import { api } from "./api";
import { useSaving } from "./useSaving";
import { followTag } from "./useRoute";

interface Props {
  /** Every Tag in the Vault, most used first. */
  tags: TagUsage[];
  /** Called after a change, or a failed one, so the Vault is read again. */
  onChanged: () => void;
  onClose: () => void;
}

/** The Tag whose row is open, and for what; `to` is the new name as typed so far. */
type OpenRow = { kind: "rename"; tag: string; to: string } | { kind: "remove"; tag: string };

/** Every Tag with its Entry count: rename one, merge it into another, or remove it from all Entries. */
export function TagManager({ tags, onChanged, onClose }: Props) {
  const [open, setOpen] = useState<OpenRow | undefined>();
  /** The row closed last without a change: the button that opened it gets the focus back. */
  const [leftAt, setLeftAt] = useState<Pick<OpenRow, "kind" | "tag"> | undefined>();
  const heading = useRef<HTMLHeadingElement>(null);
  const { saving, error, save, clearError } = useSaving(onChanged);

  function start(next: OpenRow) {
    clearError();
    setLeftAt(undefined);
    setOpen(next);
  }

  function leave({ kind, tag }: OpenRow) {
    clearError();
    setLeftAt({ kind, tag });
    setOpen(undefined);
  }

  /** `to` is the Tag's new name; without it, the Tag was removed. */
  async function finish(tag: string, action: () => Promise<unknown>, to?: string) {
    if (!(await save(action))) return;
    followTag(tag, to);
    setOpen(undefined);
    heading.current?.focus(); // the row may be gone, or elsewhere in the list
  }

  return (
    <section className="panel" aria-label="Tags">
      <div className="masthead">
        <h2 ref={heading} tabIndex={-1}>
          Tags
        </h2>
        <button type="button" className="secondary push-right" onClick={onClose} autoFocus>
          Done
        </button>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {tags.length === 0 ? (
        <p className="hint">No Tags yet. Add them to an Entry in its form.</p>
      ) : (
        <ul className="usage-list">
          {tags.map((usage) => {
            const { name, entryCount } = usage;
            if (open?.tag === name && open.kind === "rename") {
              return (
                <li key={name}>
                  <RenameForm
                    usage={usage}
                    tags={tags}
                    to={open.to}
                    saving={saving}
                    onType={(to) => setOpen({ ...open, to })}
                    onRename={(to, merge) => void finish(name, () => api.renameTag(name, to, merge), to)}
                    onCancel={() => leave(open)}
                  />
                </li>
              );
            }
            if (open?.tag === name) {
              return (
                <li key={name}>
                  <div className="confirm-delete" role="alertdialog" aria-label="Confirm removing the Tag">
                    <p>
                      Remove <strong>#{name}</strong> from {entryCountText(entryCount)}? {entryCount === 1 ? "It stays" : "They stay"} in the Vault.
                    </p>
                    <button type="button" className="danger confirm" onClick={() => void finish(name, () => api.removeTag(name))} disabled={saving}>
                      {saving ? "Removing…" : "Remove"}
                    </button>
                    <button type="button" className="secondary" onClick={() => leave(open)} disabled={saving} autoFocus>
                      Keep it
                    </button>
                  </div>
                </li>
              );
            }
            const cameFrom = (kind: OpenRow["kind"]) => leftAt?.tag === name && leftAt.kind === kind;
            return (
              <li key={name}>
                <span className="usage-name">#{name}</span>
                <span className="hint">{entryCountText(entryCount)}</span>
                <span className="push-right row-actions">
                  <button
                    type="button"
                    className="secondary"
                    disabled={saving}
                    autoFocus={cameFrom("rename")}
                    aria-label={`Rename Tag ${name}`}
                    onClick={() => start({ kind: "rename", tag: name, to: name })}
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    className="danger"
                    disabled={saving}
                    autoFocus={cameFrom("remove")}
                    aria-label={`Remove Tag ${name}…`}
                    onClick={() => start({ kind: "remove", tag: name })}
                  >
                    Remove…
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

interface RenameFormProps {
  usage: TagUsage;
  tags: TagUsage[];
  to: string;
  saving: boolean;
  onType: (to: string) => void;
  /** `merge`: the new name is in use, and the form said so. */
  onRename: (to: string, merge: boolean) => void;
  onCancel: () => void;
}

/** Says what the new name will do before it is saved: how it is written, and whether it merges two Tags. */
function RenameForm({ usage, tags, to, saving, onType, onRename, onCancel }: RenameFormProps) {
  const newName = normalTag(to);
  const other = tags.find(({ name }) => name === newName && name !== usage.name);
  const tooLong = tagTooLong(newName);
  const unchanged = newName === usage.name;

  function rename(event: FormEvent) {
    event.preventDefault();
    if (unchanged) onCancel();
    else onRename(newName, other !== undefined);
  }

  return (
    <>
      <form className="inline-form" onSubmit={rename}>
        <input
          value={to}
          onChange={(e) => onType(e.target.value)}
          aria-label={`New name for Tag ${usage.name}`}
          autoComplete="off"
          autoCapitalize="none"
          required
          autoFocus
        />
        <button type="submit" disabled={saving || newName === "" || tooLong !== undefined}>
          {other ? "Merge" : "Rename"}
        </button>
        <button type="button" className="secondary" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </form>
      <span className={`hint ${tooLong ? "error" : ""}`} role="status">
        {tooLong ?? (other ? mergeText(usage, other) : renameText(usage, newName))}
      </span>
    </>
  );
}

function renameText({ name, entryCount }: TagUsage, newName: string): string {
  if (newName === "" || newName === name) return `On ${entryCountText(entryCount)}. Type a Tag already in use to merge the two.`;
  return `${entryCountText(entryCount)} will have #${newName} instead of #${name}.`;
}

function mergeText({ name, entryCount }: TagUsage, other: TagUsage): string {
  return (
    `#${other.name} is already in use, on ${entryCountText(other.entryCount)}. Merging changes ${entryCountText(entryCount)}: ` +
    `#${name} becomes #${other.name}, and can't be told apart from it afterwards.`
  );
}

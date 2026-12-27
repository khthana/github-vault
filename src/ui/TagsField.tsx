import { useId, useRef } from "react";
import type { TagUsage } from "../vault/shared";
import { normalTag, normalTags } from "../vault/tags";
import { FieldError } from "./FieldError";
import { RemovableTag } from "./TagList";

const MAX_SUGGESTIONS = 8;

/** A Tag to offer, with its number of Entries if any has it. */
type Suggestion = Pick<TagUsage, "name"> & Partial<TagUsage>;

export interface TagsDraft {
  tags: string[];
  /** Typed but not yet made into a Tag. */
  typed: string;
}

/** The Tags to save: what is still being typed counts too, so that Save never loses it. */
export function tagsIn({ tags, typed }: TagsDraft): string[] {
  return normalTags([...tags, ...typed.split(",")]);
}

interface Props {
  draft: TagsDraft;
  onChange: (draft: TagsDraft) => void;
  /** Every Tag in the Vault, most used first. */
  inUse: TagUsage[];
  /** The repository's GitHub topics, as far as they are known. */
  topics: string[];
  error?: string;
}

/** Tags are added with Enter or a comma, or by picking one already in use or a GitHub topic. */
export function TagsField({ draft, onChange, inUse, topics, error }: Props) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const { tags, typed } = draft;
  const sought = normalTag(typed);
  const canOffer = ({ name }: Suggestion) => !tags.includes(name) && name.includes(sought);
  const topicsOffered = topics.map((topic) => inUse.find(({ name }) => name === topic) ?? { name: topic }).filter(canOffer);
  const inUseOffered = inUse.filter((tag) => canOffer(tag) && !topics.includes(tag.name)).slice(0, MAX_SUGGESTIONS);

  /** Each comma ends a Tag; what follows the last one is still being typed. */
  function readTyped(text: string) {
    const parts = text.split(",");
    const rest = parts.pop()!;
    onChange(parts.length > 0 ? { tags: normalTags([...tags, ...parts]), typed: rest.trimStart() } : { tags, typed: rest });
  }

  /** For buttons that disappear when pressed: the keyboard carries on from the input. */
  function pick(next: TagsDraft) {
    onChange(next);
    input.current?.focus();
  }

  const add = (tag: string) => pick({ tags: [...tags, tag], typed: "" });

  return (
    <div className="field">
      <label htmlFor={id}>Tags</label>
      {tags.length > 0 && (
        <ul className="tags" aria-label="Tags on this Entry">
          {tags.map((tag) => (
            <li key={tag}>
              <RemovableTag tag={tag} onRemove={() => pick({ tags: tags.filter((other) => other !== tag), typed })} />
            </li>
          ))}
        </ul>
      )}
      <input
        id={id}
        ref={input}
        value={typed}
        onChange={(e) => readTyped(e.target.value)}
        onKeyDown={(e) => {
          // Enter saves the form, unless there is a Tag to add first or a word is still being composed.
          if (e.key !== "Enter" || e.nativeEvent.isComposing || typed.trim() === "") return;
          e.preventDefault();
          onChange({ tags: tagsIn(draft), typed: "" });
        }}
        placeholder="Type a Tag, then Enter or a comma"
        autoComplete="off"
        autoCapitalize="none"
      />
      <Suggestions label="GitHub topics" suggestions={topicsOffered} onPick={add} />
      <Suggestions label="In use" suggestions={inUseOffered} onPick={add} />
      <FieldError message={error} />
    </div>
  );
}

function Suggestions({ label, suggestions, onPick }: { label: string; suggestions: Suggestion[]; onPick: (tag: string) => void }) {
  if (suggestions.length === 0) return null;
  return (
    <div className="tag-suggestions" role="group" aria-label={`Suggested Tags: ${label}`}>
      <span className="hint">{label}:</span>
      {suggestions.map(({ name, entryCount }) => (
        <button key={name} type="button" className="tag" onClick={() => onPick(name)}>
          #{name}
          {entryCount !== undefined && <span className="hint"> {entryCount}</span>}
        </button>
      ))}
    </div>
  );
}

import { useId, useRef } from "react";
import type { TagUsage } from "../vault/shared";
import { normalTag, normalTags } from "../vault/tags";
import { FieldError } from "./FieldError";
import { RemovableTag } from "./TagList";

const MAX_SUGGESTIONS = 8;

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
  const canOffer = (tag: string) => !tags.includes(tag) && tag.includes(sought);
  const topicsOffered = topics.filter(canOffer);
  const suggestions = inUse.filter(({ name }) => canOffer(name) && !topicsOffered.includes(name)).slice(0, MAX_SUGGESTIONS);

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
      {topicsOffered.length > 0 && (
        <div className="tag-suggestions" role="group" aria-label="GitHub topics of the repository">
          <span className="hint">GitHub topics:</span>
          {topicsOffered.map((topic) => (
            <button key={topic} type="button" className="tag" onClick={() => pick({ tags: [...tags, topic], typed: "" })}>
              #{topic}
            </button>
          ))}
        </div>
      )}
      {suggestions.length > 0 && (
        <div className="tag-suggestions" role="group" aria-label="Tags already in use">
          <span className="hint">In use:</span>
          {suggestions.map(({ name, entryCount }) => (
            <button key={name} type="button" className="tag" onClick={() => pick({ tags: [...tags, name], typed: "" })}>
              #{name} <span className="hint">{entryCount}</span>
            </button>
          ))}
        </div>
      )}
      <FieldError message={error} />
    </div>
  );
}

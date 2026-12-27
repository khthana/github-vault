interface Props {
  tags: string[];
  /** The view a click on the Tag opens. */
  tagHref: (tag: string) => string;
  /** Tags the list is filtered by; a click on one of these takes it out of the filter. */
  chosen?: string[];
}

/** An Entry's Tags as links, on its card and its detail view. */
export function TagList({ tags, tagHref, chosen = [] }: Props) {
  if (tags.length === 0) return null;
  return (
    <ul className="tags" aria-label="Tags">
      {tags.map((tag) => (
        <li key={tag}>
          <a className="tag" href={tagHref(tag)} aria-current={chosen.includes(tag) ? "true" : undefined}>
            #{tag}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A Tag that a press takes away, from an Entry in the form or from the list's filter. */
export function RemovableTag({ tag, onRemove }: { tag: string; onRemove: () => void }) {
  return (
    <button type="button" className="tag" onClick={onRemove} aria-label={`Remove Tag ${tag}`}>
      #{tag} <span aria-hidden="true">×</span>
    </button>
  );
}

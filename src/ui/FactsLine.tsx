import { Fragment } from "react";
import type { ListedEntry } from "../vault/shared";

interface Props {
  entry: ListedEntry;
  /** `short` for a card. `full` adds a missing license and the date the facts were checked. */
  form: "short" | "full";
}

const shortNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const fullNumber = new Intl.NumberFormat("en");

/** An Entry's GitHub Facts in one line; nothing for a repository that was not checked yet, or that GitHub did not find. */
export function FactsLine({ entry: { gitHubFacts }, form }: Props) {
  // Without stars, the repository was not found.
  if (gitHubFacts?.stars === undefined) return null;
  const { stars, language, license, lastPush, checked } = gitHubFacts;
  const full = form === "full";
  const parts = [
    `${(full ? fullNumber : shortNumber).format(stars)} ${stars === 1 ? "star" : "stars"}`,
    language,
    // GitHub's own name for a license it doesn't recognise, which says little by itself.
    license === "Other" ? "Other license" : (license ?? (full ? "No license found" : undefined)),
    lastPush && `Last push ${lastPush}`,
    full && `Checked ${checked}`,
  ];
  return (
    <p className="facts">
      {parts.filter(Boolean).map((part, i) => (
        <Fragment key={i}>
          {i > 0 && " · "}
          <span>{part}</span>
        </Fragment>
      ))}
    </p>
  );
}

import { Fragment } from "react";
import type { ListedEntry } from "../vault/shared";

interface Props {
  entry: ListedEntry;
  /** `short` for a card. `full` adds a missing license and the date the facts were checked. */
  form: "short" | "full";
}

const shortNumber = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const fullNumber = new Intl.NumberFormat("en");

/** An Entry's GitHub Facts in one line. For a repository GitHub did not find, that is the date in full, and nothing on a card. */
export function FactsLine({ entry: { gitHubFacts }, form }: Props) {
  if (!gitHubFacts) return null;
  const { stars, language, license, lastPush, checked, notFound } = gitHubFacts;
  const full = form === "full";
  const parts = [
    stars !== undefined && `${(full ? fullNumber : shortNumber).format(stars)} ${stars === 1 ? "star" : "stars"}`,
    language,
    // GitHub's own name for a license it doesn't recognise, which says little by itself.
    license === "Other" ? "Other license" : (license ?? (full && notFound !== "repository" ? "No license found" : undefined)),
    lastPush && `Last push ${lastPush}`,
    full && `Checked ${checked}`,
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return (
    <p className="facts">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && " · "}
          <span>{part}</span>
        </Fragment>
      ))}
    </p>
  );
}

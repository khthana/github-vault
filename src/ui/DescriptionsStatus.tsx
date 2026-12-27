import type { DescriptionsState } from "./useSnapshot";

interface Props {
  descriptions: DescriptionsState;
  loadingText: string;
  /** What the visitor can't do or see without them. */
  failedText: string;
}

/** Says that the Descriptions aren't there yet, or offers to try again when they could not be loaded. */
export function DescriptionsStatus({ descriptions, loadingText, failedText }: Props) {
  switch (descriptions.state) {
    case "ready":
      return null;
    case "loading":
      return (
        <p className="hint" role="status">
          {loadingText}
        </p>
      );
    case "failed":
      return (
        <div className="descriptions-failed" role="alert">
          <p className="error">
            {failedText} ({descriptions.message})
          </p>
          <button type="button" className="secondary" onClick={descriptions.retry}>
            Try again
          </button>
        </div>
      );
  }
}

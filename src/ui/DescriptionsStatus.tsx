import { useRef } from "react";
import type { DescriptionsState } from "./useSnapshot";

interface Props {
  descriptions: DescriptionsState;
  /** Left out where nothing needs saying the first time they load. */
  loadingText?: string;
  /** What the visitor can't do or see without them. */
  failedText: string;
}

/**
 * Says that the Descriptions aren't there yet, or offers to try again when they could not be loaded.
 * It stays on the page, empty when there is nothing to say, so that screen readers announce each change
 * and the keyboard keeps its place when the button disappears.
 */
export function DescriptionsStatus({ descriptions, loadingText, failedText }: Props) {
  const place = useRef<HTMLDivElement>(null);
  return (
    <div className="descriptions-status" role="status" tabIndex={-1} ref={place}>
      {descriptions.state === "loading" && (loadingText || descriptions.again) && (
        <p className="hint">{loadingText ?? "Loading the Descriptions…"}</p>
      )}
      {descriptions.state === "failed" && (
        <>
          <p className="error">
            {failedText} ({descriptions.message})
          </p>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              place.current?.focus();
              descriptions.retry();
            }}
          >
            Try again
          </button>
        </>
      )}
    </div>
  );
}

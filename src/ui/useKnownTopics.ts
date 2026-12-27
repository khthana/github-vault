import { useEffect, useState } from "react";
import { readGitHubLink, repositoryOf } from "../vault/repoSlug";
import { api } from "./api";

const NONE: string[] = [];

/** The GitHub topics known for the repository a URL is about; none while the URL is incomplete or they can't be read. */
export function useKnownTopics(url: string): string[] {
  const link = readGitHubLink(url);
  const repository = link && repositoryOf(link.repoSlug);
  const [known, setKnown] = useState<{ repository: string; topics: string[] }>();

  useEffect(() => {
    if (repository === undefined) return;
    let current = true;
    api
      .knownTopics(repository)
      .then((topics) => current && setKnown({ repository, topics }))
      .catch(() => {}); // only suggestions: the form works without them
    return () => {
      current = false;
    };
  }, [repository]);

  return known && known.repository === repository ? known.topics : NONE;
}

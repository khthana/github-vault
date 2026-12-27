/**
 * `npm run refresh`: asks GitHub about every repository in the Vault and writes the GitHub Facts. A scheduled
 * workflow runs it. `npm run refresh:dry-run` prints what would change and writes nothing.
 */
import { openGitHub } from "../vault/github";
import { openVault } from "../vault/vault";
import { reportWarning } from "./report";

const options = process.argv.slice(2);
const dryRun = options.includes("--dry-run");
const unknown = options.find((option) => option !== "--dry-run");
if (unknown !== undefined) {
  console.error(`Unknown option: ${unknown}`);
  process.exit(1);
}

const token = process.env.GITHUB_TOKEN?.trim();
if (!token) {
  console.log(
    "GITHUB_TOKEN is not set, so GitHub allows only 60 requests an hour. This takes one for each repository, and one more for each " +
      "Entry about a folder. If that is too many, set GITHUB_TOKEN; a token with no permissions is enough.\n",
  );
}

const vault = openVault(process.cwd(), { github: openGitHub({ token }) });
const problem = await vault.gitHubFactsProblem();
if (problem) reportWarning(problem);

const { repositories, failures, enough, changes } = await vault.refreshFacts({ dryRun });

for (const { repository, problem } of failures) console.error(`Could not check ${repository}: ${problem}`);
if (!enough) {
  console.error(`More than a quarter of the ${repositories} repositories could not be checked, so nothing was written.`);
  process.exit(1);
}
for (const change of changes) console.log(change);
const outcome = dryRun ? "Dry run, nothing was written" : "Wrote the GitHub Facts";
console.log(`${outcome}: ${repositories - failures.length} of ${repositories} repositories checked, ${changes.length} with news.`);
if (!dryRun && !process.env.GITHUB_ACTIONS) {
  console.log("Only the weekly workflow publishes this file. Your copy can get in the way of the next Sync; to undo it: git restore github-facts.json");
}

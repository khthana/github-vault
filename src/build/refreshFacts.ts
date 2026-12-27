/**
 * `npm run refresh`: asks GitHub about every repository in the Vault and writes the GitHub Facts. Only the scheduled
 * workflow may do that. `npm run refresh:dry-run` works anywhere: it prints what would change and writes nothing.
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

// A copy written on the curator's machine would get in the way when Sync pulls the one from the workflow.
if (!dryRun && !process.env.GITHUB_ACTIONS) {
  console.error('Only the GitHub workflow "Refresh GitHub Facts" writes the GitHub Facts. To see what it would change: npm run refresh:dry-run');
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
const warning = await vault.gitHubFactsWarning();
if (warning) reportWarning(warning);

const { repositories, failures, enoughChecked, changes } = await vault.refreshFacts({ dryRun });

for (const { repository, problem } of failures) console.error(`Could not check ${repository}: ${problem}`);
if (!enoughChecked) {
  console.error(`More than a quarter of the ${repositories} repositories could not be checked, so nothing was written.`);
  process.exit(1);
}
for (const change of changes) console.log(change);
const outcome = dryRun ? "Dry run, nothing was written" : "Wrote the GitHub Facts";
console.log(`${outcome}: ${repositories - failures.length} of ${repositories} repositories checked, ${changes.length} with news.`);

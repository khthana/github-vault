/** `npm run validate`: checks every data file; exits non-zero when anything is wrong. */
import { openVault } from "../vault/vault";
import { reportProblems, reportWarning } from "./report";

const vault = openVault(process.cwd());
const factsWarning = await vault.gitHubFactsWarning();
if (factsWarning) reportWarning(factsWarning);
const problems = await vault.validate();
if (problems.length > 0) {
  reportProblems(problems);
  process.exit(1);
}
console.log(`The Vault is valid: ${(await vault.listEntries()).length} Entries.`);

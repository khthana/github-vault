import type { ValidationProblem } from "../vault/shared";

/** Prints validation problems for the terminal and CI logs (GitHub annotations on each file). */
export function reportProblems(problems: ValidationProblem[]): void {
  console.error(`The Vault has ${problems.length} problem(s):`);
  for (const { file, message } of problems) {
    console.error(process.env.GITHUB_ACTIONS ? `::error file=${file}::${message}` : `  ${file}: ${message}`);
  }
}

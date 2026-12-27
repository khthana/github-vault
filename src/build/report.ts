import type { FileWarning, ValidationProblem } from "../vault/shared";

/** Prints validation problems for the terminal and CI logs (GitHub annotations on each file). */
export function reportProblems(problems: ValidationProblem[]): void {
  console.error(`The Vault has ${problems.length} problem(s):`);
  for (const { file, message } of problems) {
    console.error(process.env.GITHUB_ACTIONS ? `::error file=${file}::${message}` : `  ${file}: ${message}`);
  }
}

/** Prints something that is wrong but stops nothing. */
export function reportWarning({ file, message }: FileWarning): void {
  console.warn(process.env.GITHUB_ACTIONS ? `::warning file=${file}::${file} ${message}` : `Warning: ${file} ${message}`);
}

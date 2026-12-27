// Starts the MCP server with plain `node`, from any directory. Run directly, tsx would be looked for in
// the project that is open, and would read that project's tsconfig.json.
import { fileURLToPath } from "node:url";
import { register } from "tsx/esm/api";

register({ tsconfig: fileURLToPath(new URL("../../tsconfig.json", import.meta.url)) });
await import("./main.ts");

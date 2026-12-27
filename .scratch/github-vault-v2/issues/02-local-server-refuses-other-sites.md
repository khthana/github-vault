# 02 — The local server refuses requests from other sites

**What to build:** While the local editor is running, a web page open in the same browser can't read or change the Vault, or start a Sync. Today the API accepts any request that reaches it, whatever page sent it. The editor itself keeps working exactly as before.

Spec: story 64; "Editor and local server".

**Blocked by:** None — can start immediately

**Status:** done

- [x] API requests whose Host is not the editor's own address are refused, which also covers DNS rebinding
- [x] API requests with an Origin that is not the editor's own are refused, including "simple" cross-site posts that skip the browser's preflight
- [x] A refused request changes nothing on disk and runs no git command
- [x] The editor works at the address it prints, and on a custom port
- [x] Requests without an Origin (e.g. from a local command-line tool) are handled deliberately, and the choice is noted in the Comments
- [x] A small direct test covers accepted and refused requests, using a temporary Vault

## Comments

- The API moved out of the server's start-up file into its own module, so it can be tested without starting Vite. Its routes are unchanged.
- The check covers every path under `/api/`, known or not, before anything reads the Vault. A refused request gets a 403.
- The editor's own addresses are `127.0.0.1` and `localhost`, on the port the server is actually listening on. An Origin must match the Host the request was sent to.
- **Requests without an Origin are allowed**, unless the browser's `Sec-Fetch-Site` header says another site caused them.
  - Browsers leave Origin out for some reads, both the editor's own and those from an image or script tag; `Sec-Fetch-Site` tells them apart.
  - A request with neither header did not come from a current browser. A local program could edit the data files directly anyway, so refusing it would protect nothing.
- Checked on 2026-12-27 in headless Chrome, with a temporary clone and a stand-in remote, on port 5199:
  - The editor listed its Entries and accepted an add at both addresses.
  - A page on another port tried to add, delete, read and Sync at both addresses. The data files and the remote were unchanged.
- Not covered: files served by Vite's development server, which has its own host and cross-origin rules.

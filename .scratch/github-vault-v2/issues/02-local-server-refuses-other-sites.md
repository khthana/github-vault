# 02 — The local server refuses requests from other sites

**What to build:** While the local editor is running, a web page open in the same browser can't read or change the Vault, or start a Sync. Today the API accepts any request that reaches it, whatever page sent it. The editor itself keeps working exactly as before.

Spec: story 64; "Editor and local server".

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] API requests whose Host is not the editor's own address are refused, which also covers DNS rebinding
- [ ] API requests with an Origin that is not the editor's own are refused, including "simple" cross-site posts that skip the browser's preflight
- [ ] A refused request changes nothing on disk and runs no git command
- [ ] The editor works at the address it prints, and on a custom port
- [ ] Requests without an Origin (e.g. from a local command-line tool) are handled deliberately, and the choice is noted in the Comments
- [ ] A small direct test covers accepted and refused requests, using a temporary Vault

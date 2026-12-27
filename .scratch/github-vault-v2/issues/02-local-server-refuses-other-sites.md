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

- The server moved out of the start-up file into its own module, so it can be tested without starting Vite. The API's routes are unchanged.
- Every request is checked before anything reads the Vault, and a refused one gets a 403:
  - **Host and Origin**, for the API and the UI's files alike. The editor's own addresses are `127.0.0.1` and `localhost`, on the port the server is actually listening on. An Origin must match the Host the request was sent to.
  - **`Sec-Fetch-Site`**, for the API only. A link from another site may open the editor's page (ticket 15's bookmarklet needs that) but never the API.
- **Requests without an Origin are allowed**, unless `Sec-Fetch-Site` says another site caused an API request.
  - Browsers leave Origin out for some reads, both the editor's own and those from an image or script tag; `Sec-Fetch-Site` tells them apart.
  - A request with neither header did not come from a current browser. A local program could edit the data files directly anyway, so refusing it would protect nothing.
- Two gaps outside the API were found in review and closed here, because they broke this ticket's aim:
  - A page on another localhost port could read data files through Vite's development server.
  - Another site could show the editor in a frame and trick the curator into clicking Sync. The editor now forbids being framed.
- Checked on 2026-12-27 in headless Chrome, with a temporary clone and a stand-in remote:
  - The editor listed its Entries and accepted an add at both addresses, on port 5199, and opened from a link on another site.
  - A page on another port could not add, delete, read, Sync, read files through Vite, or frame the editor. The data files and the remote were unchanged.
- Vite's live reload has its own port and its own checks. It listened on every network interface; since ticket 04's review it listens on this machine only.

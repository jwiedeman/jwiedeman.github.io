---
title: Common problems
summary: Why LogRocket records nothing, stops recording, splits sessions, shows unstyled replays or misses network requests, and how to fix each.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/troubleshooting-sessions
  - https://docs.logrocket.com/docs/why-have-my-sessions-stopped-recording
  - https://docs.logrocket.com/docs/recording-settings
  - https://docs.logrocket.com/docs/what-defines-a-session
  - https://docs.logrocket.com/reference/startnewsession
  - https://docs.logrocket.com/docs/legacy-api-key-deprecation
order: 1
---

## No sessions at all

| Cause | Fix |
|---|---|
| CSP blocks the script or worker | Look for LogRocket errors in the console; add the [CSP entries](doc:logrocket/setup/install#content-security-policy) |
| Ad blocker or corporate network blocks it | Test elsewhere; for production, [proxy](doc:logrocket/setup/install#blocked-by-ad-blockers-or-firewalls) through your own domain |
| `init` runs on the server, or too late | Call it in the browser, first, from its own module |
| Unsupported browser | The SDK silently does nothing; test in a current browser |

## Recording stopped

In order of likelihood:

1. The monthly quota is used up. A red warning shows on the dashboard; see [Limits](doc:logrocket/reference/limits).
2. **Pause Recording**, a quota limit or a daily limit is set in [[fact:logrocket#recording_settings_path]].
3. Conditional Recording rules are too strict.
4. A release removed the `init` call.

## Sessions end early or split

- A page on a multi-page site does not call `init`.
- The user moved to another subdomain without `rootHostname`. See [Subdomains and iframes](doc:logrocket/setup/cross-domain).
- The app calls `startNewSession`, which also uses up quota.
- The page made so many DOM changes or state updates that LogRocket shut down to protect the user's bandwidth; it logs a warning in the console.
- A `<base>` element without `href` breaks playback.

## Replays look unstyled

LogRocket fetches your CSS from its servers, sometimes taking about 10 minutes.

- Assets on `localhost`, a VPN or behind a login cannot be fetched.
- Old hashed files deleted by your CDN break old replays. Keep old versions, or put the hash in the query string.
- `sourceMap` in webpack's `css-loader`, `<style>` blocks over 10,000 bytes, and libraries that wrap stylesheet APIs before LogRocket all break capture. Initialize LogRocket first.

## API calls fail with 401 or 403

Since 12 December 2026, legacy project API keys are rejected. Source map uploads with the `logrocket` CLI, the GDPR deletion API and other integrations need a key created under **Settings → API Keys**.

## Network requests are missing

A library such as axios or Apollo saved its own reference to `fetch` or `XMLHttpRequest` before LogRocket wrapped them. Initialize LogRocket before those libraries load. With `isomorphic-fetch`, use the global `fetch`, not the imported one. Missing response headers need `Access-Control-Expose-Headers` on the server. WebSockets are not recorded; log their events with `LogRocket.log`.

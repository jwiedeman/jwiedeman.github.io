---
title: Common problems
summary: Why LogRocket records nothing, stops recording, splits sessions, shows unstyled replays or misses network requests, and how to fix each.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/troubleshooting-sessions
    quotes:
      - 'Check for any error messages mentioning LogRocket'
      - 'might be blocked by a browser extension or network security policy'
      - 'Ensure that LogRocket.init() is called before other code is loaded in your application'
      - 'If you are recording a session in an unsupported browser, the SDK will throw an exception'
      - 'the LogRocket.init() call must be put on every page'
      - 'pass the rootHostname option when calling LogRocket.init()'
      - 'LogRocket will stop recording to save on user bandwidth and print a warning to the console'
      - 'LogRocket will shut down if too many happen within a reasonable period of time'
      - 'If your HTML includes a <base> element with no href attribute, your sessions may not play correctly.'
      - 'LogRocket can sometimes take a few minutes to fetch the CSS from your website using our asset caching bot.'
      - 'If you''re still not seeing the styles after ~10 minutes'
      - 'You are running on a publicly-available domain: Testing on localhost/VPN.'
      - 'You are not using sourceMap as an option in your Webpack css-loader config.'
      - 'Your CDN keeps old versions of your assets publicly available.'
      - 'you could put the hash in the query part of the filename'
      - 'There are no <style> elements with more than 10,000 bytes of content.'
      - 'LogRocket moves all <link> tags to the top of the <head>'
      - '!important } in the overriding style tag to fix this'
      - 'these libraries often save a reference to fetch or XHR internally'
      - 'Some libraries like isomorphic-fetch will not work if you use the exported fetch'
      - 'you may need to set an Access-Control-Expose-Headers header on responses'
      - 'LogRocket doesn''t record WebSockets by default.'
      - 'webSocketObject.addEventListener(''error'', evt => LogRocket.log(evt.data));'
      - 'resulting in several short back-to-back sessions'
  - url: https://docs.logrocket.com/docs/quickstart
    quotes:
      - 'LogRocket.init() must be called client-side, not server-side.'
  - url: https://docs.logrocket.com/docs/why-have-my-sessions-stopped-recording
    quotes:
      - 'You will see a red warning on your LogRocket dashboard when your quota has been met.'
      - 'If so, you should see a warning message in the bottom left corner of the dashboard.'
      - 'If you''ve set conditions that are too strict, then you''ll stop seeing sessions captured as frequently'
      - 'If you''ve removed LogRocket.init from your app, then new LogRocket sessions will not be recorded'
  - url: https://docs.logrocket.com/reference/startnewsession
    quotes:
      - 'Use of startNewSession typically results in sessions being consumed faster than intended'
  - url: https://docs.logrocket.com/reference/accessing-private-assets
    quotes:
      - 'you can specify a baseHref from which LogRocket will fetch assets'
      - 'Make sure that this domain is publicly accessible, and that it contains the same assets and folder structure as the private domain'
  - url: https://docs.logrocket.com/docs/legacy-api-key-deprecation
    quotes:
      - 'As of December 12, 2026, LogRocket no longer accepts legacy project API keys on LogRocket Cloud.'
      - 'If a build step or integration started failing with an authentication error (HTTP 401 or 403) on or after December 12, 2026, it is most likely using a legacy key.'
      - 'Uploading JavaScript source maps or releases with the logrocket CLI (--apikey)'
      - 'Calling the GDPR/CCPA data deletion API'
      - 'create a service account, assign it the role from step 1, and create an API key for it'
      - 'turn on only the General settings permission'
order: 1
---

## No sessions at all

| Cause | Fix |
|---|---|
| CSP blocks the script or worker | Look for errors that mention LogRocket in the browser console;[^1] add the [CSP entries](doc:logrocket/setup/install#content-security-policy) |
| A browser extension or company network blocks it | Look for failed requests in the dev tools.[^1] For production, [proxy](doc:logrocket/setup/install#blocked-by-ad-blockers-or-firewalls) it through your own domain |
| `init` runs on the server | Call it in the browser[^2] |
| `init` runs after other code | Import it first, [from its own file](doc:logrocket/setup/install#order-matters)[^1] |
| Unsupported browser | Look for an exception in the console[^1] and test in a [supported browser](doc:logrocket/setup/install#check-it) |

## Recording stopped

- **The quota is used up.** A red warning shows on the dashboard.[^3] See [Limits](doc:logrocket/reference/limits).
- **Pause Recording or a session limit is on** in [[fact:logrocket#recording_settings_path]]. The warning for this is in the bottom left corner of the dashboard.[^3]
- **Conditional Recording rules are too strict.**[^3]
- **A release removed the `init` call.**[^3]

## Sessions end early or split

- A page on a multi-page site does not call `init`.[^1]
- The user moved to another subdomain and `rootHostname` is not set.[^1] See [Subdomains and iframes](doc:logrocket/setup/cross-domain).
- Another site keeps reloading your app in an iframe, which gives several short sessions in a row.[^1]
- The app calls `startNewSession`, which also uses up quota.[^4]
- The page made so many DOM or state changes that LogRocket stopped to save the user's bandwidth. It prints a warning in the console.[^1]

If a replay exists but plays badly, look for a `<base>` element without `href`.[^1]

## Replays look unstyled

LogRocket's servers download your CSS, which can take a few minutes. If styles are still missing after about 10, check these:[^1]

- **Assets on `localhost` or a VPN** cannot be fetched. For a private domain, set `dom.baseHref` to a public address with the same files and folders.[^5]
- **Your CDN deleted old hashed files.** Keep old versions, or put the hash in the query string.
- **`sourceMap` is on** in webpack's `css-loader`.
- **A `<style>` element is over 10,000 bytes.**
- **The order of styles changed.** LogRocket moves all `<link>` tags to the top of the `<head>`, so a `<style>` rule that a later stylesheet used to override now wins. Add `!important` to the overriding rule.
- **Another library wrapped the stylesheet APIs first.** Initialize LogRocket before it.

## API calls fail with 401 or 403

LogRocket Cloud has rejected legacy project API keys since 12 December 2026. An integration that began failing then is most likely using one. This affects source map uploads with the `logrocket` CLI and the GDPR deletion API, among others. Create a role with only the **General settings** permission ([custom roles](doc:logrocket/admin/roles#custom-roles) need the Professional plan), then a service account with that role and a key for it under **Settings → API Keys**.[^6]

## Network requests are missing

- **Some requests are absent.** A library such as axios or Apollo saved its own reference to `fetch` or `XMLHttpRequest` before LogRocket wrapped them. Initialize LogRocket before those libraries load.[^1]
- **`isomorphic-fetch` requests are absent.** Import the package without a name and call the global `fetch`, not the exported one.[^1]
- **Response headers are absent.** The server may need to send `Access-Control-Expose-Headers`.[^1]
- **WebSocket traffic is absent.** It is not recorded by default. Send what you need with `LogRocket.log` from the socket's event listeners.[^1]

---
title: Install
summary: Copy the snippet with your org ID from Fullstory Setup into the head of every page, or use the npm package, Google Tag Manager or Segment; then check the browser's requests to fullstory.com.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020623514
  - https://developer.fullstory.com/browser/getting-started/
  - https://developer.fullstory.com/browser/fullcapture/capture-data/
  - https://github.com/fullstorydev/fullstory-browser-sdk
  - https://help.fullstory.com/hc/en-us/articles/360020622854
  - https://help.fullstory.com/hc/en-us/articles/360020829553
  - https://developer.fullstory.com/browser/get-session-details/
order: 1
---

## 1. Get the snippet

An Admin opens [[fact:fullstory#snippet_path]] and copies the snippet, including its `<script>` tags. It is long and minified; do not retype it or change the org ID inside. Snippet 2.1, current since late 2026, is configured through `FS('init')` rather than `window._fs_*` globals, and no longer supports Internet Explorer 11.

## 2. Add it

Use one method.

| Method | How |
|---|---|
| Page code | Paste the snippet inside `<head>` on every page, in a shared template |
| npm | `npm install @fullstory/browser`, then call `init` once at startup (below) |
| Google Tag Manager, Segment, Tealium | Fullstory has a guide for each. Fire on all pages |
| Site builder | The picker on this page shows how to add a head script for each builder |

With npm:

```js
import { init } from '@fullstory/browser';

init({ orgId: 'o-XXXXXX-na1' });
```

`o-XXXXXX-na1` is a placeholder; we have not run this. Useful `init` options include `devMode: true` to switch capture off in development, `startCaptureManually: true` to wait for [consent](doc:fullstory/setup/consent), and `cookieDomain` to limit the cookie to one subdomain. Call `init` once; a second call only logs warnings.

Do not switch org IDs during a session. To send development traffic elsewhere, use `FS('init')` or a separate configuration, not two snippets.

## 3. Content Security Policy

| Directive | US org | EU org |
|---|---|---|
| `script-src` | `https://edge.fullstory.com https://rs.fullstory.com` | `https://edge.eu1.fullstory.com https://rs.eu1.fullstory.com` |
| `connect-src` | `https://edge.fullstory.com https://rs.fullstory.com` | `https://edge.eu1.fullstory.com https://rs.eu1.fullstory.com` |
| `img-src` | `https://rs.fullstory.com` | `https://rs.eu1.fullstory.com` |
| `worker-src` | `blob:` | `blob:` |

The inline snippet also needs a hash or `'unsafe-inline'` in `script-src`. Fullstory's preference is a SHA-256 hash of the snippet; it changes if the snippet changes, even by whitespace, and the browser console prints the expected value when it blocks it.

## 4. Check it

Open your site with the browser's **Network** tab, filter for `fullstory`, and find the request to `page`.

- **200**: capture is running. The session appears in Fullstory within minutes.
- **202**: the script loaded but Fullstory's servers blocked capture. The response body has a `reason_code`; [Common problems](doc:fullstory/troubleshoot/common-problems#capture-is-blocked) lists them.
- **No request**: the snippet is missing, blocked by CSP, or blocked by an ad blocker.

Integrations with other tools (error trackers, chat, analytics) usually need the session URL. Ask for it with `FS('getSessionAsync')`, which waits until capture has started; plain `FS('getSession')` returns nothing before then. With npm you can also pass a callback to `init`, which receives `sessionUrl` when capture starts.

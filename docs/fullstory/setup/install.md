---
title: Install
summary: Copy the snippet with your org ID from Fullstory Setup into the head of every page, or use the npm package, Google Tag Manager or Segment; then run FS('getSession') in the browser console to check it.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020623514
    quotes:
      - "navigating to Settings > Data Capture and Privacy > Fullstory Setup and clicking on install your Fullstory snippet"
      - "somewhere after the starting <head> tag and before the closing </head> tag"
      - "use the org ID exactly as it appears in the snippet we provide"
      - "switching to a different org ID after a session has already started, is not supported"
      - "Install via Segment"
  - url: https://developer.fullstory.com/browser/getting-started/
    quotes:
      - "which softly ends support for IE11"
      - "window._fs_org, window._fs_host, window._fs_script, and window._fs_namespace, which snippet 2.1 ignores"
      - "The snippet also can be installed using: Google Tag Manager Segment Tealium"
      - "npm install @fullstory/browser"
  - url: https://raw.githubusercontent.com/fullstorydev/fullstory-browser-sdk/main/README.md
    quotes:
      - "Calling init after successful initialization will trigger console warnings"
      - "Set to true if you want to deactivate Fullstory in your development environment."
      - "a single event call will be sent to Fullstory to indicate that the SDK is in devMode"
      - "it will be invoked when the Fullstory session has started"
      - "The only required option is orgId, all others are optional."
      - "The SDK reads that suffix and points host, script and appHost at the matching region"
      - "Currently the only property is sessionUrl"
  - url: https://help.fullstory.com/hc/en-us/articles/360020828293
    quotes:
      - "can result in a Failed to publish error"
      - "use Option 2 or Option 3 to set up the additional environment instead"
      - "Click the Fullstory - Browser Tag template."
      - "Fullstory recommends capturing all pages for reliable session data."
  - url: https://help.fullstory.com/hc/en-us/articles/360020622854
    quotes:
      - "connect-src: https://edge.fullstory.com https://rs.fullstory.com"
      - "script-src: https://edge.fullstory.com https://rs.fullstory.com"
      - "img-src: https://rs.fullstory.com"
      - "script-src: https://edge.eu1.fullstory.com https://rs.eu1.fullstory.com"
      - "connect-src: https://edge.eu1.fullstory.com https://rs.eu1.fullstory.com"
      - "img-src: https://rs.eu1.fullstory.com"
      - "worker-src: blob:"
      - "If Content-Security-Policy blocks the worker, Fullstory capture continues."
      - "use a CSPv1 script-src with unsafe-inline, although it's not what we recommend"
      - "We much prefer for the data capture snippet to be inline."
      - "The hash also changes if you have a trailing blank line or extra spaces, so be careful."
      - "the browser console will tell you the right value"
      - "or a nonce ('nonce-...') is required to enable inline execution"
  - url: https://help.fullstory.com/hc/en-us/articles/360032975813
    quotes:
      - "Call FS('getSession') in the Console and hit enter."
      - "Null typically means that capture has been blocked or turned off."
      - "FS is not defined means that FS has not yet been defined on this page."
      - "Confirm that the call to page has a status of 200."
      - "Call FS.getCurrentSessionURL() in the Console"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624814
    quotes:
      - "you should start to see sessions in your account within seconds"
      - "you may observe a 5-30 minute delay before new sessions are indexed and returned in your search results"
  - url: https://developer.fullstory.com/browser/get-session-details/
    quotes:
      - "Before this FS('getSession') returns null or undefined."
      - "or the asynchronous version: FS('getSessionAsync')"
  - url: https://help.fullstory.com/hc/en-us/articles/360020827533
    quotes:
      - "No need to modify or bifurcate your code"
      - "preventing things like test or staging instances from generating sessions"
  - url: https://developer.fullstory.com/browser/system-requirements/
    quotes:
      - "(the latest is 2.1.0)"
order: 1
---

## 1. Get the snippet

Open [[fact:fullstory#snippet_path]] and copy the snippet, including its `<script>` tags. Keep the org ID exactly as it is.[^1]

The current snippet version is 2.1.[^10] If you replace an older one, note that it ignores four old globals, `window._fs_org`, `_fs_host`, `_fs_script` and `_fs_namespace`, and no longer supports Internet Explorer 11.[^2]

## 2. Add it

Use one method.

| Method | How |
|---|---|
| Page code | Paste the snippet inside `<head>` in a template that every page shares[^1] |
| npm | `npm install @fullstory/browser`, then call `init` once at startup (below)[^2] |
| Google Tag Manager | Add the **Fullstory - Browser Tag** template from the gallery, enter your org ID and fire it on All Pages[^4] |
| Segment, Tealium | Fullstory has a guide for each[^2] |
| Site builder | The picker on this page shows how to add a head script for each builder |

Fullstory can also publish the Tag Manager tag for you from its setup page. That works for one container; a second one can fail with "Failed to publish", and then you need the template or a Custom HTML tag holding the snippet.[^4]

With npm:

```js
import { init } from '@fullstory/browser';

init({ orgId: 'o-XXXXXX-na1' });
```

`o-XXXXXX-na1` is a placeholder; we have not run this. The package reads the data center from the end of the ID, so EU accounts need no other setting. Call `init` once, because a second call only logs warnings.[^3]

## Keep test traffic out

With npm, `devMode: true` turns capture off. It still sends one event to say that it is in that mode.[^3] With the snippet, block your staging domain in **Settings → Data Capture and Privacy → Data Capture**, which needs no code change.[^9] Do not swap org IDs during a session; Fullstory does not support it.[^1]

## 3. Content Security Policy

If your site sends a Content Security Policy, add these:[^5]

| Directive | US account | EU account |
|---|---|---|
| `script-src` and `connect-src` | `https://edge.fullstory.com https://rs.fullstory.com` | `https://edge.eu1.fullstory.com https://rs.eu1.fullstory.com` |
| `img-src` | `https://rs.fullstory.com` | `https://rs.eu1.fullstory.com` |
| `worker-src` | `blob:` | `blob:` |

A pasted snippet is an inline script, so `script-src` also needs its SHA-256 hash, a nonce or `'unsafe-inline'`. Fullstory advises against the last. The hash changes with any edit, even a trailing space; the browser console prints the right value when it blocks the script. If only the worker is blocked, capture carries on.[^5]

## 4. Check it

Open your site, then the browser console, and run `FS('getSession')`.[^6]

- **A link**: capture is running. The session shows up in Fullstory within seconds, but search can take 5 to 30 minutes to find it.[^7]
- **`null`**: capture is blocked or turned off. In the **Network** tab, find the request to `page` and read its [reason code](doc:fullstory/troubleshoot/common-problems#capture-is-blocked).[^6]
- **`FS is not defined`**: the snippet did not run on this page.[^6]

On snippets older than 2.0 the call is `FS.getCurrentSessionURL()`.[^6]

## Pass the session link to other tools

Error trackers and chat tools usually want the replay link. `FS('getSession')` returns nothing until capture has begun, so use `FS('getSessionAsync')`, which waits.[^8] With npm, `init` also takes a second argument, a function that receives `sessionUrl` when the session starts.[^3]

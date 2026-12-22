---
title: "GTM container problems"
group: "When data is missing or wrong"
order: 9
summary: "Inspect a Tag Manager container from outside, without access to the account: does it load, is it the right one, and which version is live."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.googletagmanager.com/gtm.js?id=GTM-5CVQBG
    quotes:
      - "\"resource\": { \"version\":\""
      - "\"macros\":[{\"function\":"
      - "\"tags\":[{\"function\":"
      - "\"predicates\":["
  - url: https://www.analyticsmania.com/post/google-tag-manager-404-error/
    quotes:
      - "Your browser is requesting data from Google's servers although that container is still not published yet"
  - url: https://www.analyticsmania.com/post/google-tag-manager-firing-twice/
    quotes:
      - "it sends two requests to Google Tag Manager"
  - url: https://content-security-policy.com/examples/blocked-csp/
    quotes:
      - "It might show up in the status column as (blocked:csp)"
  - url: https://blog.openreplay.com/fix-err_blocked_by_client-chrome/
    quotes:
      - "Browser extensions (especially ad blockers and privacy tools) are the most common cause"
---

You can check most container faults from a browser, without a login to Google Tag Manager. This page covers that outside view. If you have access to the account, go to [common problems](doc:google-tag-manager/troubleshoot/common-problems) or [a tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing).

## Does it load?

Open the developer tools on the **Network** tab, filter for `gtm.js` and reload.

| Result | Meaning |
|---|---|
| Status 200, once | The container loads. Check the version below |
| No request | The snippet is not on this template, or a consent tool is holding it back |
| 404 | The container has never been published,[^2] or the ID is wrong. A made-up ID returned 404 when we tried one on December 22, 2026 |
| `(blocked:csp)` | The site's [security policy](doc:google-tag-manager/setup/content-security-policy) forbids it[^4] |
| `ERR_BLOCKED_BY_CLIENT` | Usually an extension in your own browser, such as an ad blocker[^5] |
| Two requests, same ID | Installed twice, unless you are in preview mode, which makes two requests by itself[^3] |
| Two requests, different IDs | Two containers. Find out who owns the second |

A site can load the container [through its own domain](doc:google-tag-manager/setup/google-tag-gateway) under another path. If nothing matches `gtm.js`, search all responses for `GTM-`.

## Which version is live?

"I published it" and "it is live on the site" are different claims. The container file settles it. Near the top, the published version number is written in plain text:[^1]

```text
"resource": {
  "version":"514",
```

Copy the full address of the `gtm.js` request from the Network tab, open it in a new tab and compare the number with the **Versions** page in Tag Manager. Google does not document this. We read it in a public container's file on December 22, 2026.

| The number is | Then |
|---|---|
| The one you published | The container is up to date. Look at the tag, not at publishing |
| Older | You published another container, or your browser or a proxy holds an old copy. Reload with the cache disabled |
| Newer | Someone has published since. Read their version before you change anything |

The same file holds the container's tags, trigger rules and variables,[^1] so anyone can read them. Never put a password or a secret API key in a tag.

## The right container?

Copy the ID from the page and compare it with the one in the account. Mix-ups happen after a redesign, an agency change or a copied staging site. If nobody can open the container that is live, you cannot fix it: install a new one you control, rebuild the tags you need, and remove the old snippet in the same release so that nothing is [counted twice](doc:concepts/tracking/duplicate-events).

---
title: "How to debug"
summary: "Find where tracking breaks by checking five points in order, and see from outside, without account access, whether a container loads and which version is live."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/gtagjs
    quotes:
      - "If you see requests to googletagmanager.com, your tag is firing."
      - "Filter for requests to googleadservices.com or googlesyndication.com."
      - "Google Analytics: Filter for requests to google-analytics.com or analytics.google.com."
      - "Floodlight: Filter for requests to doubleclick.net."
      - "If you use server-side tagging, check network requests on your tagging server instead of in the browser."
  - url: https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
    quotes:
      - "Displays all events in the Data Layer"
      - "The green checkbox indicates that the condition was met. Otherwise, a red X appears."
      - "Displays detailed information about variables in the selected event"
  - url: https://www.analyticsmania.com/post/google-tag-manager-debugging-tips/
    quotes:
      - "this does not mean that the data was sent to another tool"
      - "Check the Network tab in your browser's Developer Tools."
      - "Check real-time reports or debugview if they exist in your tool of choice."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "fetches the value stored in GTM's data model for variable name keyName"
      - "you also overwrite the custom .push() listener added by the container library"
      - "the GTM container library also caps the length of the dataLayer structure at 300"
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To save requests across page loads, check the Preserve log checkbox on the Network panel."
  - url: https://www.analyticsmania.com/post/tag-in-google-tag-manager-is-not-firing/
    quotes:
      - "If the campaign (and Tag Firing Schedule) has ended, the tag will not fire even if GTM trigger conditions are met"
      - "a tag was not firing because of the Adblocker installed in a browser"
      - "If a user denies consent, GTM's built-in checks will prevent the tag from firing."
  - url: https://north-digital.eu/blog/gtm-tag-coverage-and-tag-diagnostics
    quotes:
      - "Tag Diagnostics scores the quality of that tag and lists the issues attached to it"
      - "The summary holds up to 10,000 pages"
      - "Only one administrator detected"
      - "when a CSP does not allowlist Google's measurement endpoints"
      - "a list of issues that includes consent failures, misplacement and missing tags"
      - "use the three-dot menu on the action item, click Dismiss and pick a reason"
      - "not every alert can be dismissed"
      - "and not the individual tags that are part of a container's configuration"
  - url: https://www.simoahava.com/analytics/new-preview-mode-google-tag-manager/
    quotes:
      - "Go to the Versions tab in the Google Tag Manager user interface"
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
order: 1
---

Data passes five points. Check them in order and stop at the first that fails, because every later point depends on it.

| Point | How to check | If it fails |
|---|---|---|
| 1. The container loads | Network tab, filter `gtm.js`: a successful request to `googletagmanager.com`[^1] | [Read the `gtm.js` request](#check-the-container-from-outside) |
| 2. The event arrives | Type `dataLayer` in the console and look for your event | The site's code, not GTM |
| 3. The trigger matches | [Preview](doc:google-tag-manager/use/preview), select the event, open the tag: a red X marks the condition that failed[^2] | [Tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing) |
| 4. The values are right | Preview, Variables tab, on the same event[^2] | [Data layer](doc:google-tag-manager/setup/data-layer) |
| 5. The vendor accepts it | Network tab, then the vendor's debug view. "Fired" in preview does not prove the data was sent[^3] | The tag's settings or the vendor |

## Check the container from outside

You can do this without a login to Tag Manager. Filter the Network tab for `gtm.js` and reload. [The install page](doc:google-tag-manager/setup/install#check-that-it-loads) explains the usual results. Three need more care:

- **404.** The ID is probably wrong: a made-up one returned 404 when we tried it on December 22, 2026. In 2021 Analytics Mania gave another cause, a container that was never published.[^10] Suspect this only in an old container, because new ones [start with a published version](doc:google-tag-manager/setup/install#check-that-it-loads).
- **Two requests.** With the same ID, first leave preview mode, which makes two requests by itself.[^11] If there are still two, the snippet is installed twice. With different IDs, there are two containers. Find out who owns the second.
- **No request.** The site may load the container [through its own domain](doc:google-tag-manager/setup/google-tag-gateway) under another path. Search all responses for `GTM-`.

Compare the ID on the page with the one in your account. They can differ after a redesign, an agency change or a copied staging site. If nobody can open the live container, install one you control, rebuild the tags you need and remove the old snippet in the same release, so that nothing is [counted twice](doc:concepts/tracking/duplicate-events).

## Read the live version

The container file shows which version visitors get. Near the top, the published version number is in plain text:[^9]

```text
"resource": {
  "version":"514",
```

Open the full address of the `gtm.js` request in a new tab and compare the number with the **Versions** page. Google does not document this. We read it in a public container's file on December 22, 2026.

| The number is | Then |
|---|---|
| The one you published | Publishing worked. Look at the tag |
| Older | You published another container, or your browser or a proxy holds an old copy. Reload with the cache disabled |
| Newer | Someone has published since. Read their version before you change anything |

The file also holds the container's tags, trigger rules and variables,[^9] and anyone can read it. Never put a password or a secret API key in a tag.

## Useful in the console

```javascript
// Which containers are running?
Object.keys(window.google_tag_manager || {}).filter(function (k) { return /^(GTM|G|AW|DC|GT)-/.test(k); });

// Recent events, in order
dataLayer.map(function (e) { return e.event || e[0]; }).filter(Boolean);

// What GTM currently holds for a key (use your own ID)
google_tag_manager['GTM-XXXXXXX'].dataLayer.get('ecommerce');
```

The last one reads GTM's own store of values, not the `dataLayer` array. The array keeps only the latest 300 entries, so on a long visit the first events are gone. Both come from Simo Ahava's notes, so use them for debugging and not in your site's code.[^4]

To see pushes as they happen, use the event list in preview.[^2] Do not overwrite `dataLayer` or its `push` from the console: GTM puts its own listener on that function, and without it tags stop firing.[^4]

## Requests to look for

Google lists these filters for its own products:[^1]

| Tool | Filter |
|---|---|
| Google Analytics 4 | `google-analytics.com` or `analytics.google.com` |
| Google Ads | `googleadservices.com` or `googlesyndication.com` |
| Floodlight | `doubleclick.net` |

With [server-side tagging](doc:google-tag-manager/setup/server-side), look for these on the tagging server instead of in the browser.[^1] For other vendors, look up the address in their documentation.

Tick **Preserve log**, or requests sent just before a page change disappear from the list.[^5]

## It works in preview but not live

1. It was never published, or only to an environment. Look at the live version under **Versions**,[^8] and [compare it with the file on the site](#read-the-live-version).
2. Your visitors have a cached copy. When we requested `gtm.js` on December 23, 2026, its header let browsers reuse it for 15 minutes (`max-age=900`).
3. You accepted the cookie banner and they did not. A tag's consent checks can hold it back.[^6]
4. They use an ad blocker.[^6]
5. A trigger or lookup table depends on the Debug Mode variable, which is [true only in preview](doc:google-tag-manager/use/preview#keep-test-data-out).

## It stopped on a date

First check whether the tag has a firing schedule that ended.[^6] Then open **Versions** and compare the version published nearest that date with the one before. If nothing was published, check the site's release history, consent tool, vendor status and browser updates.

Narrow the break to the smallest affected group before rolling back a container.

| Pattern | First comparison |
|---|---|
| Only one page template stopped reporting | Compare the installed snippet and data layer with a working page. |
| Events still arrive, but one field disappeared | Compare the event payload and variable name before and after the change. |
| Only one destination stopped receiving purchases | Trace the same order through each outgoing tag in [Preview](doc:google-tag-manager/use/preview). |
| The web tag sends the order to a tagging server | Check the [incoming and outgoing server requests](doc:google-tag-manager/use/server-containers#find-where-a-purchase-lost-its-currency) separately. |

Record the last good event and the first known failure with their time zones. A daily total can hide a change that occurred halfway through a day.

## Built-in checks

Google has two tools that watch the live site. The details here come from North Digital's guide:[^7]

- **Tag Diagnostics** scores the installation and lists faults: missing tags, consent problems, only one administrator, requests blocked by your security policy. Most issues that do not apply can be dismissed.
- **Tag coverage** lists pages with and without a tag, up to 10,000.

Coverage only says whether the snippet loaded, not what the individual tags in your container did.[^7] A page can count as tagged and still have a conversion tag that never fires.

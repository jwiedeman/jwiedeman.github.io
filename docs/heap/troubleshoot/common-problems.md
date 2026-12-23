---
title: Common problems
summary: Symptom, cause and fix for missing data, lost early calls, events that drop to zero, inflated sessions, missing campaign data, merged or split users, and disappearing properties in Heap.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/install-heapjs
    quotes:
      - "Normal latency is under 30 minutes."
      - 'you might end up with heap.load("YOUR_APP_ID") which won''t work'
      - "make sure that the correct app_id is included in the <script> so that data is being sent to the correct place"
      - "Spikes in session counts, many new single-session users, or users that have many sessions containing a single pageview"
      - "duplicate sessions will be generated within Heap"
      - "must be loaded securely (via HTTPS, not HTTP), and you must have the secureCookie flag set to true"
  - url: https://developers.heap.io/docs/web
    quotes:
      - "Including both in script-src ensures EU installations work correctly and avoids CSP blocking."
      - "it's advisable to set the enableSecureCookies option to true"
      - "used by Heap SDK to send events"
      - "logLevel: 'none' | 'trace'"
  - url: https://developers.heap.io/docs/google-tag-manager
    quotes:
      - "Make sure you published the container after saving the trigger."
      - 'Encountering a "heap.push is not a function" error?'
      - "Make sure that the Heap script is only getting loaded once."
      - "if a user navigates away from the page before Heap loads, that data point will be lost"
      - "calls to identify or addEventProperties, can get dropped"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Aborts Heap initialization if storage is not accessible"
      - "Bug fix on cross domain iFrames causing session spike"
  - url: https://developers.heap.io/docs/frequently-asked-questions
    quotes:
      - "This is not currently supported. We recommend replacing the existing script with the new one to avoid any unexpected behavior."
  - url: https://www.heap.io/platform/governance
    quotes:
      - "Event definitions that haven't collected data in 72 hours are automatically surfaced to admins for repair or archival."
  - url: https://www.heap.io/blog/how-autocapture-actually-works
    quotes:
      - "create a Combo Event that merges the old version with the new version"
  - url: https://developers.heap.io/reference/identify
    quotes:
      - "This will destroy the integrity of your data and cannot be undone."
  - url: https://developers.heap.io/docs/using-identify
    quotes:
      - "Heap does not allow you to change an already applied identity or assign multiple identities to the same user."
      - "both devices will have different cookies"
  - url: https://developers.heap.io/reference/addeventproperties
    quotes:
      - "there is a 4k limit on the sum of cookies per domain, and that properties may be dropped if the limit is exceeded"
  - url: https://www.heap.io/pricing
    quotes:
      - "You'll need to do this before you can view your data again."
  - url: https://developers.heap.io/docs/shadowdom
    quotes:
      - 'when the shadow root is set to "closed," we only capture click events propagated to the regular DOM host element'
  - url: https://developers.heap.io/docs/plugin-framework-heap-event-schema
    quotes:
      - "UTM source parameter of the first page of the session"
order: 1
---

## No data at all

Wait half an hour first: Heap calls a delay of up to 30 minutes normal.[^1] Then open the console and work down this list.

| Cause | Fix |
|---|---|
| The snippet still says `YOUR_APP_ID`, or has another environment's ID[^1] | Compare it with [[fact:heap#projects_path]] |
| Content Security Policy errors in the console | Allow the [hosts for your data center](doc:heap/setup/install#3-content-security-policy). EU accounts need `cdn.us.heap-api.com` as well as the EU hosts[^2] |
| Tag manager container saved but not published[^3] | Publish it |
| The browser blocks cookies and storage | Heap stops itself from starting.[^4] Those visitors cannot be measured in the browser |
| heap.js 4 and 5 on the same site | Not supported.[^5] Keep version 5 |

If the snippet loads but events look wrong, set `logLevel: 'trace'` in `heap.load()` on a test site to see what Heap is doing.[^2]

## "heap.push is not a function"

The Heap script is loading twice. In Google Tag Manager, set the tag to fire once per page,[^3] and check that the snippet is not also in the page template.

## Short visits or identify calls are missing

This is typical of an install through a tag manager. Visitors who leave before the tag loads are lost, and `identify` or `addEventProperties` calls made before then can be dropped.[^3] Move the snippet into the `<head>` of the page.

## An event dropped to zero

A release probably changed the element the definition points to. Heap flags definitions that have received nothing for 72 hours.[^6] The raw clicks are still there: define the new version of the element and merge both with a Combo Event.[^7] If submits or field changes never appeared, check for a closed shadow root, where Heap captures only clicks.[^12]

## Too many sessions, each with one page view

Look first for Heap running inside an iframe without secure cookies. In a third-party frame that creates duplicate sessions.[^1] Serve the page and the frame over HTTPS and turn secure cookies on. The option is `enableSecureCookies: true` in heap.js 5[^2] and `secureCookie: true` in heap.js 4.[^1] [Check the version](doc:heap/setup/install#4-check-it) as well: 5.1.4 fixed a session spike from cross-domain iframes.[^4]

## Campaign data is missing

UTM values are taken from the first page of a session.[^13] They stay empty if a redirect strips the query string before that page loads, or if the tagged link was opened during a session already under way. Test campaign links in a private window, and check that the parameters are still in the address bar when the page settles.

## Users merged by mistake

`identify()` was called with a value several people share, such as a test login or a company name. Heap says this cannot be undone.[^8] Fix the code at once to limit the damage, then follow the rules in [identify users](doc:heap/setup/user-id).

## One person counted twice

Each device has its own anonymous user until it is identified, and an identity cannot be changed afterwards.[^9] Two users with different identities can mean your code switched from one kind of ID to another.

## Event properties disappear

Properties set with `addEventProperties` live in a cookie. All cookies on a domain share about 4 KB, and Heap may lose properties beyond that.[^10] Set fewer, or turn on [cookie compression](doc:heap/setup/install#what-it-stores-in-the-browser).

## Reports are locked

You have passed your plan's monthly sessions. Collection continues, but you cannot view data again until you upgrade.[^11]

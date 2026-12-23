---
title: Common problems
summary: Countly faults as symptom, cause and fix, from an empty request log and missing events to duplicate users, lost consent, blocked requests and a locked Flex server.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226697504412.json
    quotes:
      - "If the request is here, it arrived. If it is not, it never reached this server"
      - "the Automatic default stops logging as soon as traffic gets heavy"
      - "On a busy one it can be under a minute."
      - "set the state to Always on for the duration of the test"
      - "A rule can match by exact key, by substring or by regular expression"
      - "the entry shows the request without that event rather than showing it being dropped"
      - "An All requests rule set to block all, with no condition, cancels every request for the project."
      - "Check the Problems tab."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "This would prevent running any functionality without proper consent"
      - "all previously given consent will be removed"
      - "It will persistently save settings to prevent tracking after page reloads."
      - "the SDK sends its requests with the POST method by default"
      - "it doesn't make the request invisible or immune to blocking"
      - "To include your bots to be also ignored by the Countly Web SDK you have to include 'CountlySiteBot' in your userAgent string."
      - "all requests would be checked for the validity of the"
      - "these methods operate on the memory layer"
      - "they would be perceived as a new user"
      - "The SDK then makes a short series of requests to your Countly server"
      - "Connection tests need Countly server 26.01.8 or later."
      - "Open SDK Debugger"
      - "Incognito mode prevents the browser from storing cookies and other site data"
      - "The other site uses the ID from the URL only when it has no device ID stored for the visitor yet."
      - "it will also create a new user with this new ID if it does not exist"
      - "The requests recorded in offline mode wait in the browser's local storage."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/25255657431836.json
    quotes:
      - "If a required domain is missing, the request will fail even if the Web SDK is configured correctly."
      - "Countly server may fail in modern browsers"
      - "Common culprits include Cloudflare, AWS WAF, corporate proxies, or strict firewall rules"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/25255142699676.json
    quotes:
      - "This is intentional, as Countly cannot know in advance which domains will be used by"
      - "allows API requests from"
      - "API access will only work for domains explicitly configured in application settings"
  - url: https://countly.com/learn/track-custom-events
    quotes:
      - "different casing or a trailing space makes a different event"
      - "a project counts only so many event keys: 500 by default in Countly"
      - "so a late upload can land on an earlier day than the one it arrived"
  - url: https://countly.com/learn/server-side-event-tracking
    quotes:
      - "A nightly job that sends without a timestamp puts a day of orders at 2 a.m."
      - "If the server sends its own ID, its events become a second, empty user."
      - "If the app and the server both send the same purchase, revenue doubles."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/22936845192860.json
    quotes:
      - "The server will be locked if you go over the threshold MAU limit. You can login but no data will be visible."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/21273428876700.json
    quotes:
      - "If you have set a salt for checksum in your SDK but did not set it at your server or mistyped it, and vice-versa"
      - "a cohort can take minutes up to hours to process"
      - "(Countly Server 26.01.8 or later; Web SDK 26.8.0 or later)"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "A project created in the wrong timezone reports correct data on the wrong days."
      - "It is data landing in someone else's project, or being refused."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30394433229084.json
    quotes:
      - "The server refuses to make an unplanned event visible"
      - "because the lifecycle statuses, the segment metadata, the validation records and the transformation engine all live in the extended plugin"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30329437229596.json
    quotes:
      - "While it is off, your SDKs gather no data."
order: 1
---

Start with the app's **Incoming Data** log. If the request is there, it arrived; if not, it never reached the server.[^1] First make sure the log is running. Its default mode, Automatic, stops when traffic gets heavy, and on a busy app the entries it keeps can cover less than a minute. Set it to **Always on** while you test.[^1]

## No requests arrive

Turn on `debug: true` and look at the browser's console and network tab.

| Cause | Fix |
|---|---|
| `track_sessions` and `track_pageview` never called | Add them after `init` |
| Wrong app key or server URL | Copy both again. A wrong key can also send data to another app[^9] |
| `require_consent` is on and `add_consent` was not called on this page[^2] | Pass the stored consent on every page load |
| Consent vanished after an ID change or offline mode[^2] | Call `add_consent` again |
| `opt_out` was called in this browser earlier; it is remembered[^2] | Call `opt_in`, or clear the site's storage |
| `offline_mode` is on and was never ended | Call `disable_offline_mode` with the ID |
| **Allow tracking** is off in the SDK settings on the server, which stops all collection[^11] | Turn it on, or remove the setting |
| HTTPS page, HTTP server[^3] | Put the server on HTTPS |
| A firewall, proxy or CDN in front of the server[^3] | Allow `OPTIONS` and cross-origin requests to `/i` and `/o` |
| Ad blocker | Expect some loss. The SDK sends with POST, which helps a little but does not prevent blocking[^2] |

**CORS errors.** Countly accepts any origin by default.[^4] The error therefore usually means that someone removed the wildcard header, or that something in front of Countly blocks the request. If the wildcard is gone, each app needs its exact origins, with protocol and subdomain, in **Access Control Origin** in the app's settings.[^3]

From server 26.01.8 and web SDK 26.8.0, **Open SDK Debugger** in a user's profile can run a connection test in that person's browser.[^8]

## Requests arrive, but nothing is counted

- **A filtering rule blocks everything.** An "All requests" rule without a condition cancels every request for the app.[^1]
- **The salt does not match.** It must be the same in the SDK and on the server, or missing in both.[^8]
- **The entry has a problem.** Open it and read the **Problems** tab.[^1]

## An event is missing

- **The key differs.** Another capital letter or a trailing space makes another event.[^5]
- **A filtering rule dropped it.** Rules can match part of a key or a regular expression, and so catch more than intended. The log does not show the drop: the entry just appears without the event.[^1]
- **The app is full.** It stores [500 event keys by default](doc:countly/setup/track-events#keep-the-number-of-keys-small),[^5] usually used up by values built into keys.
- **The event is unplanned.** On servers with Drill, an unplanned event in Data Manager cannot be made visible until it has a status.[^10]

## Events appear on the wrong day

An offline device sends its events later with their original time, so they land on an earlier day.[^5] Server jobs that send without `timestamp` do the opposite and date everything at the moment they ran.[^6] If every day is shifted, check the app's time zone.[^9]

Cohorts are slow by nature. They can take minutes to hours to update.[^8]

## The same person is two users

- Each domain and subdomain has its own storage. See [Cross-domain tracking](doc:countly/setup/cross-domain).
- `set_id` was called when the current ID was already one you supplied, so [nothing merged](doc:countly/setup/identify-users#at-login).[^2]
- The server sent events with a different device ID.[^6]
- Private browsing gives a new ID on each visit.[^2]

## Revenue is doubled

The app and the server both send the same purchase.[^6] Choose one source per event.

## A timed event has no duration

`start_event` keeps its timer in memory, so a reload in between loses it.[^2]

## Your own crawler is counted

The SDK skips known bots by user agent. Add `CountlySiteBot` to yours.[^2]

## The Flex dashboard shows no data at all

Countly's FAQ says a Flex server that passes its tier of monthly active users is locked: you can sign in but see nothing.[^7] Raise the tier in your Flex account; see [Plans](doc:countly/admin/plans#going-over-the-flex-tier).

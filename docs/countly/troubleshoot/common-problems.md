---
title: Common problems
summary: Countly faults as symptom, cause and fix, from no data and missing events to duplicate users, lost consent and blocked requests.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
  - https://countly.com/learn/track-custom-events
  - https://countly.com/learn/server-side-event-tracking
  - https://support.countly.com/hc/en-us/articles/360036862332-Installing-the-Countly-Server
order: 1
---

Start every investigation in the app's **Incoming Data** log, which shows each request's query, headers and the server's reply. It keeps only the latest 1,000 requests and pauses under heavy traffic in its default mode; set it to always on while testing.

## No data at all

| Cause | Fix |
|---|---|
| `track_sessions` and `track_pageview` never called | Add them after `init` |
| Wrong app key or server URL | Copy both again from the dashboard |
| `require_consent` on, but `add_consent` never called on this page | Pass the stored consent on every page load |
| `opt_out` was called in this browser earlier | Call `opt_in`, or clear the site's storage |
| Ad blocker | Expect some loss; the SDK sends with POST by default, which helps a little |
| Server's CORS or HTTPS setup | On a self-hosted server, check HTTPS and allowed origins |
| `offline_mode` on and no ID ever supplied | Call `disable_offline_mode` with the ID |

Turn on `debug: true` to watch the queue and each request in the console.

## An event is missing

The request arrived but the event is not in reports:

- The key differs from the plan: different capitals, a trailing space.
- A filtering rule dropped it. Rules matching by substring or regular expression catch more than intended.
- The app has hit its limit of event keys (500 by default, per Countly), usually because values were built into keys.

## Events appear on the wrong day

Events are queued and sent in batches; an offline device sends them later with their original time, so they can land on an earlier day. Server jobs that send without `timestamp` date everything at the moment they ran.

## The same person is two users

- Each domain and subdomain has its own storage; pass `cly_device_id` or use the same login ID. See [Cross-domain tracking](doc:countly/setup/cross-domain).
- `set_id` was called when the current ID was already one you supplied, so nothing merged.
- Server events used a different device ID.
- Private browsing, or `storage: 'none'`, gives a new ID each visit.

## Revenue is doubled

Both the app and the server send the same purchase. Choose one source per event.

## A timed event has no duration

`start_event` keeps its timer in memory, so a reload in between loses it.

## Your own crawler is counted

The SDK ignores known bots by user agent. Add `CountlySiteBot` to your bot's user agent.

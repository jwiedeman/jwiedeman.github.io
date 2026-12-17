---
title: Common problems
summary: Symptom, cause and fix for missing events, EU or India data that never arrives, duplicate or split users, missing history, ad blockers and unexpected bills.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-best-practices/debugging
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/privacy/eu-residency
  - https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
  - https://docs.mixpanel.com/reference/import-events
  - https://docs.mixpanel.com/docs/pricing
  - https://docs.mixpanel.com/docs/data-governance/lexicon
  - https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-core.js
order: 1
---

## Find the fault first

1. Turn on debug mode: add `debug: true` to `init`, or run `mixpanel.set_config({debug: true})` in the console if you used the snippet.
2. In the browser's Network tab, filter for `mixpanel` and trigger the event. Look at the response and the `token` in the payload.
3. In Mixpanel, open **Events** and filter to your own `distinct_id` (run `mixpanel.get_distinct_id()` in the console). The Mixpanel browser extension shows events as they are sent.

Use a development project for this, not production.

## No events at all

| Cause | Fix |
|---|---|
| Wrong project token | Compare the token in the request with [[fact:mixpanel#token_path]] |
| EU or India project, US host | Set `api_host`; see [install](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects). Data sent to the wrong region is dropped |
| Visitor opted out, or Do Not Track | `mixpanel.has_opted_out_tracking()` returns true; check your consent code |
| Ad blocker | Requests to `api-js.mixpanel.com` fail. Route through a [proxy](doc:mixpanel/setup/server-side#other-routes-in) |
| Content Security Policy | The console shows a CSP error; allow the script host `cdn.mxpnl.com` and the API host the SDK posts to |

## Some events missing

- **Hidden or dropped in Lexicon.** Hidden events are stored but not offered in menus; dropped events are not stored. Check Lexicon.
- **Old timestamps.** Events more than [[fact:mixpanel#track_window]] old sent through the SDK or `/track` are refused. Use `/import`.
- **Not in the dropdown.** New names can take a while to appear in menus. Type a search, then choose **Refresh** in the dropdown.
- **Wrong case.** `Signup` and `signUp` are different events.
- **Page closed first.** An event sent as the page unloads (a link click to another site) may never leave. The SDK's `track_links()` helper, or the `send_immediately` option on `track()`, is meant for these cases.

## Every event counted twice

The SDK is loaded twice: once by a snippet and once by a tag manager, CDP or plugin. Remove one. For server events, make sure retries reuse the same `$insert_id`.

## One person shows as two users, or two as one

| Symptom | Cause | Fix |
|---|---|---|
| Sign-up funnel breaks at log-in | `identify()` called but no event sent afterwards, or called with a different ID on web and app | Send an event after `identify()`; use your database ID everywhere |
| Many people merged into one | `identify()` called with a shared or fixed value | Identify only with a unique, permanent database ID |
| Second person on a shared computer not merged | No `reset()` at log-out; the device ID already belongs to the first person, and events carry `$identity_failure_reason` `errAnonDistinctIdAssignedAlready` | Call `reset()` at log-out |
| Funnel across log-in shows drop-offs today | The device-to-user link can take up to 24 hours to reach every report | Wait a day before judging |
| Server events are separate users | Server sends a different ID | Send the same `$user_id` |

Under Simplified ID Merge, two user IDs can never be merged and a user ID cannot be changed. A person whose email was their ID becomes a new user when the email changes.

## Numbers change from day to day

Late or imported events were not there yet when you first looked. Reports are calculated from whatever has arrived.

## The bill jumped

Check Organization Settings → Plan Details & Billing → Data Usage, then break down "All Events" by event name. Usual causes are Autocapture switched on, a loop that sends an event repeatedly, a bot, or a backfill (billed in the month it arrives). See [plans](doc:mixpanel/admin/plans#cut-the-bill).

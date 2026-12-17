---
title: Common problems
summary: Kissmetrics faults as symptom, cause and fix, from events that never arrive and reports that lag to merged people, duplicate counts and figures that disagree with Google Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/how-to-verify-that-kissmetrics-is-working-1
  - https://support.kissmetrics.io/docs/how-to-test-kissmetrics-is-tracking-by-using-your-browsers-developer-tools
  - https://support.kissmetrics.io/docs/data-discrepancies-1
  - https://support.kissmetrics.io/docs/squished-identities-multiple-identities-aliased-together
  - https://support.kissmetrics.io/docs/multiple-people-on-the-same-browser
  - https://support.kissmetrics.io/docs/identities
  - https://support.kissmetrics.io/docs/detecting-duplicates
  - https://support.kissmetrics.io/docs/implementing-kissmetrics-on-single-page-apps
  - https://support.kissmetrics.io/reference/introduction-1
order: 1
---

## How to check any event

1. Open **Live** and do the action yourself. It appears within seconds if it was received.
2. In the browser's Network tab, look for a request to `trk.kissmetrics.io/e`. Read its parameters: `_k` is the API key, `_p` the person, `_n` the event name.
3. A `200 OK` proves nothing on its own: the server always answers `200`. Compare `_k` with the site you are viewing.
4. Wait [[fact:kissmetrics#processing_delay]] before looking in reports.

## The event is in Live but not in reports

Reports lag by about 30 minutes; metric and population dashboards only every 24 hours. If it is still missing, you are probably in a different site (check the API key) or looking for a slightly different name.

## Nothing arrives at all

| Cause | Fix |
|---|---|
| Snippet missing, or below code that calls `_kmq` | Put the snippet first in the head. `ReferenceError: _kmq is not defined` means a call ran before it |
| Ad blocker or privacy extension | Test without one. Expect some loss in real traffic |
| Wrong API key, such as the test site's | Compare `_k` in the request with the site settings |
| Do Not Track respected and set in your browser | Turn off Do Not Track to test |
| Event Manager rule on a single-page app | Record the event in code from your router |
| Script hosted yourself | Event Manager rules do not reach a self-hosted copy |
| Server request missing `_p` or `_n`, or not URL-encoded | Fix the request; the API gives no error |

## One person appears as two

- **Merge not processed yet.** Identity merges run every six hours.
- **Different IDs from browser and server.** Use the same identity everywhere, or alias the two once.
- **Email changed** when email is the identity. Alias old and new.
- **A cross-domain `kmi` ID followed by `identify`.** IDs from links count as named, so alias first.

## Thousands of people appear as one

Code identified everyone with one value (`'anonymous'`, a placeholder email) or aliased a literal string. Fix the code at once. Past data in that profile cannot be split; clear the bad cookies in affected browsers as described in [Identify people](doc:kissmetrics/setup/identify-users#when-everyone-becomes-one-person).

## A second user's actions go to the first

On a shared computer, nobody called `clearIdentity` at logout, so the next visitor was recorded as the last person until they logged in.

## Events counted twice, or once when you sent two

Kissmetrics ignores a request only if person, event, timestamp and every property match exactly. Two identical server calls in the same second count once; a retry a second later counts twice. Send `_t` and `_d=1` with server events you may resend.

## Numbers differ from Google Analytics

Kissmetrics counts people, Google Analytics counts users per device and sessions; bot filtering, blockers and session rules also differ. Kissmetrics does not calculate bounce rate, exits or time on site at all. Compare trends, not totals, and check revenue against your own database.

## Your own site is listed as a referrer

A new visit started after 30 minutes idle, or the visitor crossed between your domains without the ID being passed. See [Cross-domain tracking](doc:kissmetrics/setup/cross-domain).

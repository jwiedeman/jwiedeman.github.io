---
title: Common problems
summary: Kissmetrics faults as symptom, cause and fix, from events that never arrive and reports that lag to merged people, duplicate counts and figures that disagree with Google Analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/how-to-test-kissmetrics-is-tracking-by-using-your-browsers-developer-tools
    quotes:
      - "trk.kissmetrics.io/e: for recording an event"
      - "_k: the API key"
      - "_p: the person/identity doing the event"
      - "Does the API key match the one for the Kissmetrics site you're using?"
  - url: https://support.kissmetrics.io/reference/api-specifications-1
    quotes:
      - "we'll respond with a 200 OK status, even if some of these parameters are \"incorrect\""
  - url: https://support.kissmetrics.io/docs/troubleshooting-kissmetrics-live
    quotes:
      - "Live does not show you what happened before you opened the tab."
      - "If you are expecting certain events to appear, check that they are not hidden in the Event Library."
      - "Live will not show repeat requests on these URLs"
      - "Within 2-6 hours from the moment an event is triggered"
  - url: https://support.kissmetrics.io/docs/how-recent-is-my-data-1
    quotes:
      - "Updated around every 24 hours."
      - "As up-to-date as the last time we've processed data (about 30 minutes)."
  - url: https://github.com/kissmetrics/km-installer/blob/main/skills/SKILL.md
    quotes:
      - "the key is valid but the product's script was never published"
      - "or an ad-blocker in the test browser"
  - url: https://support.kissmetrics.io/docs/installing-km-code-on-top-vs-bottom-of-the-page
    quotes:
      - "This order causes JavaScript errors: \"ReferenceError: _kmq is not defined\""
  - url: https://support.kissmetrics.io/docs/ip-blocking-and-filtering
    quotes:
      - "There is no way to exclude certain data after the fact."
  - url: https://support.kissmetrics.io/docs/implementing-kissmetrics-on-single-page-apps
    quotes:
      - "Kissmetrics will believe it is still on the page that was initially loaded"
  - url: https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
    quotes:
      - "The Event Manager will not work since it will update only your hosted JavaScript file."
  - url: https://github.com/kissmetrics/kmts
    quotes:
      - "As of version 3.0, the default is true, which means data is saved to a local log file."
  - url: https://support.kissmetrics.io/docs/identities
    quotes:
      - "you will see two distinct users if the aliases have not been processed yet"
      - "Every 6 hours users who have had alias calls called on them are aliased together."
  - url: https://support.kissmetrics.io/docs/multiple-people-on-the-same-browser
    quotes:
      - "it treats these as two separate people"
      - "any activity before you call identify for the second user will be attributed to the first user"
      - "You can also call clearIdentity directly"
  - url: https://kissmetrics.io/product/track
    quotes:
      - "Safari caps first-party cookies at seven days, so a visitor returning after longer than that can be counted as new."
  - url: https://support.kissmetrics.io/docs/detecting-duplicates
    quotes:
      - "then we ignore any duplicates and count one instance only"
  - url: https://support.kissmetrics.io/docs/unique-visitors-in-google-analytics-vs-kissmetrics
    quotes:
      - "we can combine the activity from multiple browsers into one unique visitor"
      - "KM does not have such a filter built into it"
      - "a visitor (a human person) being represented by several unconnected Kissmetrics identities"
  - url: https://support.kissmetrics.io/docs/data-discrepancies-1
    quotes:
      - "your Kissmetrics events won't be fired when your site redirects users to a third party Authentication or Payment platform"
  - url: https://support.kissmetrics.io/docs/why-is-my-own-site-listed-as-a-referrer
    quotes:
      - "Is the Kissmetrics JavaScript on all of your pages?"
      - "the info about the [internet page] is lost during the redirect"
      - "Location Header redirects are done via server-side software"
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - "KM.gc(\"vs\",!0)||(b={URL:KM.u(),Referrer:KM.rf()||\"Direct\"}"
      - "var a=18E5,b;"
      - "window.navigator.sendBeacon(e,d.query)"
      - "KM_REFERRER:document.referrer"
      - "b._t=b._t||KM.ts()"
order: 1
---

## How to check any event

1. Open **Live**, then do the action yourself. Live shows nothing from before you opened it.[^3]
2. In the browser's Network tab, look for a request to `trk.kissmetrics.io/e`. Read its parameters: `_k` is the API key, `_p` the person, `_n` the event name.[^1] The library sends them with `sendBeacon`,[^18] so they are under **Payload**, not in the address.
3. Compare `_k` with the site you are viewing.[^1] A `200 OK` proves only that the server answered; it says the same to a wrong request.[^2]
4. Wait [[fact:kissmetrics#processing_delay]] before looking in reports.[^4]

## The event is in Live but not in reports

Reports lag by about 30 minutes, and metric dashboards by up to a day.[^4] An older help page says 2 to 6 hours.[^3] If it is still missing after that, you are probably looking at a different site (check the API key) or a slightly different event name.

## The event is sent but not in Live

It may be hidden: an event switched off in the Event Manager can disappear from Live as well. If you built the request by hand with a fixed `_t`, Live shows it once and ignores repeats.[^3]

## Nothing arrives at all

| Cause | Fix |
|---|---|
| Your key's script returns 403 | It was never published.[^5] [Check it](doc:kissmetrics/setup/install#2-check-that-your-script-exists) and contact support |
| `ReferenceError: _kmq is not defined` | A call ran before the snippet created the queue.[^6] Move the snippet higher |
| Ad blocker | Kissmetrics lists it as a common cause.[^5] Test without one, and expect some loss in real traffic |
| Wrong API key, such as the test site's | Compare `_k` in the request with the site settings |
| URL rule on a single-page app | Kissmetrics still sees the first page.[^8] Record the event from your router |
| Script hosted yourself | Event Manager rules do not reach a self-hosted copy[^9] |
| Ruby library, no cron job | By default it only writes to a log file.[^10] [Send directly or add the job](doc:kissmetrics/setup/server-side#libraries) |
| Server request missing `_p` or `_n` | Fix the request; the API gives no error[^2] |

## Signups or payments are missing

If people sign up or pay on another company's page, such as Facebook login or PayPal, your events do not fire there.[^16] Record the event from your server when the provider confirms it.

## One person appears as two

- **The merge has not run yet.** Identity merges run every six hours.[^11]
- **Two different names.** `identify` does not join one named ID to another.[^12] Use the same ID everywhere, or alias the two once.
- **Safari.** It keeps the cookie for at most seven days, so a returning visitor who does not log in can count as new.[^13]
- **A `kmi` link followed by `identify`.** [Alias first](doc:kissmetrics/setup/cross-domain#alias-at-signup-not-only-identify).

## Thousands of people appear as one

Code identified everyone with one value, or aliased them all to one value. Fix the code at once, then see [which of the two can be repaired](doc:kissmetrics/setup/identify-users#when-everyone-becomes-one-person).

## A second user's actions go to the first

On a shared computer, activity belongs to the last named person until someone else logs in. Call `clearIdentity` at logout.[^12]

## Events counted twice, or once when you sent two

Kissmetrics ignores a request if person, event, timestamp and every property match exactly.[^14] Times are in whole seconds, and the browser library stamps each call itself,[^18] so two identical events in the same second count once. A retry a second later counts twice, unless you [resend it with the original time](doc:kissmetrics/setup/server-side#resend-without-counting-twice).

## Numbers differ from Google Analytics

- **Kissmetrics is lower:** it joins one person's browsers after they are identified, or the snippet is missing on some pages or subdomains.[^15]
- **Kissmetrics is higher:** one person has several unconnected IDs, often across domains, or Google Analytics filters your office traffic. Kissmetrics has no built-in filter for internal addresses,[^15] and data cannot be excluded afterwards.[^7]

Compare trends, not totals, and check revenue against your own database.

## Your own site is listed as a referrer

- **Some pages lack the snippet.** The visitor arrived on one of those, so the first page Kissmetrics saw came from your own site.[^17]
- **A JavaScript redirect on the landing page.** The original referrer is lost. Redirect on the server instead.[^17]
- **A visit resumed after a pause.** The library starts a new visit after 30 minutes and records whatever page the browser came from, which is then one of yours.[^18]

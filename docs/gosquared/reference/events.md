---
title: Tracker settings and fields
summary: The documented _gs calls and set option in GoSquared's JavaScript tracker, with defaults, the reserved person properties, and how it measures time on page and bounces.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/docs/javascript-tracking-code/configuration/
    quotes:
      - "By default, cookieDomain will be the current domain (including subdomain)."
      - "_gs('set', 'anonymizeIP', false);"
      - "_gs('set', 'useCookies', true);"
      - "_gs('set', 'referrer', document.referrer);"
      - "_gs('set', 'trackHash', false);"
      - "_gs('set', 'trackLocal', false);"
      - "_gs('set', 'trackParams', true);"
      - "_gs('mainSiteTracker.set', 'trackParams', true)"
      - "In this instance you have the ability to pass a callback in the script configuration."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-pageviews/
    quotes:
      - "This will be resolved relative to the current URL."
      - "_gs('your-project-token', false);"
      - "document.title"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-events/
    quotes:
      - "_gs('event', 'Event Name', {"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/identify-users/
    quotes:
      - "Calling the identify function creates or updates a profile in People."
      - "_gs('unidentify');"
      - "email (required)"
      - "id (required if no email property)"
      - "Defaults to the gravatar for email."
      - "Set the date that the user first signed up for your service – ISO 8601 timestamp."
      - "When the user is being identified for the first time, this defaults to the current timestamp"
      - "An object containing company details (name, size etc)."
      - "An object of any other properties (custom properties)"
      - "Defaults to their Twitter bio if we can find it."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
    quotes:
      - "You can set properties on unidentified visitors"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/secure-mode/
    quotes:
      - "_gs('auth', 'PERSON_SIGNATURE');"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/track-transactions/
    quotes:
      - "_gs('transaction', 'transaction-id', {"
      - "// track immediately"
      - "transaction.track();"
      - "Transactions are a special type of event, used to track when a user has purchased something from you."
  - url: https://www.gosquared.com/docs/javascript-tracking-code/multiple-tracking-codes/
    quotes:
      - "You can also assign names to different tokens, and then scope actions to a specific project"
  - url: https://d1l6p2sc9645hc.cloudfront.net/gosquared.js
    quotes:
      - "/^utm_/.test(f[e])"
      - "localhost[\\/:]/"
      - 'F(p,"mousemove",c);F(p,"keydown",c);F(y,"scroll",c)'
      - "z(t(ha,a),15E3)"
  - url: https://www.gosquared.com/support/articles/930050-why-is-my-gosquared-analytics-data-different-to-google-analytics
    quotes:
      - "a small signal is sent to GoSquared at regular intervals to inform GoSquared that the visitor is still online"
  - url: https://www.gosquared.com/support/articles/2171527-engagement-trends-
    quotes:
      - "effectively putting the site to the background the visitor is then no longer counted as being engaged"
      - "We then assume that they are engaged for a further 15 seconds."
      - "we only class a visitor as having bounced if they have spent less than a minute of engaged time on the page"
order: 1
---

## Calls

| Call | Does |
|---|---|
| `_gs('GSN-…')` | Starts tracking the project and records a page view. Add `false` to skip the page view,[^2] or a name to label the tracker[^8] |
| `_gs('track', url, title)` | Records a page view. Both arguments are optional; the defaults are the current address and `document.title`[^2] |
| `_gs('event', name, data)` | [Records an event](doc:gosquared/setup/track-events)[^3] |
| `_gs('transaction', id, options, items)` | Records a purchase if `options` has `track: true`. Without it you get an object to add items to, and nothing is sent until you call its `track()`[^7] |
| `_gs('identify', props)` | [Identifies the visitor](doc:gosquared/setup/identify-users) and creates or updates a profile[^4] |
| `_gs('properties', props)` | Sets properties on a visitor who may still be anonymous[^5] |
| `_gs('unidentify')` | Stops tying new data to the person[^4] |
| `_gs('auth', signature)` | Passes the Secure Mode signature[^6] |
| `_gs('set', option, value)` | Sets an option below[^1] |
| `_gs(function () { … })` | Runs once the tracker has loaded[^1] |

## Options

Set these straight after the token. Names and defaults are GoSquared's.[^1]

| Option | Default | Effect |
|---|---|---|
| `anonymizeIP` | `false` | Shortens IP addresses. The snippet in the Setup Guide turns it on; see [Consent and privacy](doc:gosquared/setup/consent#reduce-it) |
| `cookieDomain` | Current domain, including subdomain | Set `.example.com` to [share visitors across subdomains](doc:gosquared/setup/cross-domain) |
| `useCookies` | `true` | `false` sets no cookies and makes some reports inaccurate |
| `referrer` | `document.referrer` | Overrides the referring address |
| `trackHash` | `false` | Counts `/page#section` separately from `/page` |
| `trackLocal` | `false` | Tracks `localhost` and `file://` pages |
| `trackParams` | `true` | Keeps query strings in page addresses |

Two details come from the code of version 6.9.1950 rather than the documentation. With `trackParams` off, `utm_` tags are still kept. And `trackLocal` recognizes only the name `localhost`,[^9] so a development site at `127.0.0.1` or `mysite.test` is tracked like a live one.

With several trackers on a page, prefix the call with the tracker's name, as in `_gs('appTracker.set', 'trackParams', false)`.[^1]

## Reserved person properties

Use these names with `identify` and `properties`.[^4]

| Property | Notes |
|---|---|
| `email` | The identifier |
| `id` | Alternative identifier; required if there is no `email` |
| `name`, `first_name`, `last_name`, `username` | `name` is built from the other two if you leave it out |
| `phone`, `description` | `description` falls back to the person's Twitter bio if GoSquared finds one |
| `avatar` | Absolute address of an image; falls back to Gravatar |
| `created_at` | Signup date in ISO 8601; defaults to the moment you first identify the person |
| `company` | An object, or use `company_name`, `company_size`, `company_industry`, `company_position` |
| `custom` | An object for everything else |

## How time and bounces are measured

The tracker signals at regular intervals while a page is open, so the last page of a visit has a real duration.[^10] Engaged time is stricter: it stops 15 seconds after the last activity, or when the page goes to the background.[^11] GoSquared's help counts scrolling and clicking as activity; the tracker's code listens for scrolling, mouse movement and key presses.[^9] A **bounce** is a visitor with less than a minute of engaged time, however many pages they saw. That is not the usual definition, so do not set GoSquared's rate beside another tool's.[^11]

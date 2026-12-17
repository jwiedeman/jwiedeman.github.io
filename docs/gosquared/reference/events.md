---
title: Tracker settings and fields
summary: Every documented _gs call and set option in GoSquared's JavaScript tracker, with defaults, and the reserved person properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/docs/javascript-tracking-code/configuration/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-pageviews/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-events/
  - https://www.gosquared.com/docs/javascript-tracking-code/identify-users/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
  - https://www.gosquared.com/docs/javascript-tracking-code/secure-mode/
order: 1
---

## Calls

| Call | Does |
|---|---|
| `_gs('GSN-…')` | Starts tracking the project and records a page view. Add `false` as a second argument to skip the page view, or a name to label a second tracker |
| `_gs('track', url, title)` | Records a page view; both arguments optional |
| `_gs('event', name, data)` | Records an event |
| `_gs('identify', props)` | Identifies the visitor and creates or updates a profile |
| `_gs('properties', props)` | Sets properties without identifying |
| `_gs('unidentify')` | Forgets the identified person in this browser |
| `_gs('auth', signature)` | Secure Mode signature for the identified person |
| `_gs('set', option, value)` | Sets an option below |
| `_gs(function () { … })` | Runs once the tracker has loaded |

## Options

| Option | Default | Effect |
|---|---|---|
| `anonymizeIP` | `false` | Shortens IP addresses before storing them |
| `cookieDomain` | Current domain, including subdomain | Set `.example.com` to share visitors across subdomains |
| `useCookies` | `true` | `false` sets no cookies; new versus returning becomes inaccurate |
| `referrer` | `document.referrer` | Override the referring address |
| `trackHash` | `false` | Count `/page#section` as its own page |
| `trackLocal` | `false` | Track `localhost` and `file://` pages |
| `trackParams` | `true` | Keep query strings in page addresses |

With two trackers, prefix the call with the tracker's name, for example `_gs('appTracker.set', 'trackParams', false)`.

## Reserved person properties

`email` (the identifier), `id` (an alternative identifier), `name`, `first_name`, `last_name`, `username`, `description`, `avatar` (defaults to the Gravatar for the email), `phone`, `created_at` (ISO 8601), `company` (object) or `company_name`, `company_size`, `company_industry`, `company_position`. Anything else goes in `custom`.

GoSquared looks up public information by email to fill in profiles, such as avatar and bio, unless you supply them.

## What the tracker collects by itself

Page address, title and path; the session's page sequence; browser and version; device type; operating system and version; IP address and derived location; browser language; referrer and UTM tags; and time on page, measured by regular pings while a page is open.

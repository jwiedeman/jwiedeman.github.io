---
title: Common problems
summary: "Why Plausible shows no data, misses your own visits, drops server events, loses UTM tags or shows lower numbers than Google Analytics, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/troubleshoot-integration
  - https://plausible.io/docs/events-api
  - https://plausible.io/docs/custom-event-goals
  - https://plausible.io/docs/consent-management-platforms
  - https://plausible.io/docs/proxy/introduction
  - https://plausible.io/docs/metrics-definitions
order: 1
---

## No data at all

| Cause | Fix |
|---|---|
| Snippet not on the live page, or an old cached copy is served | View the page source; clear the site and CDN cache |
| Domain in Plausible differs from the site (for example `www.` vs not, or a new domain) | Match them, or change the site's domain in settings |
| Testing on `localhost` | Ignored unless `captureOnLocalhost: true` |
| Content Security Policy blocks `plausible.io` | Allow it in `script-src` and `connect-src` |
| Your consent tool blocks the script | Exempt it; see [consent](doc:plausible/setup/consent#dont-let-your-banner-block-it) |
| Two Plausible snippets on the page, or old and new snippet mixed | Keep one |
| Your IP, country or hostname is blocked in **Shields** | Check the block list |
| Google Tag Manager tag from before October 2025 | Reinstall from the GTM gallery template |

## Your own visits don't show

An ad blocker or privacy extension in your browser, `plausible_ignore` set in your browser's local storage, the WordPress plugin hiding logged-in admins, or your IP in Shields. Test in a private window with extensions off.

## Some visitors are missing

Ad blockers that list `plausible.io` cost 5 to 25 percent of visitors by Plausible's estimate; a [proxy](doc:plausible/setup/server-side#proxy-the-script) recovers most. Visitors on some VPNs and iCloud Private Relay share IP ranges with data centers and are filtered as bots.

## Custom events don't appear

The event fires but no goal exists for it. Add the goal under **Site settings → Goals**, with exactly the same name, including case and spaces. Class-based events also fail if a site builder rewrote `=` to `-` in the class name.

## Events API returns 202 but nothing is recorded

The request carried your server's IP (or a Cloudflare `CF-Connecting-IP` for the worker itself), so bot filtering dropped it. Forward the visitor's IP in `X-Forwarded-For` and their user agent. See [server-side](doc:plausible/setup/server-side).

## UTM tags or referrer missing

Plausible takes the source only from the first page view of a visit. Testing a tagged link in a browser that already has a visit in progress shows nothing new; wait 30 minutes or use another browser. This rule also keeps payment providers from appearing as sources after checkout.

## Lower numbers than Google Analytics

Expected. The tools count differently: Plausible's visitors are unique per day and per device, its bot filtering differs, and fewer people block it than block GA4, while consent banners remove GA4 visits that Plausible keeps. Compare trends, not totals.

## Unique visitors look too high for a month

A visitor is unique within a day only. A person who comes on ten days is ten visitors in a monthly total. That is how the cookieless model works, not a fault.

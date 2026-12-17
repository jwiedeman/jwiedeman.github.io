---
title: Common problems
summary: "Why Fathom shows no visits, only the homepage, your own test traffic, or numbers that differ from Google Analytics, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/troubleshooting/not-working
  - https://usefathom.com/docs/troubleshooting/differences
  - https://usefathom.com/docs/script/script-advanced
  - https://usefathom.com/docs/script/exclude-visits
  - https://usefathom.com/docs/events/overview
  - https://usefathom.com/docs/account/limits
order: 1
---

## No visits at all

| Cause | Fix |
|---|---|
| Script not on the page | View source and search for `script.js`; it should appear once with your `data-site` |
| Wrong or empty `data-site` | Copy the Site ID from the site's settings |
| WordPress caching or minifying plugin broke it | Exclude the Fathom script from WP Rocket, SiteGround Optimizer and similar. Fathom calls this the most common fault |
| Content Security Policy | Allow Fathom's script domain |
| Allowed domains misconfigured in site settings | Check spelling and `www.` |
| You excluded yourself | Run `fathom.enableTrackingForMe()` or remove your IP from the firewall |
| A blocking extension | Test in a clean browser |
| Page cache | Purge it after adding the script |

## Only the homepage shows

Fathom records the page's canonical URL by default. A theme that puts the homepage as canonical on every page sends every view to `/`. Fix the canonicals, or add `data-canonical="false"` to the script.

## Single-page app counts only the first page

Add `data-spa="auto"` (or `history` or `hash`), use Fathom's integration for your framework, or call `fathom.trackPageview()` yourself on route changes.

## Test data in the dashboard

Fathom records local and staging environments. Block their hosts or IPs in the firewall, and clean up the past with a [data removal](doc:fathom-analytics/admin/data-retention#remove-unwanted-visits).

## An event is misspelled or junk

Events cannot be renamed, and deleting them is under maintenance at the time of writing. Send the right name from your code and block the bad name in **Firewall → Events**.

## Dashboard locked

Usage stayed over the plan's allowance and the upgrade request went unanswered. Collection continues. Upgrade, or wait for a usage review if traffic has fallen back. See [plans](doc:fathom-analytics/admin/plans#going-over).

## Numbers differ from Google Analytics

Expected. Ad blockers and browsers block tools differently; Fathom resets unique visitors each day; time on page comes from a ping sent when the visitor leaves or hides the page, capped at 30 minutes; and bot filtering differs. Make sure both tools are on the same pages for the same dates before comparing.

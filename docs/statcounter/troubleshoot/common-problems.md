---
title: Common problems
summary: "Why Statcounter shows no visits, counts strangers' sites in your stats, keeps recording your own visits, shows 0% conversion, or counts too many unique visitors, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://statcounter.com/support/ignore-your-own-visits/
  - https://secure.statcounter.com/support/faq/127-what-is-the-security-code/
  - https://statcounter.com/support/track-conversion-rate/
  - https://statcounter.com/support/faq/58-if-a-visitor-does-not-have-cookies-enabled-are-they-still-tracked-by-the-system/
  - https://statcounter.com/support/faq/23-can-i-alter-the-statcounter-code/
  - https://statcounter.com/support/faq/256-how-can-i-track-downloads/
order: 1
---

## No visits recorded

| Cause | Fix |
|---|---|
| Code missing from some templates | Put it in the site-wide footer, just before `</body>` |
| Code edited or reformatted by an editor or plugin | Statcounter asks that the code is not altered; paste a fresh copy from your project |
| Old code from years ago | Get a fresh copy; current code tracks HTTPS pages |
| Consent tool blocks it until visitors agree | Expected; only consenting visitors are counted |
| You ignored your own IP and are testing from it | Test from another network |

## Hits from other websites

Someone copied a page with your code in it. Generate a new **security code** for the project and install the new code.

## Your own visits still appear

The IP ignore only works while your IP stays the same, and the blocking cookie needs to be set in every browser and fails when the browser or security software clears cookies. Users have reported the cookie not working in some browsers. Use the IP method where you can.

## Conversion rate shows 0% everywhere

The goal URL does not match the page visitors reach. Copy the exact URL from the address bar after completing the goal, and check for redirects.

## Downloads missing

Place the code at the bottom of the page, just before `</body>`, as Statcounter recommends for download tracking.

## Too many unique visitors

Visitors who block or refuse the `is_unique` cookie are counted as new on every page load.

## History has disappeared

The free plan keeps 14 days. Older data is removed; see [data retention](doc:statcounter/admin/data-retention).

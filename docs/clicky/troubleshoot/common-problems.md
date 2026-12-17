---
title: Common problems
summary: Clicky faults as symptom, cause and fix, from no visitors and a stopped tracker to odd unique counts, missing goals, your own visits and numbers lower than Google Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/faq/tracking/no-visitors
  - https://clicky.com/help/faq/account/traffic-limits
  - https://clicky.com/help/faq/tracking/uniques
  - https://clicky.com/help/faq/features/visitors/bots
  - https://clicky.com/help/faq/tips/third-party-cookies
  - https://clicky.com/help/faq/features/goals
  - https://clicky.com/help/custom
  - https://clicky.com/help/faq/common/storage
order: 1
---

## No visitors are logged

Clicky says one of these causes 99% of cases:

| Cause | Fix |
|---|---|
| Code missing or wrong site ID on the live site | View source and search for `getclicky`; with a tag manager, filter the Network tab |
| Domain in site preferences has a typo, or the site runs on another domain | Correct it or add a mirror domain |
| Your site sends `Referrer-Policy: same-origin` or `no-referrer` (Cloudflare "security headers" does this) | Use `origin-when-cross-origin`, or turn off domain validation under **Advanced** |
| Content security policy | Allow `clicky.com` and `*.getclicky.com` in `script-src`. Old tracking code with inline site IDs also needs a fresh copy |
| WordPress theme lacks `wp_footer()` | Add `<?php wp_footer(); ?>` before `</body>` in `footer.php` |

## Tracking stopped mid-month

The account passed its hard monthly limit, 20% over daily allowance × 30, and tracking is off for every site until the month ends or you upgrade. You were emailed at the soft limit.

## Unique and returning visitors look wrong

With the default visitor privacy there is no tracking cookie, so uniques are estimated. Turn privacy off for some or all visitors, or flag consenting visitors with `visitor_consent`, if accuracy matters more.

## Your own visits are not ignored, or the on-site widget is missing

Both rely on a third-party cookie set when you open your Clicky homepage. Revisit the homepage, allow clicky.com in your ad blocker and browser tracking protection, and make sure your site uses HTTPS. Clicky's browser extension, released in November 2026, does both without cookies.

## A goal is not recorded

- `clicky_custom.goal` must be set before the tracking code; `clicky.goal()` only from a JavaScript event.
- Goals need Pro or higher.
- The site already has 30 predefined goals; use a dynamic goal by name.

## Page titles are out of date

Each URL keeps one title, refreshed about every 100 page views, so changes show slowly.

## Numbers are lower than Google Analytics

Clicky filters bots that run JavaScript aggressively. To check whether bots explain the difference, temporarily enable bot logging in site preferences; Clicky does not recommend leaving it on.

## Reports stopped updating with a "database maintenance" message

A data purge is running on that server. New data resumes after 6 to 24 hours, and the backlog is processed in 1 to 2 more.

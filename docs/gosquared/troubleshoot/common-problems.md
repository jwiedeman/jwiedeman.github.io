---
title: Common problems
summary: GoSquared faults as symptom, cause and fix, from visitors not appearing and a locked dashboard to doubled visitors across subdomains, missing events and numbers that differ from Google Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/64123764-troubleshooting-visitors-not-appearing
  - https://www.gosquared.com/support/articles/1111439-using-gosquared-on-subdomains
  - https://www.gosquared.com/support/articles/1353564-block-visitor-ips-and-bots
  - https://www.gosquared.com/support/articles/930050-why-is-my-gosquared-analytics-data-different-to-google-analytics
  - https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
  - https://www.gosquared.com/support/articles/532634735-profiles-projects-pageviews
  - https://www.gosquared.com/docs/javascript-tracking-code/configuration/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-events/
order: 1
---

## Visitors do not appear

| Cause | Fix |
|---|---|
| Your ad blocker or privacy extension blocks the script | Test with it off, or allow gosquared.com in it |
| You are testing on `localhost` or a `file://` page | Add `_gs('set', 'trackLocal', true)` while testing |
| Snippet missing from the page or template | Check the page source for your `GSN-` token |
| Content security policy blocks the script | Allow the hosts listed in [Install](doc:gosquared/setup/install#content-security-policy) |
| Your IP is blocked in the project | Check **Settings → Current Project → Blocked** |

## The dashboard is locked

The project used its monthly pageview quota. Data access returns at the next billing date, or at once if the owner upgrades.

## Other sites' pages and sources appear

Another website has your project's code. Each project has its own token; remove the wrong code quickly, because GoSquared cannot clean mixed data out.

## Every visitor looks new, or is counted twice

- **Subdomains** each get their own cookie unless you set `cookieDomain` to the root domain on all of them.
- **`useCookies` is off**, so returning visitors cannot be recognized.
- **Private browsing or cleared cookies**, which no setting fixes.

## Your own visits or bots inflate the numbers

Under **Settings → Current Project → Blocked**, block your office IP or IP range. Turn on **Automatically block bots**, which ignores search engine crawlers and a list of known referral spam; only the owner can switch it on. You can also click a visitor in the Now dashboard's Visitors widget and choose **Ignore**.

## A new event never shows up

The project already has 1,000 event names, and new names are ignored. Look for names built from values, such as `Viewed product 1234`.

## Single-page app shows one page per visit

Turn off automatic page views and call `_gs('track')` on each route change. See [Install](doc:gosquared/setup/install#single-page-apps).

## Numbers differ from Google Analytics

GoSquared measures time on page by pinging while the page is open, where Google Analytics infers it from the gap between hits, so GoSquared's times are usually longer. Its concurrent visitor count is people with a page open, and "active" also considers the front tab, mouse and scrolling. Bot filtering, blockers and session rules differ too. Compare trends, not totals.

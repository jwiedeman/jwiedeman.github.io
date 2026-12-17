---
title: Sessions and metrics
summary: How Universal Analytics defined a session, a user, a bounce, duration and conversion rate, and how each one differs from the GA4 metric with the same name.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/2731565
  - https://support.google.com/analytics/answer/1009409
  - https://support.google.com/analytics/answer/1006253
  - https://support.google.com/analytics/answer/2992042
  - https://support.google.com/analytics/answer/2956047
  - https://support.google.com/analytics/answer/11986666
  - https://support.google.com/analytics/answer/9964640
  - https://web.archive.org/web/20120510054954/https://developers.google.com/analytics/community/gajs_changelog
---

## Session

A session was a group of hits from one browser. It ended when any of these happened:

1. [[fact:universal-analytics#session_timeout]] passed without a hit. This could be changed.
2. Midnight passed, in the view's time zone.
3. The visitor arrived again from a different campaign, search or referring site. This rule began in August 2011, when closing the browser stopped ending a session.

With auto-tagging on, every Google Ads click had its own ID, so each click started a session. Direct visits never did so on their own.

The third rule is why `utm_` tags on links inside your own site were harmful. Each click ended the visit and started a new one from the fake campaign.

**GA4:** only the timeout ends a session. Midnight and new campaigns do not. Expect fewer sessions for the same traffic.

## User

One value of the `_ga` cookie, which usually means one browser on one device. Clearing cookies made a new user. From 2017 the number was an estimate, with an error Google put at under 2%.

**GA4:** "Users" means **active** users, people with an engaged session or a first visit. The old figure is closer to GA4's "Total users", which is available in Explorations.

## Bounce rate

The share of sessions with exactly one interaction hit. Reading one article for ten minutes and leaving was a bounce. An automatic event on the page meant nobody bounced, unless it was marked [non-interaction](doc:universal-analytics/setup/track-events#non-interaction-events).

**GA4:** bounce rate is the opposite of engagement rate. A session counts as engaged if it lasts over 10 seconds, has two page views, or has a key event. The two bounce rates cannot be compared.

## Session duration and time on page

Duration was the time between the first hit and the last interaction hit. Time on page was the gap until the next page view. With no later hit there was nothing to measure, so the last page counted as zero, and so did every bounce. Averages were therefore too low, most of all on sites where people read one page.

**GA4:** measures the time the page is actually in view.

## Page views, unique page views, entrances

- **Page views** counted every view.
- **Unique page views** counted a page once per session.
- **Entrances** counted sessions that began with that page. A session that began with an event counted as a session but not as an entrance there.

**GA4:** "Views" covers pages and app screens. There is no unique page views metric.

## Conversion rate

[Goal](doc:universal-analytics/setup/goals) completions, at most one per goal per session, divided by sessions. The ecommerce conversion rate divided transactions by sessions.

**GA4:** key events can count more than once per session.

## How far apart is normal

Google's own guidance was that page views could differ by up to 10% between the two products, and users and sessions by up to 20%, with nothing wrong. If you need a continuous chart, mark the change of tool on it rather than joining the two lines.

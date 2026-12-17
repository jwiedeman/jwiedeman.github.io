---
title: Limits and retention
summary: Each plan has a session quota per cycle and capture stops when it runs out; replay and analytics data have separate retention periods set by the plan, and sessions end after 30 minutes idle or 24 hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020624654
  - https://help.fullstory.com/hc/en-us/articles/360020623854
  - https://help.fullstory.com/hc/en-us/articles/4559287110039
  - https://help.fullstory.com/hc/en-us/articles/360020623694
  - https://help.fullstory.com/hc/en-us/articles/360020624614
  - https://help.fullstory.com/hc/en-us/articles/360020623354
  - https://developer.fullstory.com/browser/capture-events/analytics-events/
  - https://developer.fullstory.com/browser/identification/identify-users/
order: 1
---

## Session quota

Your plan sets how many sessions you can capture per cycle; [[fact:fullstory#subscription_path]] shows the quota, usage and reset time. When it is used up, **capture stops for everyone** until the next cycle. Admins get an email first, but only if usage is projected to pass 95%. Recorded sessions stay viewable.

Fullstory does not sample. To make a quota last, capture less on purpose:

- Block domains, countries, IP addresses or user agents in data capture settings.
- Start capture only for some visitors, using delayed capture and `FS('start')`, or tag manager firing rules.
- Turn capture off entirely in **Settings → Data Capture and Privacy → Data Capture**.

Fullstory says it will not support custom sampling logic and may ask you to remove it while troubleshooting.

## Sessions

| Rule | Value |
|---|---|
| Ends after inactivity, across all open tabs | [[fact:fullstory#session_timeout]] |
| Longest continuous capture | 24 hours |
| Apps | Ends after 30 minutes idle in the foreground, 30 minutes in the background, or when the app is closed |

A visitor who comes back after the timeout starts a new session, which can split in the middle of a page.

## Retention

Two clocks, both set by your plan and shown in [[fact:fullstory#subscription_path]]:

| Retention | Covers | After it ends |
|---|---|---|
| **Session replay** | Everything needed to play sessions; session lists; user pages; Page Insights; DevTools console and network tabs | Sessions cannot be played |
| **Product analytics** | Indexed data behind metrics, dashboards, funnels, journeys and exports | Analysis stops reaching back further |

The free plan keeps both for one year. On Business, Advanced and Enterprise plans the periods are chosen when you buy, and longer retention is a contract change.

## Browser API limits

| Call | Limit |
|---|---|
| `trackEvent` | 60 per user per page per minute; bursts of 40 a second; 512 KB of properties |
| `setIdentity`, `setProperties` | 30 per page per minute; bursts of 10 a second |
| Event name | 250 characters |
| Page properties | 50 per page, 500 site-wide, 7,500 page names |


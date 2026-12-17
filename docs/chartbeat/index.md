---
title: Chartbeat
summary: Chartbeat is paid, real-time content analytics for news and media sites; it measures how many people are on each article right now and how long they actively engage, and tests homepage headlines.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/360017718013-What-is-Chartbeat
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/our-javascript
  - https://help.chartbeat.com/hc/en-us/articles/45757319248155-Plans-products-features-2025-and-later
  - https://help.chartbeat.com/hc/en-us/articles/360044659014-Chartbeat-Cookies
  - https://help.chartbeat.com/hc/en-us/articles/210286377-FAQ-Advanced-Queries-data-retention-policy
  - https://help.chartbeat.com/hc/en-us/articles/360020527453-Troubleshoot-Pageview-uniques-discrepancies
---

Chartbeat is analytics built for newsrooms. Instead of sessions and conversions, it shows editors which stories people are reading at this moment, how long they actively spend on them (**engaged time**), where they came from and where they went next. It is used on screens in newsrooms (the Big Board), as an overlay on the homepage (the Heads Up Display), and for headline and image A/B tests.

## How it works

1. A JavaScript snippet on every page sets your account ID (`uid`) and site ID (`domain`), plus sections and authors, then loads `chartbeat.js`.
2. The script sends a ping [[fact:chartbeat#ping_interval]] while the page is open. The first ping counts a pageview; later pings say whether the reader is active, how far they scrolled and when they leave.
3. Real-time dashboards show the last few minutes. Historical dashboards, reports and Advanced Queries cover longer periods.
4. Add-ons track video, subscriptions and registrations ([conversion](doc:chartbeat/setup/track-events)), and native apps through SDKs.

Chartbeat uses only first-party cookies and can run without cookies at all.

## What it costs

Chartbeat sells annual plans by quote; no prices are published. Since 2025 it sells a core analytics product plus "performance suites": Reader Experience (conversion and recommendations), Testing (headline and image testing), Analytics Pro (Data Lab and Datastream) and Benchmarking (Cohorts and Tubular Viewpoint), with single sign-on and extra cohorts as add-ons. User logins are unlimited on its legacy plans.

## Who it suits

- News publishers and media brands with editors who decide what to promote, minute by minute.
- Publishers with subscriptions who want to see which articles lead readers to pay.

## When to use something else

- **You are not a publisher.** Chartbeat has no ecommerce, funnels or marketing attribution beyond its conversion add-on.
- **You need long history.** Advanced Queries keeps [[fact:chartbeat#aq_retention]]; the Historical dashboard shows [[fact:chartbeat#historical_lookback]]. Keep your own copy (Datastream or the API) for anything older.
- **You need counts that match GA4.** Chartbeat counts differently. A 5 to 10% difference is normal by Chartbeat's own account, and it investigates gaps above about 15%.
- **You want to self-serve on a small budget.** It is a sales-led enterprise product.

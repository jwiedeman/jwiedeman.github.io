---
title: Limits
summary: Plan allowances for tracked pageviews, heatmap reports and recordings, what happens when one runs out, and the quieter limits such as heatmap reports that end after 60 days or 25,000 visits.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "5,000 tracked pageviews/mo"
      - "150,000 tracked pageviews/mo"
      - "500,000 tracked pageviews/mo"
      - "1,000,000 tracked pageviews/mo"
      - "50 Recordings/mo"
      - "1,000 Recordings/mo"
      - "5,000 Recordings/mo"
      - "10,000 Recordings/mo"
      - "6 months of Recordings storage"
      - "2 years of Recordings storage"
      - "5 Heatmap Reports"
      - "75 Heatmap Reports"
      - "100 Heatmap Reports"
      - "200 Heatmap Reports"
      - "Users who wish to sample can change this setting for any heatmap."
      - "When you hit your monthly tracking limits, data collection pauses and automatically resumes on the 1st of the following month."
      - "All Crazy Egg plans include unlimited website domains and unlimited team members."
      - "By default, Heatmaps on Crazy Egg do not sample, and track 100% of pageviews on targeted pages."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-subscription-plans/
    quotes:
      - "the counts are limited to the pages you actively track with Snapshots and A/B test variants"
  - url: https://support.crazyegg.com/knowledge-base/setting-the-duration-of-your-snapshot/
    quotes:
      - "Newly created Heatmaps will automatically stop when either of the two conditions is met."
      - "60 days from the start date or 25,000 visits"
      - "To edit the duration options, look at the Duration section when creating or editing a Heatmap."
      - "The longest period a Heatmap can run is 365 days."
      - "if a Heatmap consumes a large share of your visits for the month, it can leave fewer visits for other Heatmaps"
  - url: https://support.crazyegg.com/knowledge-base/glossary-of-terms/
    quotes:
      - "You can only have one active Heatmap per page/device."
      - "If you duplicate a ‘running’ Heatmap, the existing Heatmap status will change to Completed."
  - url: https://support.crazyegg.com/knowledge-base/recordings-understanding-user-session-recordings/
    quotes:
      - "ends when there’s a period of inactivity that lasts longer than 30 minutes"
  - url: https://support.crazyegg.com/knowledge-base/web-analytics-crazy-egg-vs-ga4/
    quotes:
      - "Crazy Egg aims to process up to 1,000 sessions per day per site for Web Analytics."
      - "If a site is expected to receive 2,000 sessions per day, Crazy Egg will track approximately every other session (50% sampling rate)."
  - url: https://support.crazyegg.com/knowledge-base/instant-heatmaps-overview/
    quotes:
      - "Data limits: up to 1,000 sessions/day and 10,000 clicks per page"
  - url: https://support.crazyegg.com/knowledge-base/custom-user-variables/
    quotes:
      - "Our heatmap tool allows you to define up to five user variables."
  - url: https://support.crazyegg.com/knowledge-base/conversion-tracking-api/
    quotes:
      - "You can include 1–25 conversions in a single request."
order: 1
---

Allowances on the pricing page in December 2026:[^1]

| | Starter | Plus | Pro | Enterprise |
|---|---|---|---|---|
| Tracked pageviews a month | 5,000 | 150,000 | 500,000 | 1,000,000 |
| Heatmap reports | 5 | 75 | 100 | 200 |
| Recordings a month | 50 | 1,000 | 5,000 | 10,000 |
| Recordings kept for | [[fact:crazy-egg#starter_storage]] | [[fact:crazy-egg#paid_storage]] | [[fact:crazy-egg#paid_storage]] | [[fact:crazy-egg#paid_storage]] |

Domains and team members are unlimited on every plan.[^1] Only pages with a heatmap report or an A/B test use tracked pageviews.[^2]

## When an allowance runs out

Collection pauses and starts again on the 1st of the next month. There is no overage charge.[^1] A busy page can therefore leave you with no data for the rest of the month. Heatmap reports track every view unless you set a sampling rate on them,[^1] and one report can use up the visits that others needed.[^3]

## Heatmap reports end by themselves

A new report stops after 60 days or 25,000 visits, whichever comes first. You can change both when you create or edit the report, and run it for up to 365 days.[^3] Only one report can be active for each page and device; duplicating a running one ends the original.[^4]

## Smaller limits

| Limit | Value |
|---|---|
| A recording session ends after | [[fact:crazy-egg#session_timeout]] without activity[^5] |
| Web Analytics | About 1,000 sessions a day for each site, sampled above that: a site with 2,000 is tracked at 50%[^6] |
| Instant Heatmaps | 1,000 sessions a day and 10,000 clicks for each page[^7] |
| Custom user variables in heatmap reports | 5[^8] |
| Conversion Tracking API | 25 conversions in a request[^9] |

The pricing page gives a storage time for recordings only. We found no figure for how long heatmap reports are kept.

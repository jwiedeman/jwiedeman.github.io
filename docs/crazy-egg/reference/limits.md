---
title: Limits
summary: Crazy Egg plans cap tracked pageviews, recordings and heatmap reports per month and keep recordings for 6 months on Starter or 2 years on other plans; domains and team members are unlimited.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.crazyegg.com/pricing
  - https://support.crazyegg.com/knowledge-base/crazy-egg-subscription-plans/
  - https://support.crazyegg.com/knowledge-base/track-multiple-domains-under-one-account/
  - https://support.crazyegg.com/knowledge-base/recordings-understanding-user-session-recordings/
  - https://support.crazyegg.com/knowledge-base/how-to-customize-your-recordings-sampling-rate/
order: 1
---

| Limit | Starter | Plus | Pro | Enterprise |
|---|---|---|---|---|
| Tracked pageviews a month | 5,000 | 150,000 | 500,000 | 1,000,000 |
| Recordings a month | 50 | 1,000 | 5,000 | 10,000 |
| Heatmap reports | 5 | 75 | 100 | 200 |
| Recording storage | [[fact:crazy-egg#starter_storage]] | [[fact:crazy-egg#paid_storage]] | [[fact:crazy-egg#paid_storage]] | [[fact:crazy-egg#paid_storage]] |
| Domains | Unlimited | Unlimited | Unlimited | Unlimited |
| Team members | Unlimited | Unlimited | Unlimited | Unlimited |

Figures from Crazy Egg's pricing page in December 2026.

## What counts

- **Tracked pageviews** are views of pages that have a heatmap report or an A/B test running. Other pages on the site cost nothing, even with the script installed.
- **Recordings** are counted separately. Use [sampling](doc:crazy-egg/setup/recordings#sampling) and page targeting to make them last the month.
- A recording session ends after [[fact:crazy-egg#session_timeout]] of inactivity.

## What we could not confirm

Crazy Egg's help articles do not say what happens to heatmap reports or recordings when a monthly limit is reached mid-month, how long heatmap report data is kept, or how long deletion takes. Ask Crazy Egg before relying on any of these.

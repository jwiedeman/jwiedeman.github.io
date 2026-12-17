---
title: Plans and pricing
summary: Self-hosted Umami is free; Umami Cloud has a free Hobby tier (100K events, 1 site, 6 months of data), Pro at $20 a month and Business at $200 a month, priced by events with per-event overage.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/pricing
  - https://umami.is/docs/cloud
order: 1
---

Prices from umami.is on 2026-12-16, per month.

| Plan | Price | Events a month | Extra events | Websites | Team members | Data kept |
|---|---|---|---|---|---|---|
| Hobby | Free | Up to 100K | Not available | 1 | — | 6 months |
| Pro | $20 | 1 million | $0.00003 each | 20 | 10 | 2 years |
| Business | $200 | 10 million | $0.00002 each | Unlimited | Unlimited | 5 years |
| Enterprise | Quote | Custom | Custom | Unlimited | Unlimited | Custom |

Pro and Business have a 14-day free trial.

## What each plan unlocks

All Cloud plans have the same core analytics: events and properties, funnels, goals, journeys, retention, UTM, revenue, attribution, segments, cohorts and boards. Teams, links, API access, MCP and email reports start on Pro. Session replays and heatmaps start on Business.

## What counts as an event

Plans are measured in events. Umami's pricing page does not define the term; in its tracker and API, page views and custom events are both sent as events, so estimate from total hits, not page views alone. We could not confirm how Cloud bills performance, error or identify calls.

## Self-hosted

Every feature except Cloud's email reports is included free in the MIT-licensed code. You pay for the server, PostgreSQL and your time. Nothing limits events, websites or users.

## Data older than the plan allows

Each plan states a retention period. Check what happens to older data before downgrading or letting a trial lapse, and export first if you need the history; Umami's pages do not spell out the timing.

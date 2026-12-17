---
title: Plans and pricing
summary: Plausible is priced by monthly pageviews plus custom events across a team, from $9 (Starter), $14 (Growth) or $19 (Business) a month at 10,000; a one-month spike is free, two months over asks you to upgrade.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/#pricing
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/terms
order: 1
---

Prices are from plausible.io on 2026-12-16, for the lowest tier of up to 10,000 monthly pageviews. Yearly billing gives two months free. Nonprofits, schools and open-source projects get 15% off annual Business.

| Plan | From | Sites | Team members | Adds |
|---|---|---|---|---|
| Starter | $9/month | 1 | Just you | Dashboard, email and Slack reports, goals and custom events, GA import, saved segments, annotations |
| Growth | $14/month | 3 | 3 | Teams, shared links, embedded dashboards, shared segments |
| Business | $19/month | 10 | 10 | Custom properties, funnels and user journeys, revenue, Stats API, Looker Studio connector, consolidated views |
| Enterprise | Quote | More | More | SSO, Sites API, managed proxy, scheduled raw data exports |

Every plan keeps stats with no retention limit while the subscription is active. The [[fact:plausible#trial]] trial needs no card.

## What counts

The bill follows **pageviews plus custom events** across all sites in a team. Automatic outbound-link, file-download, form-submission and 404 events are custom events and count. Pageview goals do not. Visits blocked by Shields are not counted.

Each team has its own subscription. Team members, guests and pending invitations count toward the member limit, by unique email; email-report recipients and shared-link viewers do not.

## Going over

One month over the tier changes nothing. Two months in a row over the tier brings a request to upgrade; if you do not upgrade within a week the dashboards lock, while collection continues. They unlock at the start of the next billing cycle or when you upgrade. Plan changes are prorated both ways.

## Business add-ons

| Need | Price |
|---|---|
| Up to 500 sites | +$50/month |
| Each team member beyond 10 | +$15/month |
| Each extra 1,000 API requests an hour | +$100/month |

These are arranged by contact and then appear on your billing page. SSO, Sites API and the managed proxy can also be added to Business one at a time.

## When the subscription ends

When a trial expires or payment stops, Plausible stops collecting and, according to its terms, eventually deletes the team's dashboards and stats. Cancelling keeps access until the end of the paid period. Export what you want to keep first.

---
title: Plans and pricing
summary: Plausible is priced by monthly pageviews plus custom events across a team, from $9 (Starter), $14 (Growth) or $19 (Business) a month at 10,000; a one-month spike is free, two months over asks you to upgrade.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/#pricing
    quotes:
      - "Up to 10k monthly pageviews"
      - "Starter /year /month $9 /month"
      - "Growth /year /month $14 /month"
      - "Business /year /month $19 /month"
      - "Email/Slack reports Google Analytics import Goals and custom events Saved Segments Annotations"
      - "Up to 3 sites Up to 3 team members Team Management Shared Links Embedded Dashboards Shared Segments"
      - "Up to 10 sites Up to 10 team members Custom Properties Stats API"
      - "Data Studio Connector Ecommerce revenue attribution Funnels and user journeys Consolidated View"
      - "Sites API access Single Sign-On (SSO) Managed Proxy Scheduled raw event data exports"
      - "No retention limit"
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "Save 2 months by choosing yearly billing."
      - "It applies to Business plans with annual billing only."
      - "based on the total number of pageviews and custom events across all the sites in a team"
      - "Custom events include outbound link clicks, file downloads, form submissions, 404 error tracking and any manually tracked events."
      - "Adding a pageview goal does not count towards your usage."
      - "Email report recipients and people who view shared links do not."
      - "A single month over your limit requires no action."
      - "If you don't upgrade within a week of our notice, your dashboards will be temporarily locked."
      - "Dashboards are automatically unlocked at the start of the next billing cycle if your usage drops back"
      - "Up to 500 $50/month"
      - "Each extra person is $15 a month"
      - "each extra 1,000 requests an hour on top of those is $100 a month"
      - "SSO, the Sites API and a managed proxy can each be added to a Business plan on their own."
      - "Every custom plan is shown as Enterprise in the Subscription section of your settings"
      - "you keep access to your stats until the end of the current billing period"
  - url: https://plausible.io/docs/billing
    quotes:
      - "Traffic you block with Shields (by IP address, country, page or hostname) isn't recorded and doesn't count towards your usage."
      - "Paddle retries it 3, 5 and 7 days after the first failure"
      - "If all the retries fail, your subscription is paused and your dashboards are locked"
  - url: https://plausible.io/docs/trial
    quotes:
      - "During the trial you have access to all Business plan features and limits"
      - "Your trial never converts into a paid subscription automatically."
      - "we keep recording stats for a few more days"
  - url: https://plausible.io/terms
    quotes:
      - "If your trial expires without a paid subscription, or your paid subscription lapses, we will stop collecting new stats and eventually permanently delete"
order: 1
---

Prices are for the lowest tier, up to 10,000 monthly pageviews, billed monthly.[^1] Yearly billing saves two months. Nonprofits, schools and open-source projects get 15% off, but only on Business billed yearly.[^2]

| Plan | From | Sites | Team members | Adds[^1] |
|---|---|---|---|---|
| Starter | $9/month | 1 | Just you | Dashboard, email and Slack reports, goals and custom events, GA import, saved segments, annotations |
| Growth | $14/month | 3 | 3 | Teams, shared links, embedded dashboards, shared segments |
| Business | $19/month | 10 | 10 | Custom properties, funnels and user journeys, revenue, Stats API, Data Studio connector, consolidated view |
| Enterprise | Quote | More | More | SSO, Sites API, managed proxy, scheduled raw data exports |

The trial is [[fact:plausible#trial]]. It never turns into a paid plan by itself.[^4] Because it includes Business features, check that nothing you set up during it, such as funnels or revenue goals, is missing from the plan you mean to buy.

## What counts

The bill follows **pageviews plus custom events** across all sites in a team. Outbound-link, file-download, form-submission and 404 events are custom events and count. Pageview goals do not.[^2] Visits blocked by Shields are not counted.[^3]

Each team has its own subscription. Members, guests and pending invitations count toward the member limit; email-report recipients and shared-link viewers do not.[^2]

## Going over

One month over the tier changes nothing. Two months in a row bring a request to upgrade. If you do not upgrade within a week the dashboards lock, while collection continues. They unlock when you upgrade, or at the start of the next billing cycle if usage has dropped back.[^2]

A failed renewal is a separate case: the card is retried after 3, 5 and 7 days, and then the dashboards lock until you update the payment details.[^3]

## Business add-ons

| Need[^2] | Price |
|---|---|
| Up to 500 sites | +$50/month |
| Each team member beyond 10 | +$15/month |
| Each extra 1,000 API requests an hour | +$100/month |

You arrange these by contacting Plausible. The account then shows the plan as "Enterprise", which does not mean it has the Enterprise features. SSO, the Sites API and the managed proxy can each be added to Business alone.[^2]

## When it ends

Cancelling keeps your access until the end of the paid period.[^2] After a trial, recording goes on for a few days and then stops.[^4] In both cases the stats are eventually deleted,[^5] so read [export before you leave](doc:plausible/admin/data-retention#export-before-you-leave).

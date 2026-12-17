---
title: Woopra
summary: A customer journey analytics tool, owned by Appier since 2022, that builds a profile per person from web, server and connected-app events and can act on them with triggers; plans start at $999 a month.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/docs/introduction
  - https://docs.woopra.com/docs/types-of-tracked-data
  - https://docs.woopra.com/docs/profile-id-system
  - https://docs.woopra.com/docs/estimating-total-event-count
  - https://docs.woopra.com/docs/triggers
  - https://docs.woopra.com/reference/woopraidentify
  - https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
  - https://www.woopra.com/pricing
  - https://www.appier.com/en/press-media/appier-finalizes-acquisition-of-woopra-to-create-the-next-gen-ai-powered-customer-data-platform
---

Woopra keeps a timeline for each person. A browser starts as an anonymous profile keyed by a cookie; when your code sends an email or user ID, Woopra merges what it knows into one profile. Reports (journeys, trends, retention, cohorts, attribution) are built from those profiles, and **triggers** can act on them as events arrive, for example by sending a webhook, emailing you, or running a script in the visitor's browser.

Data comes in three scopes: **events** (actions, with properties), **visits** (session data such as browser, location and referrer, filled in automatically) and **user** properties (email, name, company). Sources are the JavaScript tracker, the HTTP tracking API, mobile and server SDKs, CSV and warehouse imports, and integrations such as HubSpot, Salesforce and Shopify.

## Who it suits

- Mid-sized software and ecommerce companies that want marketing, product and sales activity on one customer timeline.
- Teams that will act on the data, not only report it, through triggers and audience syncs.
- Companies with a developer who can add `identify` and custom events. The default snippet gives page views and little else.

## When to use something else

- **A small site or a tight budget.** There is no free plan; Pro starts at [[fact:woopra#pro_price]] for [[fact:woopra#pro_events]].
- **Mostly anonymous traffic.** Every page view, property change and segment change is a billed event, so a content site pays a lot for profiles it can never name.
- **Data kept for years on a standard plan.** Pro keeps [[fact:woopra#pro_retention]]; longer needs Enterprise.
- **Strict data residency or self-hosting.** Woopra's documentation names no hosting regions.

## What surprises people

- `identify()` sends nothing by itself. Follow it with `track()` or `push()`.
- Merging two profiles is effectively permanent, and the highest identifier wins: a matching email does not merge two profiles with different IDs.
- Event and property names should be lowercase; Woopra's guidance is snake case such as `signup_completed`.
- Woopra keeps collecting after you pass your quota and bills the overage.

Start with [Install](doc:woopra/setup/install).

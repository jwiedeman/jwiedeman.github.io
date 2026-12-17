---
title: Account structure
summary: Business Manager holds people, ad accounts and Pages; an ad account holds campaigns, ad sets and ads, and you need access to both the ad account and the company Page to advertise for it.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a420002
  - https://www.linkedin.com/help/lms/answer/5751
  - https://www.linkedin.com/help/lms/answer/5753
  - https://www.socialmediatoday.com/news/linkedin-updates-advertising-campaign-naming-conventions/761534
  - https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
  - https://www.linkedin.com/help/lms/answer/a415868
order: 1
---

| Level | Holds | API name |
|---|---|---|
| **Business Manager** (optional) | People, ad accounts, LinkedIn Pages, shared audiences and conversions | Business Manager |
| **Ad account** | Billing, users, Insight Tag, conversion rules | Sponsored account |
| **Campaign** | Ad sets; shared budget and schedule | Campaign group |
| **Ad set** | Targeting, bid, budget, objective | Campaign |
| **Ad** | Creative | Creative |

## The Page matters too

An ad runs in the name of a **LinkedIn Page** (company page). To create ads, download leads from Lead Gen Forms or build some audiences, a person needs a role on the ad account and a paid-media role on the Page. Many "cannot create ad" problems are a missing Page role.

## Business Manager

An ad account works without Business Manager, with users added directly. Business Manager puts a company in charge instead of individuals: people are invited to Business Manager first, then given roles on ad accounts and Pages. Once an ad account is in Business Manager, its access is managed there rather than in Campaign Manager. Agencies connect as partner Business Managers.

Since version 202605 of the API, conversion rules can be shared across ad accounts under the same Business Manager.

## Sharing the Insight Tag

The Insight Tag belongs to an ad account and is identified by a partner ID. Rather than putting a second tag on the site, you can share one tag with other ad accounts under **Manage Insight Tag → Manage sharing**, so they can use the same website data for conversions and audiences.

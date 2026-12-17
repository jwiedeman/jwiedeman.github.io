---
title: Plans and pricing
summary: Matomo On-Premise is free with optional paid plugin bundles from €230 a month; Matomo Cloud is priced by monthly hits from €22 a month for 50,000, with premium features included.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/pricing/
  - https://matomo.org/start-free-analytics-trial/
  - https://matomo.org/faq/general/what-is-the-billing-owner-permission-in-matomo/
order: 1
---

Prices below were read from Matomo's pricing page on 2026-12-16 and exclude tax. The page fills in the Cloud price by script and by region, so check it before you budget.

## Matomo Cloud

Cloud is priced by **hits** per month. A hit is any tracking request: a page view, event, download, outlink, site search, content impression or ping. A site with a few events per page view uses several hits per visit.

| | |
|---|---|
| Entry price | [[fact:matomo#cloud_entry_price]]; tiers run up to 10 million hits, larger volumes by quote |
| Annual billing | Two months free |
| Trial | [[fact:matomo#cloud_trial]] |
| Websites, users | 30 each on the standard plan |
| Goals, segments | 150 goals, 100 segments |
| Custom dimensions, custom reports, Tag Manager containers | 30, 100, 30 |
| Raw data retention | [[fact:matomo#cloud_raw_retention]]; reports kept indefinitely |
| Hosting | [[fact:matomo#cloud_data_location]] |

The plan includes the premium features On-Premise users pay for, such as funnels, heatmaps and session recordings (with monthly quotas), custom reports, A/B testing, cohorts and the activity log. The Data Warehouse Connector costs extra. Plans can be changed at any time with proration, and switching between monthly and yearly billing is allowed. Matomo publishes overage prices per tier on the pricing page if you exceed your hits.

Billing on Cloud has its own permission, **Billing Owner**, separate from the Super User. Only an existing Billing Owner can add another, under **Administration → Billing → Billing Owners**. If yours has left the company, Matomo support can help.

## Matomo On-Premise

The software is free under the GPL, with no limit on users, sites or hits. You pay for your own servers and time. Paid features come as plugins, sold one by one or in bundles:

| Bundle | Monthly billing | Yearly billing, per month | Limits | Adds |
|---|---|---|---|---|
| Community | Free | Free | None | All core features |
| Team | €275 | €230 | 4 users, 5M hits a month | Custom reports, funnels, users flow, media and form analytics, heatmaps and session recording, search keywords, SEO web vitals |
| Business | €1,450 | €1,209 | 20 users, 30M hits | Cohorts, multi-channel attribution, activity log, roll-up reporting, ad conversion export, white label |
| Enterprise | €3,400 | €2,834 | 50 users, 100M hits | A/B testing, SAML and LDAP login, crash analytics |

Only the Team bundle has a free trial. Bundle limits apply to the bundle's plugins, not to Matomo itself. Plugin updates are included while the subscription runs.

## Choosing between them

Cloud costs less in practice than it seems for small and medium sites, because self-hosting a database that grows every day takes real admin time. On-Premise wins when the data must stay in your own network or country, when traffic is large enough that per-hit pricing hurts, or when you need server settings such as row limits, which Cloud manages for you. Matomo will move your data in either direction if you change your mind.

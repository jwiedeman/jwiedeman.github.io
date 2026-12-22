---
title: Plans and pricing
summary: Matomo On-Premise is free, with optional paid plugin bundles from €230 a month. Matomo Cloud is priced by monthly hits, with the premium features included.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/pricing/
    quotes:
      - 'Cloud pricing increases with traffic tiers.'
      - '50,000 hits per month'
      - 'Contact us for tracking more than 10 million hits per month.'
      - '29 Per month (excl. tax)'
      - 'Get 2 months free with annual billing!'
      - 'Websites 30 Custom Team members 30 Custom Segments 100 Custom Goals 150 Custom Custom Metrics 100'
      - 'Custom Dimensions 30 Custom Raw data retention 24 months Custom Report data retention Forever'
      - 'Tag Manager 30 containers'
      - 'Custom Reports 100'
      - 'the data is stored in Frankfurt, Germany'
      - 'Data Warehouse Connector Starts from'
      - 'Heatmap Pageviews per month'
      - 'Cost of additional hits per month'
      - 'only pay for the difference based on the number of days left in your current billing period (prorating)'
      - 'You can also switch between yearly and monthly billing.'
      - 'Community plugins All base features'
      - 'Price From Free From €230/mo From €1209/mo From €2834/mo'
      - 'Up to 4 users and up to 5M hits/month'
      - 'Up to 20 users and up to 30M hits/month'
      - 'Up to 50 users and up to 100M hits/month'
      - 'The Team bundle includes a free trial'
      - 'all updates released during the subscription period are included'
      - 'Existing customers can continue to purchase and renew products under their current pricing structure.'
      - 'Can I move between Cloud-hosted and On-Premise at any time? Yes!'
      - 'or give you an export from your data on the Cloud so you can use it On-Premise'
  - url: https://matomo.org/faq/cloud/what-is-a-hit/
    quotes:
      - 'Page views Events Downloads Outlinks Site searches Content tracking Crashes and other supported tracking requests.'
      - 'is processed as a hit and counts toward your Matomo Cloud quota'
      - 'It does not create a pageview, action or conversion, count as a hit'
      - 'in Administration > Account > Billing, where it is displayed alongside your account quota'
      - 'On average our users track around 3 hits per visit.'
  - url: https://matomo.org/start-free-analytics-trial/
    quotes:
      - 'Start your 21-day free trial'
      - 'No credit card required'
  - url: https://matomo.org/faq/general/what-is-the-billing-owner-permission-in-matomo/
    quotes:
      - 'Only Billing Owners can grant Billing Owner permissions.'
      - 'Navigate to Administration > Billing. Click on Billing Owners.'
      - 'contact Matomo Cloud support if your Billing Owner has left your company'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/README.md
    quotes:
      - 'Matomo is released under the GPL v3 (or later) license'
order: 1
---

Prices were read from Matomo's pricing page on 2026-12-22.

## Matomo Cloud

Cloud is priced by **hits** per month, in tiers from 50,000 to 10 million, with larger volumes by quote.[^1] We leave out the Cloud prices because we cannot cite them: the page fills them in with a script when you pick a tier. Its static text says "29 Per month", without a currency or a tier,[^1] so be wary of articles that quote a flat 29. Choose your own tier on the page.

Page views, events, downloads, outlinks, site searches, content tracking, crashes and requests from AI assistants each count as a hit. Heartbeat pings do not.[^2] Matomo says its users average about 3 hits a visit; a site that sends many events uses more. Your usage is under **Administration → Account → Billing**.[^2]

| Business plan | |
|---|---|
| Annual billing | Two months free[^1] |
| Trial | [[fact:matomo#cloud_trial]][^3] |
| Websites, users | 30 each[^1] |
| Goals, segments | 150 goals, 100 segments[^1] |
| Custom dimensions, custom reports, Tag Manager containers | 30, 100, 30[^1] |
| Raw data retention | [[fact:matomo#cloud_raw_retention]]; reports kept indefinitely[^1] |
| Hosting | [[fact:matomo#cloud_data_location]][^1] |

The plan includes the premium features On-Premise users pay for. Heatmaps and session recordings have monthly quotas, and the Data Warehouse Connector costs extra. Hits above your allowance cost extra. You can change plan at any time and pay the prorated difference, and switch between monthly and yearly billing.[^1]

**Billing Owner** is a separate permission from Super User. Only an existing Billing Owner can add another, under **Administration → Billing → Billing Owners**. If yours has left the company, contact Matomo support.[^4]

## Matomo On-Premise

The software is free under the GPL,[^5] with no limit on users or hits. You pay for your own servers and time. Paid features are plugins, sold one by one or in bundles:[^1]

| Bundle | Monthly billing | Yearly billing, per month | Limits | Adds |
|---|---|---|---|---|
| Community | Free | Free | None | All core features |
| Team | €275 | €230 | 4 users, 5M hits a month | Custom reports, funnels, users flow, media and form analytics, heatmaps and session recording, search keywords, WooCommerce, SEO web vitals |
| Business | €1,450 | €1,209 | 20 users, 30M hits | Cohorts, multi-channel attribution, activity log, roll-up reporting, ad conversion export, white label |
| Enterprise | €3,400 | €2,834 | 50 users, 100M hits | A/B testing, SAML and LDAP login, crash analytics |

A VIP tier above these is priced by quote. Only the Team bundle has a free trial. Updates are included while the subscription runs.[^1] Customers from before the current bundles can keep renewing at their old pricing, so an existing account may show different numbers.[^1]

Note the jump: the activity log and roll-up reporting start at Business, over five times the price of Team. If you need one of them, price the single plugin first.

## Choosing between them

A self-hosted database that grows every day needs updates, backups and archiving jobs, which Cloud does for you. On-Premise makes more sense when the data must stay in your own network or country, when traffic is large enough that per-hit pricing hurts, or when you need server settings Cloud does not expose. If you change your mind, Matomo can import On-Premise data into Cloud, or give you an export of your Cloud data.[^1]

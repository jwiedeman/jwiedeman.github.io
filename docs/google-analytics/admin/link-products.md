---
title: Link other Google products
summary: Connect Google Ads, Search Console, BigQuery and others under Admin, Product links. What each link gives you, the access it needs and its side effects.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9379420
  - https://support.google.com/analytics/answer/10737381
  - https://support.google.com/analytics/answer/10071301
  - https://support.google.com/analytics/answer/10071305
  - https://support.google.com/analytics/answer/9164320
  - https://support.google.com/analytics/answer/13420269
order: 7
---

All links are in **Admin → Product links**. Make them early: some, above all BigQuery, only work from the day they are created.

| Link | You get | Access needed |
|---|---|---|
| Google Ads | Ad cost in GA4; audiences and conversions in Ads | Editor in GA4, admin in Ads |
| Search Console | Google search queries, clicks and AI Overview impressions | Editor in GA4, verified owner in Search Console |
| [BigQuery](doc:google-analytics/setup/bigquery-export) | Raw events | Editor in GA4, Owner in Cloud |
| Google Business Profile | Calls, bookings and direction requests, for a rolling 6 months | Set in Admin |
| AdMob | App ad revenue | Editor in GA4, administrator in AdMob |
| Display & Video 360, Search Ads 360, Campaign Manager 360 | Campaign data and audiences | Access to both |

## Google Ads

1. Go to **Admin → Product links → Google Ads links → Link**.
2. Choose the accounts and confirm.
3. Keep **auto-tagging** on. Without it, Ads traffic cannot be matched to campaigns.
4. Decide on **personalized advertising**. Turning it on shares your audiences, and also [marks seven more events as key events](doc:google-analytics/setup/key-events).
5. Submit. Ads data appears within 48 hours.

Up to 400 links. One link to a manager account covers all the accounts under it, and shares your data with all of them.

If you unlink, cost and clicks disappear from reports for **all** dates, not only new ones.

## Search Console

1. Go to **Admin → Product links → Search Console links → Link**.
2. Choose the Search Console property and your web stream, then submit.
3. The reports are hidden at first. In **Reports → Library**, publish the **Search Console** collection.

Queries cannot be joined to what visitors did next: Google only combines them by landing page, country and device. Data runs two days late and goes back 16 months.

## Costs from other ad platforms

**Admin → Data collection and modification → Data import → Campaign data** takes cost, clicks and impressions by file or by direct connection to services including Meta, TikTok, Pinterest, Snap and Reddit. Rows match on campaign ID, source and medium, so your [campaign links](doc:google-analytics/use/campaign-links) need `utm_id`.

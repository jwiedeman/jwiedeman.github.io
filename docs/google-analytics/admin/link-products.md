---
title: Link other Google products
summary: Connect Google Ads, Search Console, BigQuery and others under Admin, Product links. What each link gives you, the access it needs and its side effects.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9379420
    quotes:
      - "In Admin, under Product links, click Google Ads links."
      - "In Google Ads, the Google account needs administrative access."
      - "you must be an administrator or editor to the property that you want to link"
      - "The option to Enable Personalized Advertising is on by default."
      - "these events are also marked as key events in your Google Analytics property"
      - "Google Ads data will be in your Google Analytics reports within 48 hours"
      - "For remarketing, at least one of the following must be activated for the property:"
      - "Google Signals User-provided data collection"
      - "You can create up to 400 links per property."
      - "A link to a Google Ads manager account counts as 1 link."
      - "any data that you import from Analytics will be available to all of your client accounts"
      - "will continue to be available in Analytics"
      - "will appear as (not set), along with Google Ads metrics (e.g., Cost, Clicks) for all date ranges"
  - url: https://support.google.com/analytics/answer/10737381
    quotes:
      - "In Admin, under Product links, click Search Console Links."
      - "you need the Editor role on the Google Analytics property, and you need to be a verified owner of the Search Console property"
      - "Displays impressions, clicks, and click-through rate (CTR) for your website's pages in generative AI features on Google Search"
      - "The Search Console collection of reports is unpublished by default. You can find the collection under Library"
      - "Search Console metrics are only compatible with Search Console dimensions and the following Google Analytics dimensions"
      - "Search Console keeps data for the last 16 months."
      - "48 hours after it is collected by Search Console"
      - "A Google Analytics property can have only one data stream linked to a Search Console property."
      - "You can't edit Search Console links."
  - url: https://support.google.com/analytics/answer/9823238
    quotes:
      - "In Admin, under Product Links, click BigQuery Links."
      - "You must be an Editor or above"
      - "You must also use an email address that has OWNER access to the BigQuery project"
  - url: https://support.google.com/analytics/answer/9164320
    quotes:
      - "Link your Google Analytics properties with Google Business Profiles (GBP) directly within the Admin panel."
      - "interactions, phone calls, bookings, direction requests, and website clicks"
      - "GBP metrics are available on a rolling 6-month window."
      - "You will see a new AdMob Links option under the Product Links section"
      - "manage connections between App Data Streams and AdMob apps"
      - "Leverage ad impressions as conversions for Google Ads tROAS campaigns"
      - "provided you have Admin or Editor access in Google Analytics and Administrator rights in AdMob"
      - "We've updated campaign data import to require a currency field whenever you upload cost data."
  - url: https://support.google.com/analytics/answer/10439659
    quotes:
      - "In Admin, under Product links, click Display & Video 360 links."
      - "Analytics exports audiences and conversions to Display & Video 360."
      - "If you have the Editor role for the Analytics property and the Admin role for the Display & Video 360 advertiser, you can complete the linking process."
      - "data generated before the linking process, will not be displayed in your reports"
  - url: https://support.google.com/analytics/answer/13504892
    quotes:
      - "Auto-tagging is not enabled"
      - "If you notice (not set) as a dimension in your Advertising reports, check for these common causes"
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "audiences, which are controlled by ads personalization in Google Analytics"
      - "we will be updating how Google Analytics data is managed for ads personalization later in 2026"
      - "the Consent Mode ad_personalization setting will exclusively control if that data is used for personalization in your Ads account"
  - url: https://support.google.com/analytics/answer/10071305
    quotes:
      - "Campaign data import was previously called Cost data import."
      - "Google Analytics currently supports the following direct 3P sources"
      - "Campaign data is joined to Analytics data using the required keys (utm_source, utm_medium, and date)."
      - "Optional, but highly recommended"
      - "must exactly match the values your users have logged"
      - "will attempt to pull 24 months of historical data into your Analytics property"
      - "should be tagged with a single unique value for utm_source and a single unique value for utm_medium"
  - url: https://support.google.com/analytics/answer/10071301
    quotes:
      - "In Admin, under Data collection and modification, click Data import."
      - "Campaign data: Third-party (non-Google) ad network clicks, cost and impression data"
order: 7
---

Links are made in **Admin → Product links**.

| Link | You get | Access needed |
|---|---|---|
| Google Ads[^1] | Ad cost in GA4; audiences and conversions in Ads | Editor in GA4, admin in Ads |
| Search Console[^2] | Google search queries, clicks, and figures for AI Overviews and AI Mode | Editor in GA4, verified owner in Search Console |
| [BigQuery](doc:google-analytics/setup/bigquery-export)[^3] | Raw events | Editor in GA4, Owner in Cloud |
| Google Business Profile[^4] | Calls, bookings and direction requests, for a rolling 6 months | Google's announcement does not say |
| AdMob[^4] | AdMob apps joined to your app streams, and ad impressions as conversions for Google Ads | Editor in GA4, administrator in AdMob |
| Display & Video 360[^5] | Campaign data in GA4, from the day of linking; audiences and conversions there | Editor in GA4, admin of the advertiser |

## Google Ads

1. Go to **Admin → Product links → Google Ads links → Link**.
2. Choose the accounts and confirm.
3. Decide on **personalized advertising**. It is on by default, and also [marks seven more events as key events](doc:google-analytics/setup/key-events).[^1]
4. Turn on **auto-tagging**. Without it, campaign names in GA4 can read `(not set)`.[^6]
5. Submit. Ads data appears within 48 hours.[^1]

Ads personalization decides whether your audiences can be used in Ads.[^7] Remarketing also needs Google signals or user-provided data collection turned on for the property.[^1] Google has said this control will move: for linked properties, only the consent mode signal `ad_personalization` will count. It said "later in 2026", and we found no exact date.[^7]

A property can have 400 links. One link to a manager account counts once, and makes the data you import from GA4 available to all the accounts under it.[^1]

If you unlink, old campaign names stay, but cost and clicks show `(not set)` for **all** dates, not only new ones.[^1]

## Search Console

1. Go to **Admin → Product links → Search Console links → Link**.
2. Choose the Search Console property and your web stream, then submit.
3. The reports are hidden at first. In **Reports → Library**, publish the **Search Console** collection.[^2]

Queries cannot be joined to what visitors did next: Google only combines the two by landing page, country and device. Data arrives 48 hours late and goes back 16 months. A property can have one Search Console link, and it cannot be edited, only deleted and made again.[^2]

### Can I see which query led to a sale?

Suppose Search Console shows 60 clicks for one query and 40 for another, both leading to `/boots`. GA4 shows five purchases for the landing page. Those numbers cannot tell you that three purchases came from the first query and two from the second. That split assumes the same purchase rate for both queries.

Compare search performance by query in Search Console. For a comparison with GA4 outcomes, group by the landing page and use the same dates, country and device filters on both sides.[^2]

## Costs from other ad platforms

**Admin → Data collection and modification → Data import → Campaign data** takes cost, clicks and impressions from other ad networks,[^9] by file or by direct connection to Meta, Pinterest, Reddit, Snap and TikTok.[^8] Cost needs a currency.[^4]

Rows match on source, medium and date, and the text must be identical: `Facebook` is not `facebook`. A campaign ID is optional but recommended, so put `utm_id` in your [campaign links](doc:google-analytics/use/campaign-links) too.[^8]

The direct connections try to fetch the last 24 months. They need one source and one medium for the whole platform. If your links use both `fb` and `facebook`, import a file instead.[^8]

### Check one unmatched cost row

Suppose the tagged visit has source `facebook`, medium `paid-social` and campaign ID `1042`. Compare the exported row with the values actually collected on the same day.[^8]

| Imported source | Imported medium | What to check |
|---|---|---|
| `Facebook` | `paid-social` | Capitalization of the source |
| `facebook` | `paid_social` | Underscore in place of the hyphen |
| `facebook` | `paid-social` | Date and any optional campaign keys used in the import |

Keep the spelling used by historical visits when preparing a backfill. Standardize future links separately so a naming change does not strand older cost rows.

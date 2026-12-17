---
title: Attribution and click IDs
summary: Each X event has a post-engagement window of 1 to 30 days (30 by default) and a post-view window of off to 30 days (1 by default); ad clicks bring a twclid parameter that ties a conversion back to the click.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.x.com/en/help/campaign-setup/create-website-conversions-campaign
  - https://help.x.com/en/business-and-advertising/common-analytics-discrepancies
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.tealium.com/client-side-tags/x-pixel-tag/
order: 1
---

## Windows

Windows are set on each event in Events Manager.

| Window | Options | Default |
|---|---|---|
| Post-engagement | 1, 2, 3, 5, 7, 14 or 30 days | [[fact:x-ads#default_engagement_window]] |
| Post-view | Off, 1, 2, 3, 5, 7, 14 or 30 days | [[fact:x-ads#default_view_window]] |

X's page with these options could not be fetched directly by us; the values come from X's help text as shown in search results.

**Engagement** on X is broader than a link click. Any engagement with the ad, such as a like, can count, so X will credit conversions that your analytics tool sees as direct or organic.

## Why X reports differently from your analytics

Analytics tools usually credit the last link click. X credits any engagement within 30 days and any view within a day by default, and does so per X's own data. Expect X to report conversions that your analytics files elsewhere, and the reverse for people who saw the ad on one device and bought on another. X keeps a help page on common analytics discrepancies.

## The click ID

When someone clicks through from an X ad, X appends `twclid` to the landing page URL. The pixel, with first-party cookies on, stores it in `_twclid`; X's server-side GTM tag keeps that cookie for about 390 days. Send it with every Conversion API event when you have it.

You lose it when redirects drop query parameters, or when the conversion happens on another domain. Save it with the lead or order, for example in a hidden form field, so your server can send it later.

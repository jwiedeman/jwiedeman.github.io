---
title: Adobe Advertising
summary: Adobe's contract-priced ad-buying suite, made up of Advertising DSP for display, video and CTV, Search, Social, & Commerce for search and social campaigns, and Creative for ad serving.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/introduction/dsp-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/introduction/about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/creative/home.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/overview.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/campaign-management/campaign-management-overview.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-settings.md
  - https://adnews.com.au/news/adobe-unveils-tubemogul-plan-launches-advertising-cloud
---

Adobe Advertising is three products sold together or separately, under contract with no published price:

| Product | Does | Formerly |
|---|---|---|
| **Advertising DSP** | Buys display, video, connected TV, audio and native inventory programmatically, with audience targeting, brand safety and cross-device options | TubeMogul |
| **Advertising Search, Social, & Commerce** | Manages and bid-optimizes campaigns you run on Google Ads, Microsoft Advertising, Meta and other networks, in portfolios with spend forecasts | Adobe Media Optimizer (AMO) |
| **Advertising Creative** | Hosts ads and builds dynamic and personalized creative, with AI tools for templates | |

It is a buy-side platform: you use it to place ads elsewhere, not to sell your own inventory.

## How measurement works

Clicks and impressions are recorded by Adobe Advertising's servers (the `everesttech.net` domain). Conversions reach it in one of three ways:

1. **Adobe Analytics**, through the **Analytics for Advertising** integration. Landing URLs carry two tracking codes, the AMO ID (`s_kwcid`) and the EF ID (`ef_id`); Analytics records them, and its events flow back to Adobe Advertising every hour for reporting and bidding. Adobe recommends this route.
2. **An EF ID feed** of online and offline conversions from your own systems, also recommended by Adobe because it does not depend on cookies.
3. **Adobe Advertising conversion tags** on your conversion pages, the older pixel method, plus transaction ID feeds and imported Google Ads conversions.

See [click IDs](doc:adobe-advertising/reference/click-ids), [conversion tracking](doc:adobe-advertising/setup/conversions) and [attribution](doc:adobe-advertising/setup/attribution).

## Who it suits

- Large advertisers already on Adobe Analytics, Audience Manager or Experience Platform, who want media reported and optimized against the same site data and segments.
- Teams running big search portfolios across several networks that want one bidding system over them.
- Programmatic video and connected TV buyers; Adobe highlights a Roku partnership for CTV.

## When to use something else

- **Small budgets.** The platform is sold to enterprises and agencies, with an Adobe implementation team doing setup.
- **No Adobe Analytics.** Much of the value is the Analytics link. Without it you depend on pixel tracking, which Safari and Firefox cookie limits weaken.
- **You only buy on one network.** Google Ads or Meta's own tools are enough for a single channel.
- **You want self-service setup.** Tracking codes, integration and server-side insertion are configured by Adobe's team, not by you alone.

## Account structure

DSP campaigns nest as **campaign → package (optional) → placement → ad**. Campaigns hold flight dates, budget and frequency caps; packages group placements for a shared budget and goal; placements hold targeting; ads hold creative and tracking. Search, Social, & Commerce groups synced ad network campaigns into **portfolios** that are optimized as a unit. See [account structure](doc:adobe-advertising/admin/account-structure).

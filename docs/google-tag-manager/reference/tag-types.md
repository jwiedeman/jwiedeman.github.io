---
title: "Tag types"
summary: "Every tag type built in to web containers, and which ones work in AMP, app and server containers."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6106924
  - https://support.google.com/tagmanager/answer/6107167
  - https://support.google.com/tagmanager/answer/17326492
  - https://support.google.com/tagmanager/answer/9442095
  - https://support.google.com/tagmanager/answer/7549390
  - https://developers.google.com/tag-platform/tag-manager/restrict
  - https://support.google.com/tagmanager/answer/4620708
  - https://developers.google.com/tag-platform/tag-manager/server-side/intro
  - https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
order: 1
---

## Google

| Tag | Use |
|---|---|
| Google Analytics | [Destination tag](doc:google-tag-manager/setup/google-tag) for GA4 |
| Google Analytics: GA4 Event | Sends one event |
| Google Ads | Destination tag for an Ads account |
| Google Ads Conversion Tracking | Records a conversion |
| Google Ads Remarketing | Adds visitors to audiences |
| Floodlight | Destination tag for Campaign Manager 360 |
| Floodlight Counter, Floodlight Sales | Floodlight activities |
| Merchant Center | Destination tag for a conversion source |
| Conversion Linker | Stores ad click IDs. Not needed when a Google or destination tag runs on every page |
| Google Tag | The older base tag, formerly GA4 Configuration |

Universal Analytics tags stopped being useful when Google shut that product down. Delete any that remain.

## Custom

| Tag | Use |
|---|---|
| [Custom HTML](doc:google-tag-manager/use/custom-html) | Any script or markup |
| Custom Image | A pixel |
| [Templates](doc:google-tag-manager/use/templates) | Anything added from the gallery or built by you |

## Vendor tags built in to web containers

AB Tasty, AdAdvisor (Neustar), AdRoll, AWIN, Bizrate Insights, comScore, Conversant, Crazy Egg, Criteo, DistroScale, dstillery, Eulerian, FoxMetrics, Hotjar, Infinity, K50, LeadLab, LinkedIn, Lytics, Marin, Microsoft Advertising (listed as Bing Ads), Mouseflow, Nielsen, Nudge, Oktopost, Optimize Media, OwnerListens, Perfect Audience, Personali, Pinterest, Placed, Pulse Insights, Quantcast, Quora, Rawsoft, SaleCycle, Shareaholic, Survicate, Tradedoubler, Turn (Amobee), Twitter, UpSellIt, Ve Interactive, VisualDNA, Xtremepush, Yieldify.

Google's release notes show no new web vendor tags after April 2019, and the list itself marks several vendors as renamed. Before using one, compare it with the vendor's current instructions, and check whether the vendor offers a gallery template. Meta and TikTok have no built-in tag.

## Other containers

| Container | Available |
|---|---|
| AMP | Google Ads, Google Analytics, Floodlight, Custom Image, and publisher analytics such as Adobe Analytics, Chartbeat, comScore, Parse.ly, Piano, Quantcast, Segment and Snowplow. No Custom HTML |
| iOS, Android | Google Analytics (Firebase), Google Ads, Floodlight, Custom Image, Function Call, adjust, AppsFlyer, Kochava, Singular, Tune |
| Server | Google Analytics: GA4, Google Ads Conversion Tracking, Google Ads Remarketing, Floodlight Counter and Sales, Conversion Linker, and templates |

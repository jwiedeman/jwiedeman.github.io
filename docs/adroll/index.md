---
title: AdRoll
summary: AdRoll buys display, native, video, connected TV and social ads for you, mostly to show your products again to people who already visited your site.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
  - https://help.adroll.com/hc/en-us/articles/360003797231-NextRoll-Data-Collection
  - https://help.adroll.com/hc/en-us/articles/360049671671-AdRoll-Pricing-Model
  - https://help.adroll.com/hc/en-us/articles/360016661011-Discrepancies-in-Traffic-and-Conversion-Tracking
  - https://www.adroll.com/pricing
  - https://www.adroll.com/about/news/adroll-unifies-under-one-brand-empowering-marketers-with-an-ai-powered-connected-advertising-platform
---

AdRoll is an advertising platform owned by NextRoll, Inc. You put its pixel on your site, it builds audiences from the people who visit, and it bids for ad space to reach those people again on websites, apps, connected TV and social networks. It also runs prospecting ("brand awareness") campaigns to new people. The B2B product that used to be called RollWorks has been sold as AdRoll ABM since August 2025.

## How it works

1. You create an account with one **advertiser profile** per website. Each profile has its own pixel.
2. You add the [pixel](doc:adroll/setup/install) to every page. It sets a cookie, records the page and sends it to AdRoll.
3. You define **audiences**: everyone, people who saw a URL, people who fired an [event](doc:adroll/reference/events), or a customer list you upload. Some audiences are marked as conversions.
4. Campaigns target or exclude those audiences. AdRoll bids in ad auctions on your behalf.
5. Conversions are credited to ads that were clicked or seen within the [attribution windows](doc:adroll/use/attribution).

## What it costs

AdRoll sells media on a dynamic CPM basis: you pay what the impressions cost at auction, and AdRoll keeps a margin. It does not price by click or by conversion. The self-service "Ads" package is pay as you go, with cross-channel attribution and social ads sold as add-ons. Managed service and an annual "Advanced" package are sold through sales. AdRoll does not publish prices for these on its pricing page.

## Who it suits

- Online shops on Shopify, WooCommerce, BigCommerce, Wix, Squarespace or PrestaShop, which have integrations that place the pixel and sync the product feed.
- Small teams that want retargeting across many channels from one screen rather than separate Google, Meta and display accounts.
- B2B teams running account-based campaigns, through AdRoll ABM.

## When to use something else

- **Your audience is mostly in Europe, Brazil or Quebec and you will not run a consent banner.** Without consent AdRoll does not track those visitors at all, so the audiences stay small. See [consent](doc:adroll/setup/consent).
- **You need to reconcile ad spend against revenue exactly.** AdRoll counts only conversions it can see on your own site, and Safari's tracking limits hide some of them. Expect it to differ from your shop and your analytics.
- **You need native app tracking.** The pixel only works in browsers. Apps need the AppsFlyer integration.
- **You buy media at scale through an agency.** A full demand-side platform gives more control over inventory and fees.

## Where to start

[Install the pixel](doc:adroll/setup/install), set up [consent](doc:adroll/setup/consent), then [track conversions](doc:adroll/setup/track-events).

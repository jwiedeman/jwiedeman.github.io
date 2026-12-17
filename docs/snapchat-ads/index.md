---
title: Snapchat Ads
summary: Snap's self-serve advertising on Snapchat, bought in Ads Manager and measured with the Snap Pixel on your site and the Conversions API from your server.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/overview
  - https://developers.snap.com/api/marketing-api/Conversions-API/Introduction
  - https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
  - https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
  - https://techcrunch.com/2017/05/04/snapchat-ad-manager
---

Snapchat Ads places ads inside the Snapchat app. You buy them in Snap's Ads Manager with a budget and a goal, and they are priced in an auction. Snap does not publish a rate card.

## How measurement works

1. An **Organization** owns one or more **ad accounts** and a **Snap Pixel**, identified by a pixel ID.
2. The pixel, a script loaded from `sc-static.net`, runs on your pages through the `snaptr` function. It stores a first-party cookie, `_scid`, and sends events such as `PAGE_VIEW` and `PURCHASE`.
3. When someone swipes up or clicks an ad, Snap adds `ScCid` to the landing page address. This click ID ties the visit to the ad.
4. The **Conversions API** sends the same events from your server to `tr.snapchat.com`. Snap recommends running it alongside the pixel.
5. A shared ID on both copies lets Snap [count the event once](doc:snapchat-ads/setup/deduplication).

## Who it suits

Brands whose customers use Snapchat, apps that want installs, and shops with a product catalog for dynamic ads. Check Snap's own audience figures for your market before committing budget.

## When to use something else

- **You cannot send visitor data to Snap.** The pixel shares page views and identifiers by design.
- **You need numbers that match your books.** Snap credits conversions up to 28 days after a swipe and 1 day after a view by default, and app results from iOS are limited by Apple's SKAdNetwork rules.
- **Your audience is not on Snapchat.** No amount of tracking fixes the wrong channel.

Start with [installing the pixel](doc:snapchat-ads/setup/install).

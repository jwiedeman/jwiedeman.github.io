---
title: "Snapchat Ads"
summary: "Snap's self-serve advertising on Snapchat, bought in Ads Manager and measured with the Snap Pixel on your site and the Conversions API from your server."
status: proven
checked: 2026-12-22
sources:
  - url: https://forbusiness.snapchat.com/advertising/pricing
    quotes:
      - "The minimum spend per day is $5, although we recommend $20-50 per day."
      - "When you set up your ad, you can see estimates of reach and results"
      - "Learn more about the Snapchat ad auction to understand how it serves the right ads to the right people and then determines how much to charge the winning ad."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/overview
    quotes:
      - "The highest level object is an Organization."
      - "One or more Ad Accounts."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
    quotes:
      - "https://sc-static.net/scevent.min.js"
      - "snaptr('track', 'PAGE_VIEW');"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI
    quotes:
      - "When a user clicks or swipes up on a Snapchat ad, the query parameter, &ScCid= is appended to the outgoing URL."
      - "The sc_cookie1 parameter should contain the _scid cookie value."
      - "We recommend our web advertisers implement Conversions API alongside a Pixel integration"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/measurement
    quotes:
      - "28 days post-swipe, 2 day post-view for engaged views (5 seconds or longer) and 1 day post-view (views shorter than 5 seconds)"
      - "Due to the attribution methodology of Apple’s SKAdNetwork there are some limitations when fetching reporting"
  - url: https://forbusiness.snapchat.com/advertising/snap-pixel
    quotes:
      - "Yes, the Snap Pixel is free."
      - "The Conversions API itself is free to install, but some partner installation options might have a cost."
---

Snapchat Ads places ads inside the Snapchat app. You buy them in Snap's Ads Manager through an auction. The minimum is $5 a day; Snap recommends $20 to $50 a day so its system can learn who responds.[^1] The pixel and the Conversions API are free, though some partner connectors may charge.[^6]

## How measurement works

1. An **Organization** owns one or more **ad accounts**.[^2] A **Snap Pixel**, identified by a pixel ID, belongs to it too; see [account structure](doc:snapchat-ads/admin/account-structure).
2. The pixel, a script loaded from `sc-static.net`, runs on your pages through the `snaptr` function and sends events such as `PAGE_VIEW` and `PURCHASE`.[^3]
3. When someone swipes up on or clicks an ad, Snap adds `ScCid` to the landing page address.[^4] This [click ID](doc:snapchat-ads/setup/click-ids) ties the visit to the ad. The pixel also keeps a first-party cookie, `_scid`.[^4]
4. The **Conversions API** sends the same events from your server. Snap recommends running it alongside the pixel.[^4]
5. A shared ID on both copies lets Snap [count the event once](doc:snapchat-ads/setup/deduplication).

## When to use something else

- **You cannot send visitor data to Snap.** The pixel shares page views and identifiers by design, and Snap's terms make [notice and consent](doc:snapchat-ads/setup/consent) your job.
- **You need numbers that match your books.** By default Snap credits conversions up to 28 days after a swipe and 1 or 2 days after a view, and iPhone app results are limited by Apple's SKAdNetwork.[^5]
- **Your audience is not on Snapchat.** Ads Manager estimates reach while you set up an ad,[^1] so check your market before committing budget.

Start with [installing the pixel](doc:snapchat-ads/setup/install).

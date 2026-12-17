---
title: Google Ads
summary: Google's self-serve ad auction for Search, YouTube, Display, Shopping and more. You set a budget and bids, pay per click or impression, and measure results with conversion tracking on your site.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/9028765
  - https://support.google.com/google-ads/answer/2375423
  - https://support.google.com/google-ads/answer/10995103
  - https://support.google.com/google-ads/answer/6270625
  - https://support.google.com/google-ads/answer/7548399
  - https://support.google.com/google-ads/answer/10548233
---

Google Ads sells ad space on Google Search, YouTube, the Display Network, Shopping, Maps, Gmail and Discover through an auction. You decide what to spend; Google decides who sees the ad and what each click or impression costs. Until July 2018 it was called Google AdWords.

## What it costs

There is no license fee and no minimum spend. You pay for clicks, impressions or views, at prices set by the auction. Each campaign has an average daily budget. Google may spend up to twice that on a busy day, but over a month it will not charge more than 30.4 times the daily figure. Agencies and the tools you use to manage the account cost extra, if you use them.

## How it fits together

1. An **account** (ID like `123-456-7890`) holds billing, users and conversion settings. Agencies group accounts under a [manager account](doc:google-ads/admin/account-structure).
2. **Campaigns** hold the budget, bidding strategy and targeting. **Ad groups** inside them hold keywords or audiences and the ads.
3. **Auto-tagging** adds a [click ID](doc:google-ads/reference/click-ids) to the landing page URL of every ad click.
4. The **Google tag** on your site (ID like `AW-XXXXXXXXX`) stores that click ID in a first-party cookie. When the visitor later buys or signs up, a [conversion](doc:google-ads/setup/track-events) is sent back and credited to the click.
5. **Smart Bidding** uses those conversions to set bids. Bad conversion data means bad bids, which is why most of this book is about measurement.

## Who it suits

- Businesses whose customers search for what they sell. Search ads catch demand that already exists.
- Shops with a product feed, through Shopping and Performance Max campaigns via Merchant Center.
- Anyone who can measure a sale or lead and feed it back. Automated bidding needs conversions to work.

## When to look elsewhere

- **Nobody searches for your product yet.** Search ads only catch existing demand. Display, YouTube and social platforms target by interest instead, and are judged differently.
- **You cannot measure results.** Without conversions you are left with manual bidding and guesswork about what worked.
- **You need the numbers to match your books.** Ads reports conversions on the day of the click, includes modeled conversions where consent or browsers hide them, and uses its own attribution. Google says gaps of up to 20% against other tools are expected.
- **Your buyers are not on Google.** Microsoft Advertising reaches Bing users, and B2B buyers may be easier to target by job on LinkedIn.

## What surprises people

- Conversion figures for recent days keep rising for weeks, because late conversions are added to the date of the click.
- Secondary conversion actions appear only under "All conversions" and are not used for bidding. See [primary and secondary](doc:google-ads/setup/track-events#primary-or-secondary).
- Changing a conversion setting applies only from that moment. Past data is never recalculated.
- Since 2026, Google has been turning Google tags into Tag Manager containers. The [install page](doc:google-ads/setup/install) explains what that means for Ads.

`ads.txt` is a publisher file. You need it only if you sell ad space on your own site, not to buy ads.

Start with [install](doc:google-ads/setup/install), then [track conversions](doc:google-ads/setup/track-events).

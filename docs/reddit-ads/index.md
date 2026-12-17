---
title: Reddit Ads
summary: Reddit's self-serve ad platform; you measure results with the Reddit Pixel on your site and the Conversions API from your server, and Reddit uses those events for reporting, audiences and bidding.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/supported-conversion-events
  - https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
  - https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
  - https://www.cnbc.com/2024/03/21/reddit-ipo-rddt-starts-trading-on-nyse.html
  - https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice
---

Reddit Ads places promoted posts in Reddit feeds and conversation threads. Advertisers target by community (subreddit), interest, keyword and location. Measurement uses the **Reddit Pixel**, a script on your site, and the **Conversions API (CAPI)**, which sends the same events from your server.

## How it works

1. A business admin creates a **pixel** in Business Manager and links it to ad accounts.
2. The pixel's base code loads `pixel.js` from `redditstatic.com`, sets first-party cookies and sends a `PageVisit`.
3. Ad clicks arrive with an `rdt_cid` click ID in the URL, which the pixel passes back automatically.
4. Your code, the point-and-click **event setup tool**, Google Tag Manager or a Shopify integration sends events such as `AddToCart` and `Purchase`.
5. CAPI can send the same events from your server, with a shared `conversionId` so Reddit keeps only one.
6. Reddit credits conversions within the account's [attribution windows](doc:reddit-ads/use/attribution).

## Who it suits

- Products with a clear community on Reddit: games, technology, hobbies, finance, niche consumer goods.
- Advertisers who want to reach people while they research a purchase in discussion threads.
- Shops with a product catalog, for dynamic product ads, which need `ViewContent`, `AddToCart` and `Purchase`.

## When to use something else

- **You need precise demographic targeting.** Reddit knows communities and interests better than age, income or job.
- **You will not install the pixel or CAPI.** Since July 13, 2026, Reddit's API requires a conversion pixel on every ad group, and conversion campaigns depend on its events.

## Costs

Creating an account is free. You pay for media through lifetime or daily budgets, at the campaign level with campaign budget optimization or per ad group. Reddit says an ad group may overspend its budget by up to 20% because of live auctions; a campaign spend cap, if you set one, is never exceeded. We did not find a published minimum budget.

## Ownership

Reddit, Inc. has been a public company since its listing on the New York Stock Exchange (RDDT) on March 21, 2024. See the [timeline](doc:reddit-ads/history/timeline).

Start with [account structure](doc:reddit-ads/admin/account-structure), then [install the pixel](doc:reddit-ads/setup/install).

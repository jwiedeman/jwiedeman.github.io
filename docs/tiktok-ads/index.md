---
title: TikTok Ads
summary: TikTok's self-serve ad platform; you measure results with the TikTok Pixel in the browser and the Events API from your server, and TikTok uses those events to report and optimize.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/get-started-pixel
  - https://ads.tiktok.com/help/article/events-api
  - https://ads.tiktok.com/help/article/budget?lang=en
  - https://ads.tiktok.com/help/article/about-business-center-roles-and-permissions
  - https://newsroom.tiktok.com/introducing-tiktokfor-business?lang=en
  - https://www.forrester.com/blogs/tiktok-seals-the-deal-with-new-us-joint-venture
---

TikTok Ads Manager is where you buy video ads in the TikTok feed. For websites, the part that needs technical work is measurement: the **TikTok Pixel**, a script on your pages, and the **Events API**, which sends the same events from your server. TikTok uses those events to count conversions, build audiences and steer bidding toward people likely to convert.

## How it works

1. A person clicks or watches an ad. On a click, TikTok adds a `ttclid` parameter to your landing page URL.
2. The pixel loads on your page, stores the click ID and its own browser ID (`_ttp`) in first-party cookies, and sends a page view.
3. Your code, Event Builder or a partner plugin sends events such as `AddToCart` and `Purchase` with a value and currency.
4. Optionally, your server sends the same events through the [Events API](doc:tiktok-ads/setup/server-side), with a shared `event_id` so TikTok counts each one once.
5. TikTok matches events to ad exposure inside the [attribution window](doc:tiktok-ads/use/attribution) and reports them in Ads Manager.

## Who it suits

- Consumer brands whose buyers are on TikTok and who can produce short vertical video regularly.
- Shops that want TikTok to optimize for purchases, which needs a working pixel or Events API with values.
- Advertisers who already run Meta or Snapchat ads; the event model is close, so most of the work carries over.

## When to use something else

- **You sell to businesses by job title.** TikTok targets by interest and behavior, not employer or seniority.
- **Your budget is small.** A campaign's daily budget must be [[fact:tiktok-ads#min_campaign_daily_budget]] and an ad group's [[fact:tiktok-ads#min_adgroup_daily_budget]]. Conversion optimization needs a steady flow of events per ad group before it works well.
- **You cannot produce video.** The format is the product. Static creative has few placements.
- **Your legal team rules out sending visitor data to TikTok.** Consent mode and server-side sending reduce what is shared, but do not remove TikTok as a recipient.

## Costs

There is no fee for Ads Manager, the pixel or the Events API. You pay for media, through daily or lifetime budgets at the campaign and ad group levels. The budget type cannot be changed after launch, only the amount.

## Ownership

TikTok is owned by ByteDance. The US joint venture formed in January 2026 took over US data and content moderation; reports at the time said advertising and e-commerce stayed with ByteDance-controlled entities. See the [history](doc:tiktok-ads/history/timeline).

Start with [how accounts are structured](doc:tiktok-ads/admin/account-structure), then [install the pixel](doc:tiktok-ads/setup/install).

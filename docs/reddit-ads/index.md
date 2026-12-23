---
title: Reddit Ads
summary: Reddit's self-serve ad platform; you measure results with the Reddit Pixel on your site and the Conversions API from your server, and Reddit uses those events for reporting, audiences and bidding.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1713445/000162828024006294/reddits-1q423.htm
    quotes:
      - "match the organic content that is consumed by Redditors across various product surfaces like feeds and conversation pages"
      - "Multiple audience reach options are currently supported: interest, community, keyword, geography, custom audience and reengaging using the Reddit Pixel."
  - url: https://business.reddithelp.com/articles/Knowledge/reddit-pixel
    quotes:
      - "the Pixel will allow you to track actions that visitors take after seeing or clicking your ad on Reddit"
      - "Set up events: Send conversion events in Google Tag Manager."
      - "Event setup tool (recommended): Configure conversion events for your pixel"
      - "Link the Reddit Ads with Shopify to set up your Reddit Pixel without manual code and sync your product catalog."
  - url: https://business.reddithelp.com/articles/Knowledge/pixel-sharing
    quotes:
      - "Only business admins can manage Pixels."
      - "Once created, link it to ad accounts."
      - "A Pixel is used for sales and leads campaigns, catalogs"
      - "for targeting, optimization, monitoring, troubleshooting, and measurement"
  - url: https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
    quotes:
      - "The Pixel base code will register a PageVisit event when it's triggered by default."
      - "https://www.redditstatic.com/ads/pixel.js?pixel_id="
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/click-id-persistence
    quotes:
      - "appended to the landing page URL when a user clicks through an ad from Reddit"
      - "By default, this match key is automatically shared when passing events with the Reddit Pixel."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
    quotes:
      - "CAPI supports a variety of sources, including web, app, and offline events."
      - "Create a unique conversion ID for every distinct conversion event."
      - "We require event deduplication if you use the Reddit Pixel and Conversions API together"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/verify-events
    quotes:
      - "Ensure VIEW_CONTENT, ADD_TO_CART, and PURCHASE are included."
  - url: https://business.reddithelp.com/articles/Knowledge/Overview-Reddit-Ads-Audience-and-Targeting
    quotes:
      - "Reddit audiences help you reach users based on their relevant keywords, communities, and interests."
      - "Create or upload a list of users to target."
      - "Demographics targets users based on location or gender."
      - "Choose preferred or spoken languages to target."
      - "Share ads to users using a specific device and carrier."
  - url: https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice
    quotes:
      - "Starting July 13th, 2026, all ad groups and campaign budget optimization (CBO) campaigns require a conversion_pixel_id to be set."
  - url: https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
    quotes:
      - "Creating an account is free and only takes a couple of minutes"
  - url: https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
    quotes:
      - "your ad group may overspend its budget by up to 20%"
      - "Campaigns are never billed more than this amount."
      - "When CBO is off, you set a separate budget for each ad group."
      - "Lifetime budget: The maximum amount you'd like to spend between your start and end dates."
  - url: https://www.cnbc.com/2024/03/21/reddit-ipo-rddt-starts-trading-on-nyse.html
    quotes:
      - "as Reddit begins trading on the NYSE, in New York, March 21, 2024"
  - url: https://business.reddithelp.com/articles/Knowledge/Set-up-a-Reddit-Ads-Campaign
    quotes:
      - "Although you may choose to not enable a Pixel, we recommend enabling a Pixel"
      - "If you haven't set up the Reddit Pixel or CAPI, only Clicks is available."
      - "At least $100/day for Purchase events. Move to PageVisit on lower budgets."
---

Reddit Ads places ads in Reddit's feeds and conversation pages. Advertisers can target by community, interest, keyword, geography and their own audiences.[^1] Results are measured with the **Reddit Pixel**, a script on your site,[^2] and the **Conversions API (CAPI)**, which takes web, app and offline events from your server.[^6]

## How it works

1. A business admin creates a **pixel** and links it to ad accounts, which use its events for targeting, optimization and measurement.[^3]
2. The pixel's base code loads `pixel.js` from `redditstatic.com` and sends a `PageVisit`.[^4]
3. Ad clicks arrive with an `rdt_cid` click ID in the URL, which the pixel passes back automatically.[^5]
4. The point-and-click **event setup tool**, your own code, Google Tag Manager or a Shopify integration sends events such as `AddToCart` and `Purchase`.[^2]
5. CAPI can send the same events from your server. Give both copies one conversion ID so that Reddit counts the sale once; Reddit requires deduplication when you use both.[^6]
6. Reddit credits conversions within your [attribution windows](doc:reddit-ads/use/attribution).

## Who it suits

- Products with a clear community on Reddit: games, technology, hobbies, finance, niche consumer goods.
- Advertisers who want to reach people while they research a purchase in discussion threads.
- Shops with a product catalog. Dynamic product ads need `ViewContent`, `AddToCart` and `Purchase` events.[^7]

## When to use something else

- **You need to target by job title or employer.** Reddit's targeting overview covers communities, interests, keywords, location, gender, language, devices, carriers and your own lists.[^8] It lists no job targeting.
- **You will not use a pixel.** Without the pixel or CAPI, sales and leads campaigns can only optimize for clicks.[^13] The Ads API has required a pixel ID on every ad group since July 13, 2026,[^9] although Reddit's Ads Manager guide still calls the pixel optional for awareness campaigns.[^13]

## Costs

Creating an account is free.[^10] You pay for media from a lifetime or daily budget, set on the campaign if campaign budget optimization is on and on each ad group if it is off. An ad group may overspend its budget by up to 20% because auctions are live. The optional campaign spend cap is firm: Reddit says it never bills more than that.[^11] Reddit's budget page gives no minimum. Its setup guide recommends at least $100 a day when you optimize for `Purchase`, and optimizing for `PageVisit` if you spend less.[^13]

## Ownership

Reddit, Inc. has been a public company since March 21, 2024, when it began trading on the New York Stock Exchange.[^12] See the [timeline](doc:reddit-ads/history/timeline).

Start with [account structure](doc:reddit-ads/admin/account-structure), then [install the pixel](doc:reddit-ads/setup/install).

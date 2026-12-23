---
title: TikTok Ads
summary: TikTok's self-serve ad platform. You measure results with the TikTok Pixel in the browser and the Events API from your server, and TikTok uses those events to report and optimize.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/tiktok-pixel
    quotes:
      - 'TikTok Pixel is a piece of code that you can place on your website that allows you to share website events with TikTok.'
      - 'Optimize your campaigns and find new customers'
  - url: https://ads.tiktok.com/help/article/events-api
    quotes:
      - 'we recommend having an Events API integration with your existing Pixel integration'
      - 'Pixel or Events API set-up is a pre-requisite for our Web Conversions objective in TikTok Ads Manager.'
  - url: https://github.com/tiktok/gtm-template-eapi/blob/main/template.js
    quotes:
      - 'const locationData = getDataFromUrl(eventData.page_location); if (locationData.ttclid) { return decodeUriComponent(locationData.ttclid); }'
  - url: https://ads.tiktok.com/help/article/ad-targeting
    quotes:
      - 'Ad targeting allows you to deliver ads to specific people based on:'
      - 'Smart targeting'
  - url: https://ads.tiktok.com/help/article/budget?lang=en
    quotes:
      - 'Campaign level: Budget must exceed $50'
      - 'Ad group level: Budget must exceed $20'
      - 'you cannot switch between budget types once a campaign or ad group is live'
  - url: https://ads.tiktok.com/help/article/learning-phase
    quotes:
      - 'Typically, volatility starts to decline after about 25 campaign results or 7 days from when the campaign enters the learning phase.'
  - url: https://ads.tiktok.com/help/article/ad-set-up
    quotes:
      - 'Select your ad format - Single video, Carousel, or Collection Ads.'
      - 'Carousel ad can display images.'
  - url: https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc
    quotes:
      - 'ByteDance retains 19.9% of the Joint Venture.'
      - 'TikTok global''s U.S. entities will manage global product interoperability and certain commercial activities, including e-commerce, advertising, and marketing.'
      - 'TikTok USDS Joint Venture''s mandate is to secure U.S. user data, apps and the algorithm'
      - 'have decision-making authority for trust and safety policies and content moderation'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'i="_tt_enable_cookie",a="_ttp",c="tt_sessionId",u="tt_pixel_session_index",s="ttcsid"'
      - 'eM(e8,o),this.ttclidCookieValue=o'
  - url: https://ads.tiktok.com/help/article/event-deduplication
    quotes:
      - 'You must share Event ID (event_id) as a parameter through both Pixel and Events API to ensure deduplication takes place.'
  - url: https://ads.tiktok.com/help/article/standard-events-parameters
    quotes:
      - 'content_type, quantity, description, content_ids, currency, value ''AddToCart'' Sales'
  - url: https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
    quotes:
      - 'You''ll have to create a new ad group to use a new Attribution window and Event count.'
---

TikTok Ads Manager is where you buy ads on TikTok. For a website, the part that needs technical work is measurement: the **TikTok Pixel**, a script on your pages,[^1] and the **Events API**, which sends events from your server. TikTok recommends running both, and a campaign with the web conversions objective needs at least one of them.[^2]

## How it works

1. The address of the page a person lands on after clicking an ad carries a `ttclid` parameter, the click ID.[^3]
2. The pixel stores the click ID and its own browser ID, `_ttp`, in [cookies on your domain](doc:tiktok-ads/setup/consent#cookies-the-pixel-sets).[^9]
3. Your code, Event Builder or a partner plugin sends [events](doc:tiktok-ads/setup/track-events) such as `AddToCart` and `Purchase`, with a value and a currency.[^11]
4. Your server can send the same events through the [Events API](doc:tiktok-ads/setup/server-side), with a shared `event_id` so each is counted once.[^10]
5. TikTok credits a conversion to an ad if it falls inside the ad group's [attribution window](doc:tiktok-ads/use/attribution).[^12]

## When to use something else

- **You sell to people by employer or job title.** TikTok's targeting is built on demographics, audiences, device type and automated "smart" targeting.[^4] [LinkedIn](doc:linkedin-ads) knows where people work.
- **Your budget is small.** A campaign's daily budget must be [[fact:tiktok-ads#min_campaign_daily_budget]] and an ad group's [[fact:tiktok-ads#min_adgroup_daily_budget]].[^5] Results also swing at first. TikTok says they start to settle after about 25 results or 7 days,[^6] so a product that sells twice a week gives it little to learn from.
- **You cannot produce video.** Image carousels exist,[^7] but video is what the app is for.
- **Your legal team rules out sending visitor data to TikTok.** [Consent controls](doc:tiktok-ads/setup/consent) and server-side sending let you choose what is shared. Neither removes TikTok as a recipient.

## Budgets

Budgets are daily or lifetime, set on the campaign or the ad group. You can change the amount after launch, but not the type.[^5]

## Ownership in the US

Since January 2026 a joint venture, of which ByteDance holds 19.9%, has looked after US user data, the recommendation algorithm and content moderation. Advertising stayed with TikTok's global business.[^8] See the [timeline](doc:tiktok-ads/history/timeline).

Start with [how accounts are structured](doc:tiktok-ads/admin/account-structure), then [install the pixel](doc:tiktok-ads/setup/install).

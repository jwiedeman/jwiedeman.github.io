---
title: Meta Ads
summary: Meta Ads documentation in plain words. How ads on Facebook, Instagram, Messenger and Threads work, how the Meta Pixel and Conversions API measure them, and where Meta's own docs are.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/reference/placement-targeting
    quotes:
      - "`publisher_platforms`: `facebook`, `instagram`, `threads`, `messenger`, `audience_network`"
  - url: https://developers.facebook.com/docs/marketing-api/bidding/overview
    quotes:
      - "so that you only win auctions and have your ads delivered when you are likely to reach your `optimization_goal`"
      - "to decide which people get your ad"
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/
    quotes:
      - "It also automatically tracks a single `PageView` conversion"
      - "By default, the Pixel will track URLs visited, domains visited, and the devices your visitors use."
      - "which enable us to match your website visitors to their respective Facebook User accounts"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/
    quotes:
      - "the Pixel automatically saves a unique identifier to an `_fbp` cookie for the website domain"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/end-to-end-implementation
    quotes:
      - "you can share data directly from your server, rather than through a browser"
      - "The API is designed to be less susceptible to issues like a browser crash or connectivity problems."
      - "Send events from the browser and your server to the same Meta Pixel ID."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - "We determine if events are identical based on their **ID** and **name**."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "You cannot use unmatched events for attribution or ad delivery optimization, but you can still use them for basic measurement."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/offline-events
    quotes:
      - "Datasets allow advertisers to connect and manage event data from web, app, store and business messaging event sources"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolios
    quotes:
      - "A business portfolio allows organizations to bring their Facebook Pages, Instagram accounts, Threads accounts, ad accounts, catalogs and other business assets together"
  - url: https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/ad-accounts/
    quotes:
      - "Once claimed, you can only manage the ad accounts in that Business Manager."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "You can do this beyond the 17 standard events."
      - "You can use these recorded URLs in the Events Manager to define visitor actions that should be tracked."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "Event Match Quality is scored from 1 to 10."
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights
    quotes:
      - "Each ad set has its own attribution setting value."
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "Required for Advantage+ catalog ads"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "Includes any buttons clicked by site visitors, the labels of those buttons"
      - "This information may  include data like IP addresses, information about the web browser, page location"
  - url: https://marketingbrew.com/stories/2024/12/09/meta-plans-crackdown-on-health-related-user-data
    quotes:
      - "may restrict the sharing of specific mid- and lower-funnel events"
      - "categories like health and wellness, financial services, and politics"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "Statistical modeling may be used and is designed to provide a more complete view of results when data is missing or partial."
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/audience-network
    quotes:
      - "iOS and Android apps and mobile websites"
---

Meta Ads is the system for buying ads on Facebook, Instagram, Messenger, Threads and the Audience Network[^1] of other publishers' apps and mobile sites.[^18] Ads compete in an auction.[^2] Ads Manager is where campaigns are built; Events Manager is where the data from your website arrives.

For a website, the work is measurement. Meta uses the goal you optimize for to decide who sees an ad,[^2] so a purchase it never hears about is a purchase it cannot find more of.

## How measurement works

1. Your business portfolio owns an ad account and a **dataset** (the asset older screens call a pixel). The dataset has a numeric ID.
2. The **Meta Pixel**, a JavaScript snippet, goes on every page. It sends a `PageView`,[^3] plus any events you add, such as `Purchase`. With first-party cookies on, it also sets a cookie on your domain, `_fbp`.[^4]
3. The **Conversions API** sends events from your server instead of the browser,[^5] so what stops a browser script does not stop it. Both use the same ID.[^5]
4. When both send the same order, a shared **event ID** and event name let Meta see that it is one order.[^6]
5. Meta matches each event to a person's account. Unmatched events can still be counted, but not attributed to an ad or used for optimization.[^7]

## Words you will meet

| Word | Meaning |
|---|---|
| Business portfolio | The container for ad accounts, Pages, datasets and other assets.[^9] Much developer documentation still says Business Manager[^10] |
| Dataset | Receives events from web, app, stores and messaging.[^8] The pixel sends to it |
| Standard event | One of Meta's 17 predefined events,[^11] such as `Lead` or `Purchase` |
| Custom conversion | A rule in Events Manager that turns page addresses or events into a conversion[^11] |
| Event Match Quality | A score from 1 to 10 for how well server events can be matched to people[^12] |
| Attribution setting | The click, engagement and view windows a conversion must fall into to be credited. Each ad set has its own[^13] |

## Who it suits

- Consumer businesses whose customers use Facebook or Instagram.
- Online shops with a product catalog, which can run catalog ads from the same events.[^14]
- Teams that can add a server integration, or whose platform has one built in.

## When to use something else

- **You cannot share visitor data with Meta.** The pixel sends page addresses, IP addresses, button clicks and cookies.[^15] If policy or law rules that out, you can still advertise, but without website conversions to optimize for.
- **You are in health, finance or another sensitive category.** Meta's policy lets it restrict the mid- and lower-funnel events such advertisers share, according to Marketing Brew.[^16] See [consent and restricted data](doc:meta-ads/setup/consent).
- **You need numbers that match your books.** Meta counts within its own [attribution windows](doc:meta-ads/use/attribution) and may fill gaps with statistical modeling.[^17] It will not match your shop or your analytics tool.

## Meta's own documentation

| You want | Go to |
|---|---|
| Pixel code, events and parameters | [Meta Pixel for developers](https://developers.facebook.com/docs/meta-pixel/) |
| Server events | [Conversions API](https://developers.facebook.com/docs/marketing-api/conversions-api/) |
| Create and report on ads by API | [Marketing API](https://developers.facebook.com/docs/marketing-api/) |
| What changed in each API version, and when old ones stop | [Changelog](https://developers.facebook.com/docs/graph-api/changelog/) |
| Ads Manager screens, billing and policies | [Meta Business Help Center](https://www.facebook.com/business/help) |

The help center needs JavaScript, so many AI tools and scripts cannot read it. The developer pages are readable as plain text.

Start with [a plan](doc:meta-ads/setup/plan), then [install the pixel](doc:meta-ads/setup/install).

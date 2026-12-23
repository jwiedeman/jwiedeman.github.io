---
title: AdRoll
summary: AdRoll buys display, native, video, connected TV and social ads for you, mostly to show your products again to people who already visited your site.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://www.adroll.com/pricing
    quotes:
      - "Remarket to people who have previously interacted with your brand, product or service."
      - "Generate awareness and grow quality traffic to your site, app or store."
      - "full-screen, non-skippable TV ads"
      - "Facebook, Instagram, TikTok and/or Pinterest"
      - "AdRoll does not have a minimum spend amount."
      - "AdRoll offers dynamic pricing based on CPM (cost per thousand impressions)"
      - "Social Ads is a self-service only feature."
  - url: https://www.adroll.com/about/news/adroll-unifies-under-one-brand-empowering-marketers-with-an-ai-powered-connected-advertising-platform
    quotes:
      - "RollWorks, previously a NextRoll business unit focused on account-based marketing, will officially become the company's AdRoll ABM product"
      - "Aug. 27, 2025"
  - url: https://apidocs.nextroll.com/guides/object-structure.html
    quotes:
      - "Each Organization contains one or more Advertisables."
      - "Audiences (aka Segments) represent sets of people who will be targeted or excluded from Campaigns."
      - "AdGroups join together Audiences and Ads."
      - "Each object is referred to by an EID (External ID)"
  - url: https://web.archive.org/web/20260830020103/https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
    quotes:
      - "The Pixel cannot directly track native mobile traffic or events, however you can use our AppsFlyer Integration to track this activity."
      - "Activate the Pixel automatically through one of our supported Ecommerce Integrations"
  - url: https://web.archive.org/web/20250910112744/https://help.adroll.com/hc/en-us/articles/212628728-Conversions-Audiences
    quotes:
      - "check the box that reads This is a conversion audience"
  - url: https://web.archive.org/web/20251114021304/https://help.adroll.com/hc/en-us/articles/360007485291-Choose-how-you-gather-Visitor-Consent
    quotes:
      - "Any visitors that are presented with the banner but that do not grant consent will not be tracked by the pixel"
  - url: https://web.archive.org/web/20251006145114/https://help.adroll.com/hc/en-us/articles/360016661011-Discrepancies-in-Traffic-and-Conversion-Tracking
    quotes:
      - "By default, AdRoll only reports on conversions we can track that happened on your own website."
      - "Safari has Intelligent Tracking Prevention technology"
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/template.tpl
    quotes:
      - "setInWindow('adroll_adv_id', data.advertisableEid, true);"
---

AdRoll is an advertising platform owned by NextRoll, Inc. Its main job is retargeting: showing ads to people who have already dealt with you. It also runs brand awareness campaigns to new people. Ads run as display, native, video and connected TV, and on Facebook, Instagram, TikTok and Pinterest.[^1] The B2B product once called RollWorks has been sold as AdRoll ABM since August 2025.[^2]

## How it works

1. Your account is an **organization** that holds one or more **advertiser profiles**, which the API and the pixel code call *advertisables*.[^3] Use one per website.
2. The [pixel](doc:adroll/setup/install) goes on every page of the site and reports visits.
3. **Audiences**, also called segments, are sets of people that a campaign targets or excludes.[^3] A conversion is only an audience with a [box ticked](doc:adroll/setup/track-events).[^5]
4. An **ad group** joins audiences to ads, and a campaign holds one or more ad groups.[^3]
5. Conversions are credited to earlier clicks and views within the [attribution windows](doc:adroll/use/attribution).

Every one of these objects has an ID called an EID.[^3] When a tag or an API asks for the "Advertisable EID", it means the `adroll_adv_id` value in your pixel code.[^8]

## Who it suits

- Online shops on Shopify, WooCommerce, Squarespace, Wix, PrestaShop or BigCommerce, where an integration places the pixel.[^4]
- Small teams that want open-web and social retargeting from one screen. There is no minimum spend.[^1]
- B2B teams that target named companies, through AdRoll ABM.

## When to use something else

- **Much of your audience is in Europe, Brazil or Quebec.** Visitors who are asked for consent and do not give it are not tracked at all,[^6] so audiences there stay small. See [consent](doc:adroll/setup/consent).
- **You need ad reports to match revenue.** AdRoll counts only the conversions it can track on your own website, and it names Safari's tracking prevention as a cause of gaps.[^7]
- **Your product is mainly a native app.** The pixel cannot track apps. That needs the AppsFlyer integration.[^4]
- **You want to pay per click or per sale.** Pricing is per thousand impressions.[^1] See [plans and billing](doc:adroll/admin/plans).

## Where to start

Choose a [consent option](doc:adroll/setup/consent), [install the pixel](doc:adroll/setup/install), then [track conversions](doc:adroll/setup/track-events).

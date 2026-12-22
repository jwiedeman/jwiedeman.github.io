---
title: Taboola
summary: Taboola sells ad space on news and portal sites; advertisers buy it through the Realize platform, per click or per thousand impressions, and measure it with the Taboola Pixel.
status: proven
checked: 2026-12-22
sources:
  - url: https://realize.com/help/en/articles/3878001-how-realize-works
    quotes:
      - "Your content and ads recommended on thousands of top web sites"
      - "natively integrated into sites like Yahoo"
      - "The higher the CTR, the more your campaign items will be recommended to users"
      - "The higher the CPC, the more competitive your campaign items will be across the network"
  - url: https://realize.com/help/en/articles/10740703-taboola-ads-to-realize-what-s-new
    quotes:
      - "Welcome to Realize, Taboola’s new ad platform"
      - "migration from ads.taboola.com to ads.realizeperformance.com"
      - "Alongside standard native ad formats (including Carousel), you can now also leverage Display and Vertical ads"
  - url: https://realize.com/help/en/articles/3878008-realize-account-organization
    quotes:
      - "Your account consists of one or more campaigns"
      - "Your campaigns contain one or more ads"
  - url: https://realize.com/help/en/articles/3878003-pricing-model-and-billing-basics
    quotes:
      - "you will pay for your campaigns on a CPC (cost-per-click) or CPM (cost-per-mille, a.k.a. cost-per-thousand) basis"
  - url: https://developers.taboola.com/content.json#pixel/docs/s2s-manual-integration
    quotes:
      - "appends the following to <em>all</em> ad URLs"
      - "tblci={click_id}"
  - url: https://developers.taboola.com/content.json#pixel/docs/attribution-models
    quotes:
      - "Because Realize reports all conversions within the attribution window, you may see higher conversion counts compared to platforms that use last-click attribution"
      - "Conversions are reported based on the click date, not the conversion date"
  - url: https://realize.com/help/en/articles/10441269-brand-safety-at-taboola
    quotes:
      - "you can select your preferred partner DoubleVerify or IAS"
      - "You may only select one brand safety partner per campaign"
  - url: https://realize.com/help/en/articles/3878114-optimizing-by-traffic-source
    quotes:
      - "you also have the option to completely block a traffic source"
  - url: https://realize.com/help/en/articles/3878009-account-administration
    quotes:
      - "Adding, editing or deleting users in your account"
  - url: https://realize.com/help/en/articles/10441744-setting-your-bid-strategy
    quotes:
      - "are not going to track conversions"
      - "Fixed Bid provides full manual control over the cost-per-click"
  - url: https://www.exchangewire.com/blog/2025/02/26/taboola-expands-beyond-native-ads-with-realize/
    quotes:
      - "primarily in bottom of article placements"
---

Taboola places ads among and around the articles on thousands of websites, Yahoo among them.[^1] For most of its history that has mainly meant the space below an article.[^11] Advertisers buy that space in **Realize**, the platform that replaced Taboola Ads, at [[fact:taboola#platform_url]]. Realize sells display and vertical ads as well as native ones.[^2]

This book covers the advertiser side: buying campaigns and measuring them.

## How it works

1. A Realize account holds campaigns, and campaigns hold ads.[^3] Groups of accounts can sit under a [network](doc:taboola/admin/roles).
2. You put the [Taboola Pixel](doc:taboola/setup/install) on your site and define [conversions](doc:taboola/setup/track-events).
3. You pay per click or per thousand impressions.[^4] Ads with a higher click-through rate and a higher bid are shown more.[^1]
4. Taboola adds a click ID, `tblci`, to the landing URL of every ad.[^5] The pixel or [your server](doc:taboola/setup/server-side) reports conversions, and Realize credits them to the ad within [the attribution window](doc:taboola/use/attribution).

## When it is a poor fit

- **You cannot track conversions.** Taboola points such advertisers to Fixed Bid, where you set the price per click by hand,[^10] and you will not know which sites sent buyers.
- **You need tight control over surroundings.** You can block single sites,[^8] and filter pages before bidding through DoubleVerify or IAS, one of the two per campaign.[^7]
- **You expect its numbers to match your analytics.** Realize reports every conversion in its window, whatever else the buyer clicked, and dates it to the click, not the sale.[^6]
- **You want to manage users yourself.** Taboola's staff [add and remove them](doc:taboola/admin/add-users).[^9]

## About the sources

Taboola's developer site builds its pages in the browser from one data file, `content.json`. Where this book cites that file, the part of the address after `#` is the page: `#pixel/docs/attribution-models` is `developers.taboola.com/pixel/docs/attribution-models`.

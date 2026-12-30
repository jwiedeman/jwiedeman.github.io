---
title: Amazon Ads
summary: Amazon's ad business, which sells ads on Amazon and across the web from one console and measures sales on Amazon automatically but needs a tag or an API to measure anything on your own site.
status: proven
checked: 2026-12-30
sources:
  - url: https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
    quotes:
      - "Amazon Ads Agent is the unified buying experience that brings together what was formerly the DSP and Ads Console"
      - "September 30, 2026 | Matt Miller"
  - url: https://advertising.amazon.com/adtech-solutions/amazon-ads-agent
    quotes:
      - "Sponsored ads use cost-per-click (CPC) pricing with no minimum spend and budgets you control."
      - "through managed service which typically requires a minimum spend that varies by country"
      - "Sellers enrolled in Amazon Brand Registry, book vendors, vendors, and agencies with clients can access the full range of campaign types."
      - "Advertisers who do not sell in the Amazon store can run Display, Video, and Audio campaigns"
      - "DVA+ lets you reach audiences across streaming TV, online video, display, and audio on Amazon properties and the open internet."
      - "One campaign coordinates across search, streaming, video, and display"
  - url: https://www.adexchanger.com/platforms/amazon-ads-and-the-amazon-dsp-get-an-agentic-rebrand/
    quotes:
      - "the de facto campaign setup (unless one toggles out of it), is called DVA+"
      - "has been replaced by a new product dubbed DVA (for display, video and audio)"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "These conversions, such as product purchases or add-to-cart actions, are automatically tracked"
      - "off-Amazon conversions, addresses the need to track customer actions that take place outside of Amazon"
      - "The AMC Advertiser data upload (ADU) API allows you to upload customizable datasets including conversions data to an AMC instance."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "is what makes an event usable for campaign measurement"
      - "Today you can create only one ad tag per account. To track different actions, change the event name you pass to trackEvent rather than creating another tag."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/reporting/ads-v1/metrics/amazon-retail-conversions/purchases-new-to-brand.md
    quotes:
      - "The number of purchases by shoppers who had not purchased a product from the brand in the last 12 months."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/privacy-and-security.md
    quotes:
      - "Events without consent signals from UK/EEA users are rejected."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "A tag created in a stand-alone advertiser account produces data usable only within that account."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/troubleshoot.md
    quotes:
      - "Without an identifier that resolves to an Amazon user, raw counts record but attribution cannot happen"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/overview.md
    quotes:
      - "enables advertisers to understand the impact of their non-Amazon marketing strategies on driving Amazon shopping activity"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/events-api.md
    quotes:
      - "It can be used to send data directly from the server, backend systems, or CRM of an advertiser to Amazon Ads"
---

Amazon Ads sells ad space in Amazon's store, on other Amazon properties and on outside sites and apps. Since the unBoxed conference in September 2026 it is all bought in one console, [[fact:amazon-ads#console_name]], which joined the old advertising console and Amazon DSP.[^1]

## What you can buy

| Product | What it is | Price model |
|---|---|---|
| Sponsored ads | Ads in Amazon's shopping results and on its pages | Cost per click, no minimum spend[^2] |
| DVA and DVA+ | Display, streaming TV, online video and audio, on Amazon and the open internet.[^2] DVA is the new name for Amazon DSP,[^3] and DVA+ is its default campaign setup[^3] | Self-service with your own budget. Managed service usually has a minimum spend that varies by country[^2] |
| Full-Funnel Campaigns | One campaign that spreads a budget across search, streaming, video and display[^2] | Not stated on Amazon's overview page |

Sellers in Brand Registry, vendors, book vendors and agencies can use every campaign type. Advertisers who do not sell on Amazon can run display, video and audio only.[^2]

## How measurement works

Purchases and add-to-carts on Amazon are tracked for you, with no tag.[^4] Everything that happens on your own site or app needs one of these:

| Method | Runs | Use it for |
|---|---|---|
| [Amazon Ad Tag](doc:amazon-ads/setup/install) | In the browser | Page views, sign-ups and orders on your site after an Amazon ad |
| [Events API](doc:amazon-ads/setup/server-side) | On your server | The same conversions sent from your server or CRM, including offline sales[^11] |
| [Amazon Attribution](doc:amazon-ads/setup/attribution-tags) | In tagged links | The reverse case: search, social or email that sends people to your Amazon listing[^10] |
| Amazon Marketing Cloud | In a clean room | Uploading your own data and querying it beside Amazon's[^4] |

An event from your site counts toward campaigns only after it has a [conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions).[^5]

## Who it suits

Brands that sell on Amazon get the most from it. The ad and the sale happen in the same place, and reports separate new-to-brand purchases, meaning buyers who had not bought from the brand in the last 12 months.[^6] Advertisers who sell elsewhere can still use it to reach people through streaming TV, video and audio, but they have to build the measurement themselves.

## When to use something else

- **You sell only on your own site and spend little.** Sponsored ads are closed to you, and proving that display or TV worked takes a tag, consent signals and enough volume to read.
- **You cannot send a consent signal for UK and EEA visitors.** Amazon rejects their events without one.[^7] See [consent](doc:amazon-ads/setup/consent).
- **You need to compare channels on equal terms.** Amazon uses its own windows, and some campaign types count sales after an ad was only seen. See [attribution windows](doc:amazon-ads/use/attribution).

## What surprises people

- There is one Ad Tag per account. Actions are told apart by event name, not by separate tags.[^5]
- A tag made in a standalone advertiser account can never feed another account.[^8] Read [account structure](doc:amazon-ads/admin/account-structure) before you create it.
- An event that carries nothing Amazon can match to a person appears in the raw counts and never in attributed conversions.[^9]

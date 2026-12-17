---
title: Amazon Ads
summary: Amazon's ad business, which sells ads on Amazon and across the web from one console and measures sales on Amazon automatically but needs a tag or an API to measure anything on your own site.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
  - https://advertising.amazon.com/adtech-solutions/amazon-ads-agent
  - https://www.adexchanger.com/platforms/amazon-ads-and-the-amazon-dsp-get-an-agentic-rebrand/
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/01-overview
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/how-amazon-ad-tag-works
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/overview
  - https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/metrics/amazon-retail-conversions/purchases-new-to-brand
  - https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
---

Amazon Ads sells ad space in Amazon's store and other Amazon properties, and on outside sites and apps through programmatic buying. Since unBoxed in September 2026 everything is bought in one console, [[fact:amazon-ads#console_name]], which replaced both the old advertising console and the separate Amazon DSP interface.

## What you can buy

| Product | What it is | Price model |
|---|---|---|
| Sponsored Products, Sponsored Brands | Search and product-page ads for items sold on Amazon | Cost per click, no minimum |
| Sponsored Display, Sponsored TV | Display and streaming TV ads, self-service | Set by you |
| DVA and DVA+ | Display, video and audio on and off Amazon. This is what Amazon DSP became | Self-service with your own budget; managed service usually has a minimum spend that varies by country |

Sellers enrolled in Brand Registry, vendors, book vendors and agencies can buy every type. Advertisers who do not sell on Amazon can still run display, video and audio.

## How measurement works

Purchases on Amazon are measured for you. If someone clicks a Sponsored Products ad and buys on Amazon, the sale appears in reports with no tag.

Everything that happens on your own site or app needs one of these:

| Method | Runs | Use it for |
|---|---|---|
| [Amazon Ad Tag](doc:amazon-ads/setup/install) | In the browser | Page views, sign-ups and orders on your site after an Amazon ad |
| [Events API](doc:amazon-ads/setup/server-side) | On your server | The same conversions, sent from your server or CRM, including offline sales |
| [Amazon Attribution](doc:amazon-ads/setup/attribution-tags) | Tagged links | The reverse case: Google, Meta or email ads that send people to your Amazon listing |
| Amazon Marketing Cloud | Clean room | Uploading your own data and querying it against Amazon's ad events |

Tag and API events land in Ads data manager as datasets. An event only counts toward campaigns once it has a [conversion definition](doc:amazon-ads/setup/track-events#turn-events-into-conversions).

## Who it suits

- Brands that sell on Amazon. Sales are measured end to end and new-to-brand customers are visible, which no outside ad platform can show.
- Advertisers who want to reach Amazon shoppers with video and audio off the store.
- Retail brands with their own shop who can feed back server-side conversions and loyalty IDs.

## When to use something else

- **You only sell on your own site and spend little.** Amazon's off-Amazon reach is bought programmatically; small direct-to-consumer budgets are usually easier to run on search and social platforms.
- **You cannot send personal data from the EEA or UK with a consent signal.** Since 30 June 2026 Amazon rejects tag and API data from those users without one. See [consent](doc:amazon-ads/setup/consent).
- **You need to compare channels on equal terms.** Amazon reports on its own windows and counts view-through conversions. Expect higher numbers than in your analytics tool.

## What surprises people

- One Amazon Ad Tag per account. Different actions are told apart by event name, not by separate tags.
- A tag created in a standalone advertiser account cannot be shared. Create it in a manager account if several advertiser accounts need the data.
- An event that fires correctly but carries no identifier Amazon can match still shows up in counts and never in attributed conversions.

Start with [account structure](doc:amazon-ads/admin/account-structure), then [install the tag](doc:amazon-ads/setup/install).

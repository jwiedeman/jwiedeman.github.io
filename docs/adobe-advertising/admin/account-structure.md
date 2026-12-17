---
title: Account structure
summary: How DSP advertisers, campaigns, packages, placements and ads nest, how Search, Social, & Commerce groups campaigns into portfolios, and where ads.txt filtering is set.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/campaign-management/campaign-management-overview.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-create.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-settings.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/introduction/about.md
order: 1
---

## Advertising DSP

| Level | Holds |
|---|---|
| **Account** | Your organization's DSP account. Users belong here and see all its advertisers |
| **Advertiser** | Default targeting, integrations with other Adobe products, report suites, ads.txt and brand safety defaults |
| **Campaign** | Flight dates, total budget, cross-device option, default frequency cap, verification reporting |
| **Package** | Optional group of placements with a shared budget, goal and pacing; DSP moves budget to the best placements in it |
| **Placement** | Targeting for one ad type |
| **Ad** | Creative and tracking URLs, uploaded or from third-party ad tags. One ad can sit in several placements |

An ad runs only when the ad, its placement and its campaign are all active and approved.

Create an advertiser under **Settings → Advertisers → Create**. To connect it to Analytics, Audience Manager or Experience Platform, enter your organization ID under **Adobe IMS IDs** and configure the **Integrations** section; that is also where you choose report suites to receive DSP data and the Search, Social, & Commerce account (shown as Adobe Media Optimizer) to share attribution with.

## Ads.txt filtering

Ads.txt is the file publishers host to list who may sell their inventory. As a buyer, you choose per advertiser how DSP uses it before bidding:

| Setting | Buys from |
|---|---|
| Opt out of ads.txt (default) | All sellers |
| Ads.txt sellers + sites without ads.txt | Authorized direct sellers and resellers, plus sites with no ads.txt |
| Ads.txt sellers only (direct and resellers) | Only sellers the publisher authorizes |
| Ads.txt sellers only (direct) | Only the publisher's direct sellers |

The stricter settings reduce spoofed inventory and also reduce reach. There is nothing for you to host: ads.txt is a seller-side file.

## Search, Social, & Commerce

Each **client instance** (what the legacy interface calls an advertiser account) syncs one or more ad network accounts, such as Google Ads and Microsoft Advertising, and keeps their campaign structure. You group campaigns into **portfolios**, each with an objective and budget, and Adobe bids across the portfolio. Campaigns on networks it does not sync can still be tracked by sending cost, click and impression feeds.

Large organizations can have several client instances, for example one per country, under one Adobe organization ID. Users and permissions for the new interface live in Adobe Admin Console; see [roles](doc:adobe-advertising/admin/roles).

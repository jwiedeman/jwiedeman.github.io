---
title: Account structure
summary: "How DSP advertisers, campaigns, packages, placements and ads nest, how Search, Social, & Commerce groups campaigns into portfolios, and where ads.txt filtering is set."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/user-invite.md
    quotes:
      - "Once the user accepts the invitation, they have access to all advertisers for the account."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/campaign-management/campaign-management-overview.md
    quotes:
      - "Each campaign is configured with an advertiser, start and end dates, an overall budget, a cross-device targeting option and default frequency cap"
      - "DSP optimizes packages by shifting budgets to the best-performing placements in the package."
      - "Packages are optional but recommended."
      - "stores targeting parameters for one or more ads of the same ad type"
      - "You can attach a single ad to one or more placements."
      - "All active, approved ads in an active placement in an active campaign are eligible to run"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-create.md
    quotes:
      - "[!UICONTROL Settings]** > **[!UICONTROL Advertisers]"
      - "You can override the default targets for any placement you create."
      - "enter the advertiser's CX Enterprise organization ID in the [!UICONTROL Adobe IMS IDs] section"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/dsp/admin/advertiser-settings.md
    quotes:
      - "A [!DNL Search, Social, & Commerce] account with which DSP exchanges attribution data."
      - "If you remove a previously linked report suite, DSP no longer exchanges data with that suite."
      - "then the advertiser can't access DSP [!DNL On Demand Inventory]"
      - "[!UICONTROL Opt out of ads.txt (default)]*: To buy inventory from all sellers."
      - "To prioritize buying inventory from a domain's authorized direct sellers and resellers."
      - "To buy inventory only from a domain's authorized direct sellers and resellers."
      - "To buy inventory only from a domain's authorized direct sellers."
      - "You can override the advertiser-level setting at the [placement level]"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/user-administration.md
    quotes:
      - "Client instances are the same as legacy advertiser accounts, with one or more instances per organization ID"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/accounts/ad-network-account-about.md
    quotes:
      - "It doesn't include click data, nor bids and bid modifiers entered outside Search, Social, & Commerce, which are gathered separately."
      - "automatically synchronizes with your ad network accounts once a day"
      - "and also whenever it detects a new campaign on one of your ad networks"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/manage/portfolios/portfolio-about.md
    quotes:
      - "A portfolio is a set of ad campaigns or ad sets, including their associated keywords and ads"
      - "All campaigns in a portfolio use the same currency."
order: 1
---

## Advertising DSP

An account contains advertisers, and every user in the account can reach all of them.[^1] So an agency cannot use advertisers to keep clients' staff apart. Under each advertiser:[^2]

| Level | Holds |
|---|---|
| **Campaign** | Start and end dates, total budget, cross-device option, default frequency cap |
| **Package** (optional) | Placements that share a budget and goal. DSP moves money to the best performers |
| **Placement** | Targeting for ads of one type |
| **Ad** | Creative and tracking URLs. One ad can sit in several placements |

An ad runs only if the ad, its placement and its campaign are all active, and the ad is approved.[^2]

Create an advertiser under **Settings → Advertisers → Create**. To connect it to other Adobe products, enter the organization ID under **Adobe IMS IDs**, then fill in **Integrations**. Targeting set here is only a default for new placements.[^3]

Three advertiser settings matter later:[^4]

- **Category:** choosing *Other* locks the advertiser out of On Demand inventory.
- **Report suites:** unlinking one stops its data exchange with DSP.
- **Adobe Media Optimizer**, under **Attribution services**, is the Search, Social, & Commerce account that shares attribution data with DSP. The label is the product's old name.

## Ads.txt filtering

[Ads.txt](https://iabtechlab.com/ads-txt-about/) is a file that publishers host to list who may sell their space. As a buyer you host nothing. You choose, per advertiser, how DSP uses the file:[^4]

| Setting | Buys from |
|---|---|
| Opt out of ads.txt (default) | All sellers |
| Ads.txt sellers + sites without ads.txt | Authorized sellers and resellers first |
| Ads.txt sellers only | Only authorized direct sellers and resellers |
| Ads.txt sellers only (the second option of that name) | Only authorized direct sellers |

Adobe's help gives the last two the same name, so check which one you have picked. The default does no filtering at all, so change it if spoofed sites worry you. Stricter settings shrink the inventory you can reach. A placement can override the advertiser's choice.[^4]

## Search, Social, & Commerce

Each **client instance** is what the older interface called an advertiser account. One organization can have several.[^5] An instance syncs with its ad network accounts once a day, and whenever it finds a new campaign, and copies their campaign structure. Bids changed directly in the ad network are not part of that sync and are collected separately.[^6]

You group campaigns into **portfolios**, which Adobe manages toward one business goal. All campaigns in a portfolio must use the same currency, so accounts in different currencies need separate portfolios.[^7]

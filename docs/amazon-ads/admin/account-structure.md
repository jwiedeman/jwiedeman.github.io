---
title: Account structure
summary: Advertiser accounts hold campaigns, manager accounts sit above them for agencies and multi-brand companies, and only a manager account can share Ad Tag or Events API data with more than one advertiser.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/library/guides/advertiser-account
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/manager-accounts
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/permissions
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/how-amazon-ad-tag-works
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://advertising.amazon.com/adtech-solutions/amazon-ads-agent
order: 1
---

| Level | What it is | Holds |
|---|---|---|
| **Manager account** | A container above advertiser accounts, for agencies and companies with several brands | Linked advertiser accounts, shared users, billing, shared datasets |
| **Advertiser account** | One advertiser in one region. Old DSP advertiser IDs became advertiser account IDs | Campaigns of every type, its own Ad Tag, its own users |
| **Campaign** | A buy of one ad type | Ad groups or line items, budgets, attached conversion definitions |

Region is set on the advertiser account (NA, EU or FE) and country on each campaign. Since the console merger, one advertiser account runs both sponsored ads and display, video and audio; there is no separate DSP account to switch to.

## Manager accounts

Anyone can create one and link advertiser accounts to it, in any marketplace. The owner of each linked account chooses whether the manager account gets **Editor** or **Viewer** access. Billing can go to the manager account or stay with each advertiser.

Create a manager account before you create the Ad Tag if more than one advertiser account will use the data. Datasets can be shared only from a manager account. Data from a tag made in a standalone advertiser account can be used only in that account, and you get only [[fact:amazon-ads#tags_per_account]] tag per account.

Agencies should link the client's own advertiser account rather than run the client inside the agency's account. That way the client keeps the account, its history and its tag if the agency leaves.

## Sellers, vendors and others

- **Sellers** manage some user permissions in Seller Central, not in Amazon Ads.
- **Vendors** and agencies manage users in the Amazon Ads console.
- **Advertisers who do not sell on Amazon** can open an account for display, video and audio only.

## In the API

API calls name the account with a profile ID (sponsored ads) or an advertiser account ID (Events API and newer endpoints). A manager account can see up to 50 linked accounts per call; create more manager accounts if you need more.

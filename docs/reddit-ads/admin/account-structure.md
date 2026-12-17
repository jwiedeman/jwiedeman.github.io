---
title: Account structure
summary: A Reddit business holds members, ad accounts, pixels, profiles and catalogs; each ad account holds campaigns, ad groups and ads, and pixels are shared to ad accounts by a business admin.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/business-manager
  - https://business.reddithelp.com/articles/Knowledge/Add-users-to-a-Reddit-Ads-account
  - https://business.reddithelp.com/articles/Knowledge/pixel-sharing
  - https://business.reddithelp.com/articles/Knowledge/Create-and-manage-your-Reddit-Ads-account
  - https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
  - https://ads-api.reddit.com/docs/blog/pixel-creation-changes
  - https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice
order: 1
---

| Level | Holds | Set here |
|---|---|---|
| **Business** (Business Manager) | Members, ad accounts, pixels, profiles, catalogs, partners | Who may use which asset |
| **Ad account** | Campaigns, billing | Country and currency, which cannot be changed later |
| **Campaign** | Ad groups | Objective, optional spend cap, budget if campaign budget optimization is on |
| **Ad group** | Ads | Targeting, bidding, budget, conversion pixel |
| **Ad** | Creative | Post, headline, destination URL |
| **Profile** | A Reddit username | The account ads are posted from |

## Accounts start from a Reddit username

Signing up for Reddit Ads needs an ordinary Reddit account. Its username appears on ads if you use it as the posting profile, and cannot be changed. Accounts marked Not Safe For Work cannot run ads. Create a dedicated brand account rather than using someone's personal one.

## Pixels are business assets

A pixel belongs to the business, not to one ad account. A business admin creates it under [[fact:reddit-ads#pixels_path]] and grants it to ad accounts, or to a partner business, whose own admin then assigns it to its ad accounts. One pixel can serve several ad accounts.

Two changes matter here:

- From **July 13, 2026**, every ad group, and every campaign using campaign budget optimization, must name a conversion pixel.
- From **February 8, 2027**, Reddit stops creating a pixel automatically for each new ad account. New accounts may have none, one or several, and pixel IDs may start with `t2_`, `a2_` or the new `p2_`. Do not assume the pixel ID equals the ad account ID.

## Agencies

Agencies work through a partnership between businesses. Partner roles cannot manage billing, create sales campaigns with a catalog, or assign business assets.

---
title: Account structure
summary: An Organization owns funding sources, ad accounts, pixels and catalogs; ad accounts hold campaigns, ad squads and ads; one Organization can grant another access to its ad accounts.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Ads-API/overview
  - https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
  - https://developers.snap.com/api/marketing-api/Ads-API/members
  - https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
order: 1
---

The **Organization** is the top level, tied to one brand, advertiser or partner. Snap's Ads Manager calls its settings area Business Manager or Business Details.

| Level | Holds |
|---|---|
| Organization | Members, funding sources, ad accounts, pixels, catalogs, Conversions API tokens |
| Funding source | The Organization's line of credit, or part of it |
| Ad account | Campaigns, media, creatives and audience segments. Uses one or more funding sources |
| Campaign | One objective |
| Ad squad | Targeting, budget, bid and placement for a group of ads |
| Ad | Links a creative to an ad squad |

## Pixels

A Snap Pixel belongs to the Organization and is linked to ad accounts. A Conversions API token works only for pixels in its own Organization, so the server integration and the pixel must live in the same Organization.

## Agencies

One Organization can grant another access to its ad accounts. The common case is a brand letting a marketing partner run ads on the brand's credit. Keep the ad accounts and pixel in the brand's Organization and grant access out, so they stay when the agency leaves.

## People

People join as **Members** after accepting an invitation, and need roles at both the Organization and the ad account level. See [roles](doc:snapchat-ads/admin/roles).

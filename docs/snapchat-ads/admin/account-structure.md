---
title: "Account structure"
summary: "An Organization owns funding sources, ad accounts, pixels and catalogs; ad accounts hold campaigns, ad squads and ads; one Organization can grant another access to its ad accounts."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Ads-API/overview
    quotes:
      - "Each Organization is tied to a specific Brand, Advertiser, or Partner."
      - "An Ad Account references one or more Funding Sources."
      - "The overarching container for your advertising efforts, defined by a specific objective."
      - "Sits within a Campaign and defines targeting, budget, bid, and placement for a group of ads."
      - "It links a Creative to an Ad Squad."
      - "An Audience Segment is a targetable list of user identifiers"
      - "can grant another Organization (Org B) permission to access one or more of their Ad Accounts"
      - "permission to advertise on their behalf using the Brand's line of credit"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/organizations
    quotes:
      - "The only way to set up an Organization is to sign up for a Business account with Snap Business Manager."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
    quotes:
      - "This endpoint retrieves all pixels associated with the specified Organization."
      - "This endpoint retrieves the pixel associated with the specified Ad Account."
      - "To track conversions, the pixel_id parameter must be set in the Ad Squad creation call."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "You can only send events for the pixel and app IDs that belong to the Org where the token has been generated."
  - url: https://developers.snap.com/api/marketing-api/Ads-API/members
    quotes:
      - "A Member represents a Snapchat account user who is a member of an Organization"
      - "a Member needs to be assigned a Role within both the Organization and individual Ad Accounts in order to access entities"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/roles
    quotes:
      - "already have a member role in the Organization under which the Catalog exists"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/ad-accounts
    quotes:
      - "AUD, DKK, CAD, EUR, GBP, NOK, SEK, USD"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/funding-sources
    quotes:
      - "LINE_OF_CREDIT, CREDIT_CARD, COUPON, PAYPAL"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/ad-squads
    quotes:
      - "is determined by the currency attribute which is set on the Ad Account entity"
      - "AED\nUAE Dirham"
      - "INR\nIndian Rupee"
order: 1
---

The **Organization** is the top level, tied to one brand, advertiser or partner.[^1] You create one by signing up in Snap Business Manager; the API cannot create it.[^2]

| Level | Holds |
|---|---|
| Organization | Members, funding sources, ad accounts, pixels, catalogs, Conversions API tokens |
| Funding source | A line of credit, credit card, PayPal account or coupon[^8] |
| Ad account | Campaigns, media, creatives and audience segments. Uses one or more funding sources |
| Campaign | One objective |
| Ad squad | Targeting, budget, bid and placement for a group of ads |
| Ad | Links a creative to an ad squad |

The hierarchy is Snap's own.[^1] Members,[^5] pixels,[^3] catalogs[^6] and Conversions API tokens[^4] also belong to an Organization.

Each ad account has one currency. Snap's API pages disagree on the choice: the ad account page lists only AUD, CAD, DKK, EUR, GBP, NOK, SEK and USD,[^7] while the bid limits for ad accounts cover others too, such as AED and INR.[^9]

## Pixels

A Snap Pixel can be looked up from its Organization or from an ad account that uses it. Conversions are tracked only for ad squads that have the pixel attached.[^3]

A Conversions API token works only for pixels and apps in the Organization that generated it.[^4] If the brand owns the pixel and the agency generates the token in its own Organization, every request fails.

## Agencies

One Organization can grant another access to its ad accounts. The common case is a brand letting a partner run ads on the brand's line of credit.[^1] Keep the ad accounts and pixel in the brand's Organization and grant access out, so they stay when the agency leaves.

## People

People join as **Members**, and need a role in the Organization and in each ad account they work on.[^5] See [roles](doc:snapchat-ads/admin/roles) for the exceptions.

---
title: Account structure
summary: An X ads account is separate from the X handles it promotes. It holds funding, campaigns, audiences and one pixel, and people reach it through their own handles.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
    quotes:
      - "Advertising accounts link directly to funding sources and leverage content from one or more X user accounts as ‘promotable users’."
      - "Each advertising account can grant permission to one or more X user accounts."
      - "Ads API developers should never request that our X advertisers share their login credentials."
      - "are X handles that can be promoted by a specific advertising account"
      - "identified in the API by account_id"
  - url: https://docs.x.com/x-ads-api/fundamentals/hierarchy-and-terminology
    quotes:
      - "Ad groups, known as line items on the Ads API, exist under campaigns and are used for targeting and bidding against a set of X users."
      - "Each campaign that the advertiser runs must be created under an existing funding instrument."
      - "Under each account, we store a number of entity types that can be reused across campaigns"
      - "Advertisers promote posts or media"
      - "These span from insertion orders that they’ve signed with X to a credit card that is attached to the account."
  - url: https://docs.x.com/x-ads-api/campaign-management
    quotes:
      - "Campaigns define the schedule and budget of an ad."
      - "The total_budget_amount_local_micro for a line item cannot exceed the total budget for its parent campaign."
      - "Line items with different objectives are not allowed under the same campaign."
      - "currently the primary account holder is the only fully-promotable user of that account"
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "The campaign objective for this line item."
      - "Required when the line item’s goal is set to WEBSITE_CONVERSIONS."
  - url: https://docs.tealium.com/server-side-connectors/x-conversions-connector/
    quotes:
      - "The Universal Website Tag (UWT) ID for an ad account."
  - url: https://docs.x.com/developer-terms/ads-api-agreement
    quotes:
      - "X may allow Company to “share” Custom Audiences created for Company amongst grouped X advertiser accounts"
order: 1
---

| Level | Holds |
|---|---|
| **Ads account** | Funding, users, pixel and events, audiences[^1] [^2] [^5] |
| **Campaign** | Funding source, budget and schedule[^2] [^3] |
| **Ad group** (`line_item` in the API) | Objective, bid, targeting, and optionally its own budget within the campaign's[^3] [^4] |
| **Ad** | A promoted post or other creative[^2] |

A campaign cannot exist without a funding source, which is a credit card or an insertion order signed with X.[^2] All ad groups in a campaign must share one objective,[^3] so a second objective means a second campaign.

## The ads account is not the handle

An ads account has its own ID. It promotes posts from one or more X handles, which X calls **promotable users**, and it grants access to people through their own handles.[^1] Nobody needs the brand's password, and X tells developers never to ask for it.[^1] See [roles](doc:x-ads/admin/roles).

One handle is special. X's documentation says the account's primary holder is currently the only handle whose followers you can target directly.[^3] Open the ads account from the brand's main handle, not from an employee's or an agency's.

## One pixel per ads account

The pixel ID belongs to the ads account.[^5] If two ads accounts advertise the same site, plan on a pixel from each, because we found no documented way to share one. X's API terms do say it may let grouped ads accounts share custom audiences.[^6]

An ad group that optimizes for website conversions must name one web event as its primary event.[^4] Create the [event](doc:x-ads/setup/track-events) before you build the campaign.

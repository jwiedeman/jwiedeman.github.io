---
title: Account structure
summary: The Trade Desk is organized as partner, advertiser, campaign and ad group; pixels, audiences and creatives belong to the advertiser, and accounts are opened through The Trade Desk's account managers.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/EntityRelationships
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/ApiPlatformGetStarted
  - https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
order: 1
---

| Level | What it is | Owns |
|---|---|---|
| **Partner** | The trading seat, usually an agency or a brand's in-house team | Advertisers |
| **Advertiser** | One brand | Campaigns, creatives, tracking tags and universal pixels, audiences, seeds, first-party data |
| **Campaign** | A budget and flight | Ad groups |
| **Ad group** | Targeting, bids, creatives assigned | — |
| **Merchant** | A retailer with a product catalog | Event trackers for item-level events |

Children inherit settings from their parent and can override them. Creatives belong to the advertiser and are assigned to any number of its ad groups.

In a brand-owned, agency-operated setup, the brand and the agency are separate organizations that share access, and the brand keeps ownership.

## Opening an account

There is no self-service sign-up. Accounts, API credentials and extras such as UID2 are set up through an account manager or technical account manager, usually with contracts to sign. API credentials do not give access to the platform interface.

The Trade Desk does not publish prices or minimum spends.

## APIs

The Platform API has REST and GraphQL endpoints and a sandbox for each. Reporting comes from the platform's report builder or the REDS log-level feeds. See [data retention](doc:the-trade-desk/admin/data-retention) for how long REDS rows are kept.

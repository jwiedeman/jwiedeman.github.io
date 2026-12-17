---
title: Account structure
summary: How partners, advertisers, campaigns, insertion orders and line items nest in DV360, which settings each level passes down, and the ad server choice that cannot be undone.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/display-video/api/guides/concepts/campaign-resources/resource-hierarchy
  - https://support.google.com/displayvideo/answer/7622449
  - https://support.google.com/displayvideo/answer/6002740
  - https://support.google.com/displayvideo/answer/14985229
order: 1
---

| Level | Holds | Passes down |
|---|---|---|
| **Partner** | Users, billing, fee rates, default targeting | Default targeting, copied into new items and editable there |
| **Advertiser** | Creatives, Floodlight, audiences, brand safety | Brand safety settings, enforced below |
| **Campaign** | Goal, planned budget and dates | Nothing enforced; a frame for tracking progress |
| **Insertion order** | Budget, pacing, flight dates | Defaults for line items |
| **Line item** | Bid strategy, targeting, creatives, Floodlight activities to count | — |

YouTube line items add **ad groups** below the line item. For them, bids and budgets are controlled at the line item, and brand safety inherited from the partner and advertiser cannot be removed.

Partners usually represent an agency or a large advertiser, with many advertisers under one partner. Fee rates are visible in the partner settings.

## Choose the ad server when you create an advertiser

This choice is permanent.

| Option | Use when | Floodlight |
|---|---|---|
| **Campaign Manager 360 and third-party ad servers** | The advertiser uses Campaign Manager 360 | Synced from Campaign Manager 360 and managed there. Creatives and audiences sync too |
| **Third-party ad servers only** | The advertiser does not use Campaign Manager 360 to serve ads or track conversions | Managed directly in DV360. Nothing syncs from Campaign Manager 360 |

Google warns that if you track clicks and impressions in Campaign Manager 360 but serve creatives from another ad server, you may see up to about 30% fewer conversions. If a business needs both setups, create two advertisers.

## Billing

Rates and payment terms come from your contract with Google and vary by country. **Billing profiles** decide where invoices go; one profile can cover several advertisers, and only Admin users can edit them. DV360 sends one invoice on the first day of each month for the month before. Invoices are paid by wire, check or bank transfer, not by card. Non-USD spend is converted at bid time and back again when recorded, without a conversion fee. See [roles](doc:display-video-360/admin/roles).

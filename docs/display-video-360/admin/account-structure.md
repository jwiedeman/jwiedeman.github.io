---
title: Account structure
summary: How partners, advertisers, campaigns, insertion orders and line items nest in DV360, which settings each level passes down, and the ad server choice that cannot be undone.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/display-video/api/guides/concepts/campaign-resources/resource-hierarchy
    quotes:
      - "They enforce further brand safety targeting and other settings on those advertisers"
      - "They enforce brand safety targeting and other general settings on ads served under them. They also own the creative objects"
      - "They don't enforce settings on their insertion orders. Their settings serve as a framing by which to measure the progress and success"
      - "They provide default values for absent line item settings"
      - "Line Items are resources that control which ads are served, when they are served, and to whom they are served"
      - "Ad groups are resources that group YouTube & Partners or Demand Gen ads under a line item"
  - url: https://support.google.com/displayvideo/answer/7622449
    quotes:
      - "partners represent agencies, trading desks, or large individual advertisers. Multiple Display & Video 360 advertisers generally exist underneath a single partner"
      - "These defaults are copied into new campaigns, insertion orders, and line items. They can be overwritten and do not apply to YouTube & partners and Demand Gen line items"
      - "The following properties are set at the partner level and inherited by all advertisers that belong to the same partner"
      - "Billing profiles"
      - "Display & Video 360 fees are calculated based on the type of inventory"
  - url: https://developers.google.com/display-video/api/deprecations
    quotes:
      - "On February 23, 2026, Display & Video 360 will sunset insertion order and campaign targeting"
      - "It is recommended that users assign targeting directly to line items upon line item creation"
  - url: https://support.google.com/displayvideo/answer/6002740
    quotes:
      - "Once an advertiser has been created, its ad server configuration can't be changed"
      - "The advertiser uses Campaign Manager 360 to serve creatives and track conversions, and also serves creatives hosted by a supported third-party ad server"
      - "Creatives, Floodlight activities, and audiences will sync automatically from Campaign Manager 360"
      - "Use \"Third-party ad servers only\" if your advertiser doesn't use Campaign Manager 360 for ad serving"
      - "tracks clicks and impressions on non-Google Marketing Platform-served ads using Campaign Manager 360"
      - "Creatives (including Display & Video 360-hosted creatives) and Floodlight activities can be managed directly in Display & Video 360"
      - "You can't sync creatives, Floodlight activities, or audiences from a Campaign Manager 360 account"
      - "You may notice a conversion discrepancy of up to ~30% fewer conversions if you use this configuration in a setup where you use Campaign Manager 360 to track clicks or impressions but serve your creatives from a non-Google Marketing Platform ad server"
      - "you can always create multiple advertisers"
      - "You can't link a Campaign Manager 360 advertiser that's a subaccount of another Campaign Manager 360 advertiser"
  - url: https://support.google.com/displayvideo/answer/14985229
    quotes:
      - "signs a contract with Google that determines your rates and payment terms"
      - "Payment terms vary by country"
      - "generates and sends an invoice on the first day of the month for the previous month's billable spending"
      - "You can also assign the same billing profile to multiple advertisers"
      - "You must have admin access to a Display & Video 360 partner to manage billing profiles"
      - "Payments can be made via wire transfer, check, or bank transfer. Invoices can't be paid by credit card"
      - "converts the advertiser's currency into USD at bid time"
      - "the price of the impression is immediately converted back into the advertiser's currency when the spend is recorded"
      - "Google doesn't charge any fee for currency conversion"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.campaigns
    quotes:
      - "Required. The goal of the campaign"
      - "Required. The planned spend and duration of the campaign"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.insertionOrders
    quotes:
      - "Required. The budget allocation settings of the insertion order"
      - "Required. The budget spending speed setting of the insertion order"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.lineItems
    quotes:
      - "Required. The bidding strategy of the line item"
      - "The IDs of the creatives associated with the line item"
      - "The conversion tracking setting of the line item"
      - "Required. The start and end time of the line item's flight"
order: 1
---

Partners usually stand for an agency, a trading desk or a large advertiser, with many advertisers under one partner.[^2]

| Level | Holds | Passes down[^1] |
|---|---|---|
| **Partner** | Billing profiles, fees, default targeting[^2] | Enforces brand safety and other settings on its advertisers |
| **Advertiser** | Creatives[^1] | Enforces brand safety and general settings on its ads |
| **Campaign** | Goal, planned spend and dates[^6] | Nothing. It is a frame for measuring progress |
| **Insertion order** | Budget and pacing[^7] | Defaults for settings a line item leaves empty |
| **Line item** | Bid strategy, budget, dates, creatives, Floodlight activities to count[^8] | — |

YouTube and Demand Gen line items have one more layer, **ad groups**, which hold the ads.[^1]

## Set targeting on the line item

Partner default targeting is copied into new items and can be changed there. It does not apply to YouTube & partners or Demand Gen line items.[^2] Google set February 23, 2026, as the end date for targeting on campaigns and insertion orders, and recommends setting it on each line item.[^3] Google's help page on partners still says the defaults are copied into campaigns and insertion orders.[^2] Check the line item itself.

## Choose the ad server when you create an advertiser

This choice is permanent.[^4]

| Option | Use when[^4] | Floodlight, creatives and audiences[^4] |
|---|---|---|
| **Campaign Manager 360 and third-party ad servers** | Campaign Manager 360 serves the creatives, alone or with another ad server | Synced from Campaign Manager 360 |
| **Third-party ad servers only** | Campaign Manager 360 does not serve the ads, or it only tracks clicks and impressions on ads served elsewhere | Creatives and Floodlight are managed in DV360. Nothing syncs from Campaign Manager 360 |

The trap is the second case. If you pick the first option but use Campaign Manager 360 only to track ads that another server delivers, Google warns of up to about 30% fewer conversions. A business that needs both setups can have two advertisers. A Campaign Manager 360 advertiser that is a subaccount of another cannot be linked.[^4]

## Billing

Rates and payment terms come from your contract, and terms vary by country. DV360 sends an invoice on the first day of each month for the month before. Pay by wire, check or bank transfer; cards are not accepted.[^5]

**Billing profiles** decide where and how invoices are sent. One profile can cover several advertisers, and only partner [Admins](doc:display-video-360/admin/roles) can manage them.[^5]

If the advertiser does not use US dollars, DV360 converts to dollars at bid time and back again when it records the spend. Google charges no fee for this.[^5]

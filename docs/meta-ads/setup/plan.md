---
title: Plan
summary: Decide who owns the dataset, which events you will send, whether you need the Conversions API, and how you will handle consent, before adding any code.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
  - https://developers.facebook.com/docs/meta-pixel/reference/
  - https://developers.facebook.com/docs/sharing/domain-verification/verifying-your-domain/
order: 1
---

Five decisions cover most of the work. Write the answers down; the agency, the developer and whoever runs the ads all need the same list.

## 1. Who owns the dataset

Create the business portfolio, ad account and dataset under the advertiser's own business, then share them with agencies as [partners](doc:meta-ads/admin/add-users#agencies-and-partners). Meta's own guidance is the same for domains: verify them in the owner's portfolio and share access out. A dataset created inside an agency's portfolio leaves with the agency.

Use one dataset per website, or one for a group of sites that sell the same thing. The Conversions API must use the same dataset ID as the pixel.

## 2. Which events

Pick the few actions that matter and map them to [standard events](doc:meta-ads/reference/events). Standard events can be optimized and reported without extra setup; custom events need a custom conversion first.

| Business | Usual events |
|---|---|
| Shop | `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase` |
| Lead generation | `Lead`, `CompleteRegistration`, `Contact`, `Schedule` |
| Subscription | `StartTrial`, `Subscribe` |

Send `value` and `currency` with any event that has a price. `Purchase` requires them.

## 3. Pixel only, or pixel and Conversions API

The pixel alone loses events to ad blockers, browser tracking protection and visitors who leave before it loads. Meta recommends running the [Conversions API](doc:meta-ads/setup/server-side) as well, which it calls a redundant setup. That means each event is sent twice and must be [deduplicated](doc:meta-ads/setup/deduplication). If your shop or tag manager offers a built-in Conversions API connection, use it rather than writing your own.

## 4. What identifies the customer

Decide which details you can lawfully send: email, phone, name, address, your own customer ID. More of them raises [Event Match Quality](doc:meta-ads/setup/match-quality), which affects cost per result.

## 5. Consent

Decide whether the pixel waits for consent, and in which regions. Meta's pixel has a [consent switch](doc:meta-ads/setup/consent) but does not show a banner.

Then [install the pixel](doc:meta-ads/setup/install).

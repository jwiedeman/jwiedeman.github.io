---
title: Plan
summary: Decide who owns the dataset, which events you will send, whether you need the Conversions API, and how you will handle consent, before adding any code.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/add-an-ad-account-to-your-business-portfolio-in-meta-business-suite
    quotes:
      - "This means the ad account can't be deleted or transferred from the portfolio."
  - url: https://developers.facebook.com/docs/sharing/domain-verification/verifying-your-domain/
    quotes:
      - "They can always share access to the domain with your Business Manager later."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "use the same Pixel ID for your browser and server events"
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "`currency` and `value`"
      - "Promoted Object custom_event_type value"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "Use the Conversions API in addition to the Meta Pixel, and share the same events using both tools."
      - "website events that the Pixel may lose due to network connectivity issues or page loading errors"
      - "may help increase Event Match Quality"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api
    quotes:
      - "you can also set up Conversions API with Meta for website events in one click from Meta Events Manager, with no code, configuration, or setup fees"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "Having a high Event Match Quality score can help decrease your cost per action."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "Businesses may want to implement code that creates a banner"
order: 1
---

Five decisions cover most of the work. Write the answers down; the agency, the developer and whoever runs the ads all need the same list.

## 1. Who owns the dataset

Create the business portfolio, ad account and dataset under the advertiser's own business, then share them with agencies as [partners](doc:meta-ads/admin/add-users#agencies-and-partners). This cannot be fixed later for the ad account: one created in a portfolio [can never be transferred out](doc:meta-ads/admin/account-structure#an-ad-account-cannot-move).[^1] Meta gives the same advice for domains: verify them in the owner's portfolio and share access.[^2]

Use one dataset per website, or one for a group of sites that sell the same thing. The Conversions API should use the same ID as the pixel.[^3]

## 2. Which events

Pick the few actions that matter and map them to [standard events](doc:meta-ads/reference/events), which campaigns can optimize for by name.[^4] Fall back on a custom event only when none fits.

| Business | Usual events |
|---|---|
| Shop | `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase` |
| Lead generation | `Lead`, `CompleteRegistration`, `Contact`, `Schedule` |
| Subscription | `StartTrial`, `Subscribe` |

Send `value` and `currency` with any event that has a price. `Purchase` requires them.[^4]

## 3. Pixel only, or pixel and Conversions API

The pixel alone loses events to connection and page loading errors,[^5] and to ad blockers. Meta recommends running the [Conversions API](doc:meta-ads/setup/server-side) as well and sending the same events through both,[^5] so they must be [deduplicated](doc:meta-ads/setup/deduplication).

Try the easy routes first. Your shop or tag manager may have a connection built in, and Meta offers a one-click setup in Events Manager for sites that already have the pixel, with no code and no setup fee.[^6] Write your own when you need events the browser never sees, such as phone sales and renewals.

## 4. What identifies the customer

Decide which details you can lawfully send: email, phone, name, address, your own customer ID. More of them may raise [Event Match Quality](doc:meta-ads/setup/match-quality),[^5] which can lower your cost per action.[^7]

## 5. Consent

Decide whether the pixel waits for consent, and in which regions. Meta's pixel has a [consent switch](doc:meta-ads/setup/consent), but the banner is yours to supply.[^8]

Then [install the pixel](doc:meta-ads/setup/install).

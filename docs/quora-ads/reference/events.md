---
title: Event labels
summary: The fixed labels Quora's Event Pixel and Conversion API accept, which behave identically and exist so you can pick one to optimize for.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029101832-Standard-Events
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360021726591-What-is-a-Standard-Event-and-when-should-I-use-it
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/46220613643789-How-Quora-counts-conversions
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360027248791-How-do-I-install-the-Quora-pixel-using-Google-Tag-Manager
  - https://github.com/segmentio/action-destinations/tree/main/packages/destination-actions/src/destinations/quora
order: 1
---

Quora's help center speaks of nine Event Pixel labels and names them in prose. The code names below come from Segment's open-source Quora Conversion API integration, which lists ten, including the app install event.

| Label | Code name | Typical use |
|---|---|---|
| Generic | `Generic` | Anything without a closer label |
| Purchase | `Purchase` | Completed order |
| Generate Lead | `GenerateLead` | Form submitted |
| Complete Registration | `CompleteRegistration` | Account created |
| Add Payment Info | `AddPaymentInfo` | Payment details entered |
| Add to Cart | `AddToCart` | Item added to cart |
| Add to Wishlist | `AddToWishlist` | Item added to wishlist |
| Initiate Checkout | `InitiateCheckout` | Checkout started |
| Search | `Search` | Site search |
| App Install | `AppInstall` | App installed (Conversion API and mobile measurement partners) |

## How Quora treats them

- All labels work the same way; none carries special parameters.
- Labels cannot be renamed. Use a [Custom Event](doc:quora-ads/setup/track-events#add-a-custom-event) if you need your own name.
- `Generic` is not part of the Base Pixel; it fires only where you place it.
- The Base Pixel itself records page views, which Quora's conversion article treats as an upper-funnel event.

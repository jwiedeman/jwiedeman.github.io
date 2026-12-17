---
title: Standard events
summary: Every standard web event TikTok lists, the objective each supports, and the old names that are renamed or being retired.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/standard-events-parameters
  - https://ads.tiktok.com/help/article/how-to-adopt-tiktoks-updated-standard-events?lang=en
order: 1
---

Names are case-sensitive. The objectives column is what TikTok's list says each event can optimize for on web.

| Event | Meaning | Objectives |
|---|---|---|
| `AddPaymentInfo` | Payment details added at checkout | Sales |
| `AddToCart` | Item added to the cart | Sales |
| `AddToWishlist` | Item added to a wishlist | Sales, Lead |
| `ApplicationApproval` | An application (loan, job, program) was approved | Lead |
| `CompleteRegistration` | Account sign-up | Lead |
| `Contact` | Visitor contacted you | Lead |
| `CustomizeProduct` | Visitor customized a product | Lead |
| `Download` | Visitor downloaded something | Sales |
| `FindLocation` | Visitor looked for a location | Lead |
| `InitiateCheckout` | Checkout started | Sales |
| `Lead` | Form submitted (was `SubmitForm`) | Lead |
| `Purchase` | Purchase completed (was `CompletePayment`) | Sales |
| `Schedule` | Appointment booked | Lead |
| `Search` | Site search; send `search_string` | Sales, Lead |
| `StartTrial` | Free trial started | Lead |
| `SubmitApplication` | Application submitted | Lead |
| `Subscribe` | Subscription, including paid ones | Sales, Lead |
| `ViewContent` | A specific page or product viewed | Sales, Lead |

TikTok's own standard events page still printed `SubmitForm` in place of `Lead` when we checked. Both are accepted; see below.

## Recommended parameters

`AddToCart`, `Purchase` and `ViewContent` should carry `content_type`, `quantity`, `description`, product IDs, `currency` and `value`. `StartTrial` should carry `value` and `currency`. How to send them is on [track events](doc:tiktok-ads/setup/track-events).

## Renamed and retired names

| Old name | Status | Use instead |
|---|---|---|
| `CompletePayment` | Renamed May 1, 2025. Still accepted indefinitely and reported as `Purchase` | `Purchase` |
| `SubmitForm` | Renamed May 1, 2025. Still accepted indefinitely and reported as `Lead` | `Lead` |
| `ClickButton` | Soft-deprecated; TikTok says supported until 2027 | `Lead`, `Purchase` or `ViewContent` |
| `PlaceAnOrder` | Soft-deprecated; TikTok says supported until 2027 | `Purchase` |

You do not need to change working code that sends the renamed events. Moving off `ClickButton` or `PlaceAnOrder` does lose history: TikTok cannot carry their past data over to the new event, so an ad group optimizing on the old one starts learning again.

## Custom events

Any other name is a custom event. TikTok records it, but the objective support listed above applies to standard events only; we did not confirm which objectives accept custom events.

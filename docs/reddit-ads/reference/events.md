---
title: Standard events
summary: Reddit's eight standard conversion events, which ones campaigns can optimize for, their CAPI names, and how custom events work.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/supported-conversion-events
  - https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/migration
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/verify-events
order: 1
---

| Pixel name | CAPI v3 name | Meaning | Can be a goal |
|---|---|---|---|
| `PageVisit` | `PAGE_VISIT` | A page loaded | Yes |
| `ViewContent` | `VIEW_CONTENT` | A product or content page viewed | |
| `Search` | `SEARCH` | A site search submitted | |
| `AddToCart` | `ADD_TO_CART` | Item added to cart | Yes |
| `AddToWishlist` | `ADD_TO_WISHLIST` | Item added to wishlist | |
| `Purchase` | `PURCHASE` | Purchase completed | Yes |
| `Lead` | `LEAD` | Interest expressed through a form | Yes |
| `SignUp` | `SIGN_UP` | Registration or subscription form submitted | Yes |
| `Custom` | `CUSTOM` | Anything else, named with `customEventName` / `custom_event_name` | |

"Can be a goal" means Reddit marks the event as usable for sales optimization. An event must already be arriving before you can select it as a goal.

## What to send for each use

- **Conversion campaigns:** at least `Purchase`, `Lead` and `SignUp`, as they apply.
- **Dynamic product ads:** `ViewContent`, `AddToCart` and `Purchase`, with product IDs that match the catalog.

## Custom events

Name them freely, up to 64 UTF-8 characters, case-sensitive: "Promotion Event" and "PromotionEvent" are two events. You can create as many as you like, but Events Manager and reports show only the [[fact:reddit-ads#custom_events_visible]].

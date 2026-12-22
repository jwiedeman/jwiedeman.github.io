---
title: Standard events
summary: Reddit's eight standard conversion events, which ones campaigns can optimize for, their CAPI names, and how custom events work.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/supported-conversion-events
    quotes:
      - "Reddit supports eight standard events, but custom events can also be passed."
      - "The checkmark indicates the event may be used as a sales goal. You must already be sharing the event through the Reddit Pixel or Conversions API to select it as a goal."
      - "PageVisit A person lands on a page. It lets you know they visited the web page's URL but doesn't tell you what they did or saw. ✓"
      - "Search A person submits a search query on your website. AddToCart A person adds an item to their shopping cart. ✓ AddToWishlist A person adds an item to their wishlist. Purchase A person completes a purchase. ✓"
      - "SignUp A person submits a form, like a subscription, registration, or sign-up form. ✓"
      - "Lead A person submits information expressing interest in an advertised product/offer. ✓"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/migration
    quotes:
      - "PageVisit PAGE_VISIT ViewContent VIEW_CONTENT Search SEARCH AddToCart ADD_TO_CART AddToWishlist ADD_TO_WISHLIST Purchase PURCHASE Lead LEAD SignUp SIGN_UP Custom CUSTOM"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/campaign/campaign-objective-migration
    quotes:
      - "CONVERSIONS (Conversions) SALES (Sales) CLICKS PURCHASE ADD_TO_CART PAGE_VISIT SIGN_UP ADD_TO_WISHLIST VIEW_CONTENT LEAD"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/verify-events
    quotes:
      - "Ensure PURCHASE, LEAD, and SIGN_UP are included."
      - "Ensure VIEW_CONTENT, ADD_TO_CART, and PURCHASE are included."
  - url: https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
    quotes:
      - "This free-form and case-sensitive value may use any UTF-8 character and can have up to 64 characters including spaces."
      - "Promotion Event and PromotionEvent will be considered two distinct events"
      - "only the twenty most recent events will be visible in the Events Manager and reporting"
      - "to a value that doesn't match our pre-existing events"
      - "Custom rdt('track', 'Custom', { customEventName: '{{Name}}' });"
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
    quotes:
      - "set tracking_type to \"CUSTOM\" and assign custom_event_name"
order: 1
---

The pixel and the Conversions API spell the same events differently.[^2] The meanings and goals are from Reddit's help center.[^1]

| Pixel name | CAPI v3 name | Meaning | Can be a goal |
|---|---|---|---|
| `PageVisit` | `PAGE_VISIT` | A page loaded | Yes |
| `ViewContent` | `VIEW_CONTENT` | A product or content page viewed | |
| `Search` | `SEARCH` | A site search submitted | |
| `AddToCart` | `ADD_TO_CART` | Item added to cart | Yes |
| `AddToWishlist` | `ADD_TO_WISHLIST` | Item added to wishlist | |
| `Purchase` | `PURCHASE` | Purchase completed | Yes |
| `Lead` | `LEAD` | Interest expressed by submitting information | Yes |
| `SignUp` | `SIGN_UP` | Registration or subscription form submitted | Yes |
| `Custom` | `CUSTOM` | Anything else, named with `customEventName`[^5] or `custom_event_name`[^6] | |

"Can be a goal" means a sales campaign can optimize for it. The event must already be arriving before you can select it.[^1] Reddit's documents disagree here: the Ads API guide also lists `ADD_TO_WISHLIST` and `VIEW_CONTENT` as goals for sales campaigns.[^3] Check what the campaign form offers you.

## What to send for each use

- **Conversion campaigns:** Reddit recommends `Purchase`, `Lead` and `SignUp`.[^4] Send those that happen on your site.
- **Dynamic product ads:** `ViewContent`, `AddToCart` and `Purchase` are required.[^4]

## Custom events

Names can be up to 64 characters, spaces included, and must not match a standard event. They are case-sensitive: "Promotion Event" and "PromotionEvent" are two events. You can create as many as you like, but Events Manager and reports show only the [[fact:reddit-ads#custom_events_visible]].[^5] A name built from a variable, such as a product or page title, quickly pushes the useful ones out of view.

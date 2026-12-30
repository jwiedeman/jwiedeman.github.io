---
title: Events
summary: AdRoll documents 13 standard event names, five for shops (homeView, productSearch, pageView, addToCart, purchase) and eight for B2B sites, with the same names in the pixel and the server API.
status: proven
checked: 2026-12-30
sources:
  - url: https://apidocs.nextroll.com/guides/pixel-javascript-api.html
    quotes:
      - "The following event names are supported and recommended for use with User Event Audiences"
      - "High-value page visit (e.g., pricing page, key feature page)"
      - "Form completed (general forms not covered by specific events)"
      - "Action performed on the product"
      - "This ensures your audiences are properly configured."
      - "This complements the automatic page view tracking that the pixel provides by default."
  - url: https://apidocs.nextroll.com/server-to-server-api/events.html
    quotes:
      - "Event type. One of the following"
      - "highValuePage: See High-value page event."
      - "gatedContent: See Gated content event."
      - "demoRequest: See Demo request event."
      - "signupPlan: See Signup plan event."
      - "signupTrial: See Signup trial event."
      - "contactSales: See Contact sales event."
      - "liveChat: See Live chat event."
      - "formFill: See Form fill event."
      - "Supports three-letter ISO 4217 currency codes."
      - "The price of the product added."
      - "It serves as the default event type when a more specific event"
      - "event_attributes.keywords"
      - "event_attributes.order_id"
      - "The currency must match what is specified in the event-level currency field."
      - "Please let us know if you need additional events to better represent your needs."
  - url: https://help.adroll.com/hc/en-us/articles/360045120371-User-Event-Audience
    quotes:
      - "Homepage homeView Product search productSearch Page view pageView Cart addToCart Conversion purchase"
      - "Event JS Match audience"
  - url: https://help.adroll.com/hc/en-us/articles/360040116252-Connect-AdRoll-to-your-Site-Add-the-Pixel-to-your-Website-Header
    quotes:
      - "There is no throttling in terms of request rate"
      - "should be in the order of 1-2 requests per second"
  - url: https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
    quotes:
      - "If no currency code is specified, reporting defaults to USD."
  - url: https://gist.github.com/dennismarlowe/48740ac871a8f86b2ab8b4510ac585f9
    quotes:
      - '"ORDER_ID": 941912686703'
      - '"products": ['
  - url: https://gist.github.com/dennismarlowe/6ac4fc4b5d0b228f59683135dcdec51b
    quotes:
      - 'adroll.track("productView", {"products":[{"product_id":"123", "product_group":"567"}]})'
  - url: https://s.adroll.com/j/roundtrip.js
    quotes:
      - 'this._track_pxl_assistant(a,b);if(a){var c="/uev/"+this._global("adroll_adv_id")'
      - '/?event_name="+window.encodeURIComponent(a)'
---

Use the same standard names with the browser pixel and the [server API](doc:adroll/setup/server-side).[^1][^2] The dashboard has its own labels for the shop events.[^3]

## Event names

The list for shops:[^2]

| `event_name` | Name in the dashboard[^3] | Send it when |
|---|---|---|
| `homeView` | Homepage | The home page loads |
| `productSearch` | Product search | Search results are shown |
| `pageView` | Page view | Any page loads. The base pixel sends this one itself[^1] |
| `addToCart` | Cart | A product goes into the cart |
| `purchase` | Conversion | An order completes |

The pixel and server guides list these B2B actions.[^1][^2]

| `event_name` | Send it when |
|---|---|
| `highValuePage` | Someone opens a pricing page or a key feature page |
| `gatedContent` | A whitepaper or ebook is unlocked |
| `demoRequest` | A demo is requested |
| `signupPlan` | Someone signs up for a plan |
| `signupTrial` | A free trial starts |
| `contactSales` | Someone contacts sales |
| `liveChat` | A chat session starts |
| `formFill` | Any other form is completed |

AdRoll ties these names to User Event audiences,[^1] so do not invent your own. The pixel sends whatever name it is given without checking it,[^8] so a misspelled name raises no error in the browser. For an action with no matching name, use an **Event JS Match** audience,[^3] as in [track conversions](doc:adroll/setup/track-events#pick-an-audience-type).

`productView` appears in an older sample from AdRoll's help pages[^7] but on neither current list. AdRoll's current example for a product page sends `pageView` with the product's details.[^1]

## Properties

| Property | Used with | Meaning |
|---|---|---|
| `products` | Most shop events | List of product objects, below[^2] |
| `order_id` | `purchase` | Your order number[^2] |
| `conversion_value` | `purchase` | Order value[^2] |
| `currency` | `purchase`, `addToCart` | Three-letter code.[^2] Reports assume USD without one[^5] |
| `keywords` | `productSearch` | What the visitor typed[^2] |

A product has `product_id`, `product_group`, `price`, `quantity` and `category`.[^2] The pixel guide adds `product_action`.[^1]

AdRoll's samples disagree on where these go. The developer guide puts one product's fields directly in the second argument of `track()`.[^1] The sample in the help article on revenue puts them in a `products` list.[^6] The server API also uses the list,[^2] and only a list can describe an order with several products, so prefer it. That revenue sample also writes the order number as `ORDER_ID`.[^6] Use `order_id`, the name the server API documents.[^2]

## Rate

AdRoll does not throttle `track` calls but expects the pace of a human visitor, about one or two a second.[^4] Do not loop over a list and send one event per item.

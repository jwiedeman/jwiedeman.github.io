---
title: Events
summary: The pixel and the server API accept five standard event names, homeView, productSearch, pageView, addToCart and purchase, plus productView for dynamic ads.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/360045120371-User-Event-Audience
  - https://help.adroll.com/hc/en-us/articles/360040116252-Connect-AdRoll-to-your-Site-Add-the-Pixel-to-your-Website-Header
  - https://help.adroll.com/hc/en-us/articles/48086278746893-AdRoll-Conversions-and-Events-API
  - https://help.adroll.com/hc/en-us/articles/212629938-Enhanced-Conversion-Tracking
  - https://gist.github.com/dennismarlowe/6ac4fc4b5d0b228f59683135dcdec51b
  - https://gist.github.com/dennismarlowe/25d3b6b0e444cc5af5e0806ef8b1f17c
  - https://gist.github.com/dennismarlowe/c6826c360d34d9cf5ba7f7011e8a9741
  - https://gist.github.com/dennismarlowe/59a5e7c7635d54ca36c4c0dd8d34dd70
---

Custom event names are not accepted. Map your own actions to the nearest standard one and give the audience a descriptive name instead.

## Event names

| Dashboard name | `event_name` | Sent when |
|---|---|---|
| Homepage | `homeView` | The home page loads |
| Product search | `productSearch` | A search results page loads |
| Page view | `pageView` | Any page loads. The base pixel sends this |
| Cart | `addToCart` | An item is added to the cart |
| Conversion | `purchase` | An order or other main goal completes |

`productView` is also used on product pages for dynamic ads, but it is not one of the User Event audience types. AdRoll ABM has a different list of event types, which AdRoll's help centre does not print.

## Properties

| Property | Used with | Meaning |
|---|---|---|
| `products` | all | Array of product objects, below |
| `order_id` | `purchase` | Your order number |
| `conversion_value` | `purchase` | Order value, as a string or number |
| `currency` | `purchase`, `addToCart`, `pageView` | Three-letter code. Defaults to USD |
| `total`, `cartValue` | `pageView` | Cart totals shown in AdRoll's sample |
| `keywords` | `productSearch` | The search terms |
| `siteType` | `homeView` | `m` in AdRoll's sample; meaning not documented |
| `segment_name` | any | The ID of an Event JS Match audience |

Each product object takes `product_id`, `product_group`, `quantity`, `price` and `category`. `product_id` and `product_group` must match your product feed.

## Rate

AdRoll does not throttle `track` calls but expects them to come from people, about one or two a second at most. Do not loop over a list and call it many times.

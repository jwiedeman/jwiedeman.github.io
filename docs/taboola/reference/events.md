---
title: Events and parameters
summary: Every pixel call is _tfa.push with notify, name and id; the event name must match a conversion rule in Realize, and purchases add revenue, currency, quantity and orderid.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/add-event-pixels-manually
    quotes:
      - "Your web page must refer to the"
      - "</code> is <code>complete_registration</code>"
      - "with your <em>numeric</em> <strong>Taboola</strong> Account ID"
  - url: https://developers.taboola.com/content.json#pixel/docs/the-postback-url
    quotes:
      - "(Refer to the"
      - "field under the Conversion settings - <strong>not</strong> the <code>Conversion Name</code>"
      - "(If omitted, the account default is used.)"
      - "An integer or decimal number."
      - "Indicates the item’s quantity in the order."
  - url: https://developers.taboola.com/content.json#backstage-api/docs/conversion-rule-category
    quotes:
      - "ADD_TO_WISHLIST"
      - "ADD_PAYMENT_INFO"
      - "The category that best describes the conversion you are defining"
  - url: https://developers.taboola.com/content.json#pixel/docs/make-purchase-event
    quotes:
      - "</code> is: <code>make_purchase</code>"
      - "as shown above, or the event will not be recorded"
  - url: https://developers.taboola.com/content.json#pixel/docs/set-up-shopify-events-in-realize-manually
    quotes:
      - "You will need to add 7 conversions"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-the-base-pixel-to-an-spa
    quotes:
      - "you need to pass an"
      - "Only use this approach if you cannot detect a"
  - url: https://developers.taboola.com/content.json#pixel/docs/automatic-event-tracking
    quotes:
      - "Automatically detected events use an"
  - url: https://realize.com/help/en/articles/10441626-tracking-dynamic-conversion-values
    quotes:
      - "Revenue should populate with an integer or decimal value, without commas"
  - url: https://developers.taboola.com/content.json#pixel/docs/submitting-first-party-data
    quotes:
      - "all Email IDs must be converted to lowercase and hashed via SHA256"
      - "Demographic Data (requires user consent)"
      - "do not submit any First Party Data to Taboola"
  - url: https://developers.taboola.com/content.json#dynamic-creative/docs/javascript-api-unified-pixel
    quotes:
      - "must use the exact format of the code examples in this guide"
      - "ce: 'unified'"
      - "This guide replaces the"
  - url: https://developers.taboola.com/content.json#pixel/docs/heuristic-deduplication
    quotes:
      - "Events are <strong>NOT</strong> deduplicated if they have different"
  - url: https://developers.taboola.com/content.json#pixel/docs/verification-network-traffic
    quotes:
      - "is an <em>engagement event</em>, fired by <strong>Taboola"
  - url: https://developers.taboola.com/content.json#pixel/docs/set-up-shopify-conversion-tracking-using-code
    quotes:
      - '">"search_submitted"</span>'
      - '">"collection_view"</span>'
      - '">"product_view"</span>'
      - '">"add_to_cart"</span>'
      - '">"cart_view"</span>'
      - '">"start_checkout"</span>'
      - '">"make_purchase"</span>'
---

You choose the event names. An event counts as a conversion only if a rule in Realize has the same **Event Name**, spelled exactly as in your code.[^1] The rule's display name is not used for matching.[^2]

## Event names in Taboola's documentation

| Event name | Where it comes from |
|---|---|
| `page_view` | The [base pixel](doc:taboola/setup/install), on every page |
| `make_purchase` | Default for the Make Purchase category[^4] |
| `complete_registration` | Default for the Complete Registration category[^1] |
| `start_checkout`, `add_to_cart`, `cart_view`, `product_view`, `collection_view`, `search_submitted` | With `make_purchase`, the seven events a Shopify store sends[^5][^13] |
| `view_content` | Fallback for single-page apps[^6] |
| `auto_...` | Clicks found by automatic event tracking[^7] |
| `pre_d_eng_tb` and similar | Taboola's own engagement events. Ignore them[^12] |

The rule's category is a separate, fixed list: view content, search, add to cart, add to wishlist, start checkout, add payment info, make purchase, lead, complete registration, app install and other.[^3]

## Pixel parameters

| Parameter | Used with | Meaning |
|---|---|---|
| `notify` | All | Always `'event'` |
| `name` | All | The event name |
| `id` | All | Your numeric account ID,[^1] or the network's |
| `item-url` | `page_view` | The page shown, for single-page apps[^6] |
| `revenue` | Conversions | A whole or decimal number, without commas[^8] |
| `currency` | Conversions | Three-letter code. Without it, the account's currency is assumed[^2] |
| `quantity` | Conversions | Number of items[^2] |
| `orderid` | Conversions | Your order number. Events with different values are [never treated as duplicates](doc:taboola/use/attribution#duplicate-conversions)[^11] |
| `unified_id` | `page_view` | SHA-256 hash of the lowercased email[^9] |
| `demo` | `page_view` | Gender and age as a JSON string, only with consent[^9] |

Send no `unified_id` or `demo` for anyone under 18.[^9] Accepted currencies: [[fact:taboola#currencies]].[^2]

## Dynamic Creative uses the same pixel differently

Taboola's product-feed ads (Dynamic Creative) also use `_tfa.push`, but each call needs `ce: 'unified'` and the event names in that guide, such as `view_content` for a product page. It also writes `orderId`, not `orderid`. The guide changed on December 1, 2026, and replaces an older set of calls.[^10] Do not mix its samples with the ones in this book.

For the server version of these parameters, see [server-to-server conversions](doc:taboola/setup/server-side).

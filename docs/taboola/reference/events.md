---
title: Events and parameters
summary: Every Taboola Pixel call is _tfa.push with notify, name and id; the event name is whatever your conversion rule says, and purchases add revenue, currency, quantity and orderid.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/add-the-base-pixel-manually
  - https://developers.taboola.com/pixel/docs/add-event-pixels-manually
  - https://developers.taboola.com/pixel/docs/add-the-base-pixel-to-an-spa
  - https://developers.taboola.com/pixel/docs/track-dynamic-conversion-values
  - https://developers.taboola.com/pixel/docs/submitting-first-party-data
  - https://developers.taboola.com/pixel/docs/the-postback-url
  - https://developers.taboola.com/pixel/docs/automatic-event-tracking
  - https://developers.taboola.com/pixel/docs/conversion-tracking-for-shopify
---

Unlike most ad pixels, Taboola has no fixed list of event names. An event counts only if a conversion rule in Realize has the same event name. Choosing a category in Realize fills in a suggested name, which you can change.

## Names Taboola's documentation uses

| Event name | Where it appears |
|---|---|
| `page_view` | The base pixel on every page load |
| `make_purchase` | Category "Make Purchase"; used by the Shopify app |
| `start_checkout`, `add_to_cart`, `cart_view`, `product_view`, `collection_view`, `search_submitted` | Events sent by the Shopify app |
| `complete_registration` | Category "Complete Registration" |
| `view_content` | Suggested for single-page apps when logical page views cannot be detected |
| `auto_...` | Clicks recorded by automatic event tracking |

## Pixel call parameters

| Parameter | Used with | Meaning |
|---|---|---|
| `notify` | all | `'event'` |
| `name` | all | Event name. Case-sensitive |
| `id` | all | Numeric account or network ID |
| `item-url` | `page_view` | The page URL, for single-page apps |
| `revenue` | conversions | Order value, integer or decimal, no thousands separator |
| `currency` | conversions | Three-letter code; defaults to the account currency |
| `quantity` | conversions | Number of items |
| `orderid` | conversions | Order ID, used for deduplication |
| `unified_id` | `page_view` | SHA-256 of the lowercased email |
| `demo` | `page_view` | JSON string such as `{"g": "f", "a": "18"}`. Consent required |

Accepted currencies: [[fact:taboola#currencies]].

Taboola's separate dynamic-creative product uses a different call style, `notify: 'ecevent'` with names such as `PURCHASE`. That is not the conversion pixel described here; do not mix the two.

## Server postback

The S2S equivalent sends `click-id`, `name`, `revenue`, `currency`, `quantity` and `orderid` as query parameters to [[fact:taboola#postback_url]]. See [server-to-server conversions](doc:taboola/setup/server-side).

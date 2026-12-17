---
title: Google Analytics on Shift4Shop
summary: Entering a Measurement ID turns on page views and ten more events; adding your own tag counts them twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.3dcart.com/Knowledgebase/Article/View/351
---

1. In the Online Store Manager, go to **Marketing → SEO Tools** and open the **Google Tools** tab.
2. Paste the GA4 Measurement ID in the **Tracking ID** field and save.

Shift4Shop then adds the code and sends these events without further work:

| Event | Order fields | Product fields |
|---|---|---|
| `view_item_list` | `item_list_id`, `item_list_name` | `item_id`, `item_name`, `price` |
| `view_item` | `currency`, `value` | `item_id`, `item_name`, `price` |
| `add_to_cart`, `remove_from_cart` | `currency`, `value` | `item_id`, `item_name`, `price`, `quantity` |
| `begin_checkout` | `currency`, `value` | same |
| `add_shipping_info`, `add_payment_info` | `currency`, `shipping_tier`, `value` | same |
| `purchase` | `currency`, `transaction_id`, `value`, `shipping`, `tax` | same, plus `item_category` |
| `search` | `search_term` | none |
| `login` | none | none |

## Gaps

- `item_category` is sent on `purchase` only, so category reports cover revenue but not views or cart additions.
- `view_cart`, `select_item`, `sign_up` and `refund` are not listed. Refunds have to be entered another way, or GA4 revenue stays gross.
- Brand, variant and coupon are not listed.
- The site search event is `search`, while GA4's enhanced measurement sends `view_search_results`. With both on, searches appear under two names.

## Counted twice

Any other GA4 tag on the store repeats these events: a snippet in Global Footer or the theme, or a GA4 tag in a [Tag Manager container](doc:shift4shop/with/google-tag-manager). Use the field or your own tag, not both.

---
title: Google Analytics on Shift4Shop
summary: Entering a Measurement ID turns on ten store events. Adding your own GA4 tag counts them twice.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/351
    quotes:
      - 'Using the left hand navigation menu, go to Marketing >SEO Tools'
      - 'Add your Google Analytics Property ID in the provided "Tracking ID" field'
      - 'Shift4Shop will automatically add the required coding to your site'
      - 'purchase - When the customer places an order.'
      - 'Product Level Elements: item_id, item_name, item_category, price, quantity'
      - 'Order Level Elements: currency, transaction id, value, shipping, tax'
      - 'Order Level Elements: currency, shipping_tier, value'
      - 'Order Level Elements: item_list_id, item_list_name'
      - 'search - When the customer uses the search tool.'
      - 'login - When the customer logs into the store.'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/frame.html
    quotes:
      - '<form method="get" name="searchForm" action="search.asp" role="search">'
      - 'name="keyword" value=""'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/781
    quotes:
      - 'During that redirect back to your store, Google Analytics records the shopper''s re-arrival as a referral'
      - 'The same would apply to any redirection that may occur on your site.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/798
    quotes:
      - 'it expires after 8 hours of inactivity'
---

1. In the Online Store Manager, go to **[[fact:shift4shop#google_tools_path]]**. If Marketing is not in the menu, [switch to the full version](doc:shift4shop/troubleshoot/common-problems#a-menu-is-missing).
2. Paste the GA4 Measurement ID in the **Tracking ID** field and save.[^1]

Shift4Shop adds the code itself and sends these events:[^1]

| Event | Order fields | Product fields |
|---|---|---|
| `view_item_list` (category pages) | `item_list_id`, `item_list_name` | `item_id`, `item_name`, `price` |
| `view_item` | `currency`, `value` | `item_id`, `item_name`, `price` |
| `add_to_cart`, `remove_from_cart` | `currency`, `value` | `item_id`, `item_name`, `price`, `quantity` |
| `begin_checkout` | `currency`, `value` | same |
| `add_shipping_info`, `add_payment_info` | `currency`, `shipping_tier`, `value` | same |
| `purchase` | `currency`, transaction ID, `value`, `shipping`, `tax` | same, plus `item_category` |
| `search` | `search_term` | none |
| `login` | none | none |

## Gaps

This is what the article leaves out, so confirm it on your own store:[^1]

- `item_category` is listed for `purchase` only. Category reports then cover sales but not views or cart additions.
- `view_cart`, `select_item`, `sign_up` and `refund` are not listed. Without [refunds](doc:concepts/ecommerce-tracking/refund-tracking), GA4 revenue stays gross.
- Brand, variant and coupon are not listed.

## Counted twice

**All events.** Any other GA4 tag on the store repeats them: a snippet in Global Footer or the theme, or a GA4 tag in a [Tag Manager container](doc:shift4shop/with/google-tag-manager). Use the field or your own tag, not both.

**Searches.** Shift4Shop sends `search`. GA4 can also record searches [from the page address](doc:google-analytics/reference/events), and the search box in Shift4Shop's `veniam-core` theme puts the term there as `keyword`.[^2] Report on one of the two events.

## Sales credited to PayPal

A shopper who pays on PayPal's site comes back as a referral from PayPal, which hides where the sale came from. The same happens with any service that sends the shopper away and back.[^3] Add those domains to GA4's [unwanted referrals](doc:google-analytics/setup/cross-domain).

## Shift4Shop's own report shows other numbers

**Reports → Statistics** counts a visit with a cookie that expires after 8 hours without activity.[^4] GA4 counts [in its own way](doc:google-analytics/troubleshoot/why-numbers-differ), so the two will not match. Use one of them for trends and do not try to reconcile them.

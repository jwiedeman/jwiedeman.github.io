---
title: Google Analytics on Ecwid
summary: "Ecwid sends a full set of store events from one ID field, and can send purchases from its servers as well."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.ecwid.com/hc/en-us/articles/207100449-Enabling-Google-Analytics-for-your-Ecwid-store
---

In the Ecwid admin, go to **[[fact:ecwid#tracking_path]]** and enter a `G-` or `GT-` ID in the Google Analytics field. No code is needed.

## What it sends

`page_view`, `view_item_list`, `view_item`, `search`, `login`, `add_to_wishlist`, `add_to_cart`, `remove_from_cart`, `share`, `begin_checkout`, `add_shipping_info`, `add_payment_info` and `purchase`.

Three details affect reports:

- `purchase` covers orders with the status Paid **or Awaiting Payment**, plus any custom payment status. Bank transfers that never arrive still count as revenue.
- Searches arrive as `search`, not as the `view_search_results` event that enhanced measurement uses.
- `view_cart` is not in Ecwid's list.

## Purchases sent from the server

After you save the ID, a second field appears for a Measurement Protocol API secret. With it, Ecwid also sends purchases from its own servers. Ecwid recommends this if a payment method does not bring shoppers back to the order confirmation page. It also covers shoppers who block scripts.

## Avoid counting twice

If Ecwid sits inside a site that already has a Google tag, the ID here adds the store's events to that property. Check in DebugView that one page does not send `page_view` from both. Do not also send store events through Tag Manager to the same property.

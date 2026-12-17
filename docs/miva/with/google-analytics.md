---
title: Google Analytics on Miva
summary: Miva's GA4 support is a Tag Manager container plus a data layer resource that you import; there is no measurement ID field to fill in.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.miva.com/hc/en-us/articles/37874441961364-Google-Analytics-4
  - https://github.com/mivaecommerce/google-analytics
---

Miva supports GA4 only through [Google Tag Manager](doc:miva/with/google-tag-manager). Miva publishes two files to import: one for the container and one for the store. Neither works alone.

1. Create a GA4 web data stream.
2. In Tag Manager, import Miva's `GTM-import.json`. It adds a GA4 configuration tag and one event tag that handles every event.
3. In Miva, add or update the `GTM-head-tag` and `GTM-dataLayer` resources, and enter your container ID in the first.
4. Test, then publish both the container and the Miva changes.

Miva's guide and both files are in its `google-analytics` repository on GitHub.

## What it records

| Stage | Events |
|---|---|
| Browsing | `search`, `view_item_list`, `select_item`, `view_item`, `view_promotion`, `select_promotion` |
| Basket | `add_to_cart`, `remove_from_cart`, `view_cart`, `add_to_wishlist` |
| Checkout | `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` |
| Account | `login`, `sign_up`, `generate_lead` |

Checkout events depend on the page: `OCST` sends `begin_checkout`, `OSEL` shipping, `OPAY` payment and `INVC` the purchase. A one-page checkout that skips these pages loses those steps.

## Gaps

- Add to cart and wishlist are detected by matching form and button selectors from Miva's own themes. A custom theme may not match, and then the event is missing without an error.
- The purchase is sent by the browser on `INVC`, so a blocked tag means a lost sale in GA4. Use Miva's orders as the true total.
- The resources are copies. Miva does not update them in your store; compare versions before reporting a fault.

## Reports inside Miva

Since release 26R3, Miva Reports can show GA4 figures through a connected Google account. That only reads data. It does not add tracking.

---
title: Google Tag Manager on Spree
summary: "The Next.js storefront sends ecommerce events as soon as you set GTM_ID; the Rails storefront needs a gem."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/spree/storefront
  - https://github.com/spree/spree_google_analytics
  - https://spreecommerce.org/docs/integrations/analytics/google-tag-manager
  - https://spreecommerce.org/docs/developer/storefront/nextjs/environment-variables
---

Spree already pushes ecommerce events to the data layer. How you turn that on depends on the storefront.

## Next.js storefront (Spree 6)

Set one environment variable and redeploy:

```bash
GTM_ID=GTM-XXXXXXX
```

Leave it empty to turn tracking off. You do not need the gem described below. Spree's integration page covers only the admin steps; the gem's README is where it says that the headless storefront does not use them.

The storefront pushes `view_item_list`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` and `view_search_results`, in the Google Analytics ecommerce format. You still have to create the tags and triggers.

Details that matter when you read the numbers:

- `purchase` is sent once per order number and remembered in the browser's `localStorage`. Reloading the confirmation page does not repeat it.
- `value` on a purchase is the order total, and tax and shipping are also sent separately.
- A marketplace order split between sellers is reported as one purchase.
- The code lives in `src/lib/analytics/gtm.ts`, so you can change it.

## Rails storefront

Install the `spree_google_analytics` gem, restart, then open **Integrations** in the admin and connect Google Analytics. Set **Client Type** to Google Tag Manager and enter the container ID.

The integration runs Tag Manager or Google Analytics, not both. To use both, add Analytics inside the container.

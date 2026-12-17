---
title: Meta Ads on BigCommerce
summary: The native Meta Pixel connection adds server events for some actions, and reports purchase value without tax or shipping.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.bigcommerce.com/articles/en_US/Knowledge/Meta-Pixel
---

Go to **[[fact:bigcommerce#data_solutions_path]]**, click **Connect** next to **Meta Pixel**, sign in to Facebook and choose the business, page and Pixel. This sets up the Pixel and the Conversions API together, sharing an event ID so Meta can match the two copies.

| Event | Browser | Server |
|---|---|---|
| PageView | All pages | Home, category, product and web pages |
| ViewContent, AddToCart, InitiateCheckout, CompleteRegistration | Yes | Yes |
| Purchase | When the confirmation page opens | When the order is placed |
| ViewCategory, Search, Lead, AddToWishlist | Yes | No |

The server purchase arrives even if the shopper never reaches the confirmation page. That makes this connection more complete than a Pixel pasted by hand.

## What to watch

- **Purchase value leaves out tax and shipping.** It will be lower than the order total in BigCommerce and may differ from GA4.
- **Product IDs are BigCommerce product IDs**, sent as `product_group`. Your Meta catalog must use the same IDs for dynamic ads.
- **CompleteRegistration misses checkout sign-ups.** It fires for the account form only.
- **AddPaymentInfo fires on the confirmation page**, at the same time as the purchase. It does not show where shoppers drop out.
- **ViewCategory sends no product list.**
- **Consent** follows the Targeting/Advertising category of the store's cookie banner. If you use another consent tool, confirm that it reaches this connection.

One Pixel set in store settings applies to every storefront. To use a different one, connect it under that storefront in Channel Manager.

Remove any Pixel in Script Manager, the theme or Tag Manager. Its events carry no shared ID and are counted twice.

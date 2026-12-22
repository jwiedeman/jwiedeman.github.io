---
title: Meta Ads on BigCommerce
summary: The native Meta Pixel connection adds server events for some actions, and reports purchase value without tax or shipping.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Meta-Pixel
    quotes:
      - 'Under Web analytics, click Connect next to Meta Pixel.'
      - 'Select your Business Manager, Facebook Page, and Meta Pixel, then click Continue.'
      - 'We also support Facebook''s Conversions API'
      - 'Randomly generated event id, unique per event per storefront'
      - 'Javascript tracking pixel sends an event when a shopper visits any storefront web page.'
      - 'Home Page Product Category Pages Product Detail Pages Web Pages'
      - 'Conversions API uses the same logic.'
      - 'Conversions API sends this event whenever an order is placed, even if for some reason the shopper does not make it to the order confirmation page. This is limited to orders placed through your online storefront.'
      - 'shipping and taxes excluded'
      - 'Denotes the parent/base product.'
      - 'If the shopper sets the quantity to 2 or more this is ignored when calculating the value sent.'
      - 'through the account signup flow (does not apply to checkout flow)'
      - 'This is generated when a shopper completes an order on the order confirmation page.'
      - 'This was left blank and did not include an array of products shown on the category page.'
      - 'shopper data is only shared with Meta if they provide consent to the "Targeting; Advertising" category'
      - 'is global and applies to all connected storefronts'
      - 'Javascript tracking pixel sends an event when a shopper lands on the search result page.'
      - 'Javascript tracking pixel sends this event when a shopper subscribes to the newsletter'
      - 'Javascript tracking pixel sends this event when a shopper adds an item to their wishlist.'
      - 'Javascript tracking pixel sends an event when a shopper visits a product category page.'
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - 'We determine if events are identical based on their ID and name.'
      - 'If you send us two consecutive browser events with the same information, we do not discard either.'
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-catalog-ads/faq
    quotes:
      - 'if content_type is product_group, the product group ID(s) need to be provided in content_ids'
---

Go to **[[fact:bigcommerce#data_solutions_path]]**, click **Connect** next to **Meta Pixel**, sign in to Facebook and choose the business, page and Pixel. This sets up the Pixel and the Conversions API together.[^1] Both copies carry an event ID,[^1] which Meta uses with the event name to match them.[^2]

What each side sends:[^1]

| Event | Browser | Server |
|---|---|---|
| PageView | All pages | Home, category, product and web pages |
| ViewContent, AddToCart, InitiateCheckout, CompleteRegistration | Yes | Yes |
| Purchase | When the confirmation page opens | When the order is placed |
| ViewCategory, Search, Lead, AddToWishlist | Yes | Not listed |

The server purchase arrives even if the shopper never reaches the confirmation page.[^1] That makes this connection more complete than a Pixel pasted by hand. It covers online storefront orders only,[^1] so phone orders are missing.

## What to watch

These come from BigCommerce's own description of the connection:[^1]

- **Purchase value leaves out tax and shipping.** It will be lower than the order total in BigCommerce and may differ from GA4.
- **AddToCart value assumes one item.** A shopper who adds five sends the value of one. Quantity changes and removals in the cart are not recorded.
- **Product IDs are the IDs of the parent product**, sent as `product_group`, not of the variant. Meta expects product group IDs with that type,[^3] so your catalog has to group its items by the same IDs for catalog ads.
- **CompleteRegistration misses checkout sign-ups.** It fires for the account form only.
- **AddPaymentInfo fires on the confirmation page**, at the same time as the purchase. It does not show where shoppers drop out.
- **ViewCategory sends no product list.**
- **Consent** follows the Targeting/Advertising category of the store's cookie banner. If you use another consent tool, confirm that it reaches this connection.

One Pixel set in store settings applies to every storefront. To use a different one, connect it under that storefront in Channel Manager.[^1]

Remove any Pixel in Script Manager, the theme or Tag Manager. Meta keeps both when two browser events report the same action,[^2] so a second Pixel counts it twice.

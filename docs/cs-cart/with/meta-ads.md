---
title: Meta Ads on CS-Cart
summary: "The built-in Pixel Facebook add-on tracks page views, cart additions and orders in the browser. Product views, which catalog ads need, are not on its list."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/addons/pixel_facebook/index.html
    quotes:
      - "Install the add-on just like any other add-on."
      - "Facebook Pixel Identifier. Copy the ID of the created pixel"
      - "track all page views; track adding product to cart; track placing order."
      - "Data can appear with a delay of up to 20 minutes."
      - "Your interactions will appear in the Test Events tab within 30 seconds."
      - "pixel will track the events that you enabled in the add-on settings, as well as the events predefined by Facebook"
  - url: https://docs.cs-cart.com/latest/history/4111.html
    quotes:
      - "Facebook Pixel: A new add-on for gathering analytics"
  - url: https://docs.cs-cart.com/latest/history/4115.html
    quotes:
      - "The tracking of currency and order total at checkout was added."
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/advantage-catalog-ads
    quotes:
      - "Before you can set up Advantage+ catalog ads, you must first be tracking the following"
      - "Either `content_ids` or `contents`"
      - "IDs must match the IDs found in your product catalog"
  - url: https://docs.cs-cart.com/marketplace-addons/addons/facebook_conversions_api/index.html
    quotes:
      - "Observe the detailed instruction for Facebook Pixel here."
      - "Product Page is viewed"
      - "In order to prevent data duplication, the FB conversions add-on includes the Facebook made event deduplication mechanism."
      - "Isn't displayed in the add-on settings, always activated"
      - "The event data will be classified as \"Purchase\" type in case it was sent from the product page."
  - url: https://developers.facebook.com/docs/meta-pixel/advanced
    quotes:
      - "The Meta Pixel will send button click and page metadata"
  - url: https://docs.cs-cart.com/marketplace-addons/addons/facebook_pixel/index.html
    quotes:
      - "Enables tracking the viewContent event in the store"
---

CS-Cart includes an add-on called **Pixel Facebook**. Install it, click its name to open the settings, and enter the pixel ID in **Facebook Pixel Identifier**. Three checkboxes control what it sends:[^1]

- all page views
- adding a product to the cart
- placing an order

The add-on arrived in version 4.11.1.[^2] Orders carry their total and currency only from 4.11.5,[^3] so on an older store Meta cannot report revenue or return on ad spend.

## What it leaves out

**Product views.** They are not on the list. Meta requires `ViewContent`, with product IDs that match the catalog, before you can run Advantage+ catalog ads.[^4] The built-in add-on is therefore not enough for ads that show people the products they looked at. The cart and purchase events need product IDs too,[^4] and CS-Cart's guide does not say whether the add-on sends them.

**Server events.** The guide has no field for an access token and does not mention the Conversions API. Orders from browsers that block the pixel are lost.

**FB conversions**, a paid marketplace add-on, sends product views, checkout starts, purchases and other events from the server.[^5] Read its event table before you turn everything on: a call request sent from a product page is reported as a `Purchase`,[^5] which inflates sales if you do not count calls as orders.

## Counted twice

- **Server and browser.** The FB conversions guide says that it can run beside the "Facebook Pixel" add-on because it deduplicates events.[^5] It means the same maker's paid **FB Pixel** add-on, which has its own guide and also sends product views.[^7] Do not assume that it covers the built-in one. If you combine those two, check for [matching event IDs](doc:meta-ads/setup/deduplication).
- **Automatic events.** The pixel also reports what Meta detects by itself,[^1] such as button clicks.[^6] A click on the cart button can appear next to the add-on's own cart event.
- **Tag Manager.** A pixel in a container repeats all three events. Keep one.

To check, open **Test Events** in Events Manager and use the store. Actions show up there within 30 seconds, while the normal overview can lag by 20 minutes.[^1] One click on the cart button should produce one `AddToCart`.

---
title: Events not firing
summary: Find out why a tag or pixel on Shopify sends nothing, starting with which kind of installation it is.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/overview
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
  - https://shopify.dev/docs/apps/build/marketing/pixels
  - https://shopify.dev/docs/api/customer-privacy
order: 2
---

First find out how the tool is installed, because the causes are different.

- Listed in **[[fact:shopify#customer_events_path]]**: it is a pixel.
- Its address is in the page source of the store: it is in the theme or comes from an app.
- Both: you have two copies. Remove one before you go on.

## A pixel sends nothing

Work down the list. Open the pixel and click **Test** to see the Pixel Helper.

1. **Is it connected?** Saving is not enough. The status must be **Connected**.
2. **Does the helper say "awaiting consent"?** Accept cookies. If the message stays, your cookie banner may not be telling Shopify about the choice. See [consent](doc:shopify/setup/consent#using-another-companys-banner).
3. **Is there a red dot?** Your code threw an error. Open the event to read it.
4. **Is there a green dot but nothing in the tool?** Your code ran and the tool did not accept the data. Check the account ID, then look in the Network tab for a request to the vendor.
5. **Is the event missing from the helper?** Check that you did what triggers it, and that you spelled the name as in [customer events](doc:shopify/reference/events).
6. **Is it an app pixel that used to work?** Look at its activity log for **Data access paused**. Change **Optimized** to **Always on**.

The helper clears its log on each page. After adding to the cart, read it before you click on.

### Errors in custom pixel code

| Error or symptom | Cause |
|---|---|
| `Unexpected token '<'` | HTML was pasted in. Remove `<script>` and `<noscript>` |
| `gtag`, `fbq` or `dataLayer` is not defined | It exists in the theme, not here. Load it in the pixel |
| `Cannot read properties of null` | Some fields can be empty, such as `shippingLine` on a digital order. Write `c.shippingLine?.price?.amount` |
| Cookies are always empty | Use `await browser.cookie.get('name')` |
| Page address looks wrong | It is the sandbox's. Use `event.context.document.location.href` |

## Only the purchase is missing

- **Nothing has ever arrived from checkout:** the tag is in the theme, which does not run there. Use [a pixel](doc:shopify/setup/add-scripts#checkout-and-order-status-by-plan).
- **It stopped:** it was in **Additional scripts** or `checkout.liquid`. These were switched off.
- **You are testing by reloading the thank you page:** the event is sent once per checkout. Place a new test order.
- **Some are missing:** the visitor refused consent or blocks trackers, or the thank you page did not load.
- **The order status page does nothing:** if your store has its own domain, customer accounts need a subdomain of it.

## A theme script sends nothing

1. View the page source and search for the script. If it is missing, you edited a theme that is not live, or the app embed is off.
2. Look in the Network tab. A blocked request usually means an ad blocker. Try a clean browser profile.
3. Read the console for errors. One script's error can stop the code after it in the same block.
4. If add to cart is missing, the theme probably adds items without a page load. Code that waits for a form or a new page never runs. Shopify's `product_added_to_cart` event in a pixel does not depend on the theme's form code.
5. If it waits for events in `window.dataLayer`, remember that [Shopify does not send any](doc:shopify/setup/data-layer).

## It fires too often

Two installations are the usual reason. `checkout_started` is an exception: it is sent each time a customer enters checkout.

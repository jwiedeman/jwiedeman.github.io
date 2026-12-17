---
title: Meta Ads on Ecwid
summary: "Ecwid sends pixel events by itself, and server events only when four conditions are met."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.ecwid.com/hc/en-us/articles/115004303345-Meta-Pixel
---

Connect the pixel from Meta's side: in Events Manager, create a pixel, choose **Use a partner** and pick Ecwid. The wizard finishes in the Ecwid admin. If the store is on Wix, Ecwid recommends setting up the pixel in Wix instead.

## Browser events

| Event | When |
|---|---|
| `ViewContent` | A product **or category** page is viewed |
| `Search` | The search box is used |
| `AddToCart` | A product is added, or **Buy now** is clicked |
| `InitiateCheckout` | The checkout page is opened |
| `AddPaymentInfo` | Payment details are entered |
| `Purchase` | The thank-you page is viewed after an order |

Because `ViewContent` includes category pages, it is a weak signal for "looked at a product". And `Purchase` depends on the thank-you page: a shopper who pays elsewhere and does not return is missed in the browser.

## Server events

Ecwid can send purchases, product views, add to cart and checkout starts through the Conversions API. This works automatically, but only if all of these are true:

1. The store was connected to Facebook after spring 2021.
2. A pixel is set up.
3. The pixel and the Facebook Page belong to the same Meta business as the admin user.
4. **Automated advanced matching** was turned on when the store was connected.

If server events are missing in Events Manager, go through this list.

## Remove old pixel code

Pixel code left on the site from before Ecwid, or pasted into the store earlier, can duplicate events. Remove it before you connect.

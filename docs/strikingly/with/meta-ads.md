---
title: Meta Ads on Strikingly
summary: "On Pro and VIP plans, one Pixel ID field sends page views, leads and store events."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.strikingly.com/hc/en-us/articles/206444281-Installing-a-Facebook-Pixel-to-Your-Strikingly-Site
  - https://support.strikingly.com/hc/en-us/articles/115000099442-Facebook-Pixel-Integration
---

Go to **Settings > Show Advanced > Services** in the site editor, enter the ID in **Facebook Pixel ID**, save and publish. The field needs the Pro or VIP plan. Enter only the number, not the snippet.

## Events sent

| Event | When |
|---|---|
| `PageView` | Any page, blog posts included |
| `Lead` | A signup or contact form is sent |
| `AddToCart` | A product is added to the cart |
| `InitiateCheckout` | Checkout starts |
| `AddPaymentInfo` | A payment method is selected |
| `Purchase` | An order is completed, with value and currency |

`ViewContent` is not on Strikingly's list, so to retarget people who only looked at a product you have to add code of your own.

## Product ads

Strikingly says you have to enter your products in a Meta catalog by hand, using the product IDs shown in the store section of the editor, and then connect the pixel to it.

## Limits

Strikingly's help pages describe only the browser pixel and do not mention the Conversions API. Expect purchases from visitors who block tracking to be missing.

Do not paste the pixel snippet into custom code as well. Both would fire.

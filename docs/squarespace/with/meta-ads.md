---
title: Meta Pixel on Squarespace
summary: The built-in pixel sends eight events, including checkout steps that pasted code cannot reach; it takes one pixel ID and skips test orders and renewals.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.squarespace.com/hc/en-us/articles/115015760107-Using-Meta-Pixel-with-Squarespace
  - https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
---

Use the built-in integration for a store. It reports from inside checkout, where [your own code is not allowed](doc:squarespace/setup/add-scripts).

1. Remove any pixel code from Code Injection (Header and the order page fields) and from individual pages.
2. Open the **Meta Pixel & Ads** panel, paste the pixel ID and click **Save**.

It needs a Core, Plus or Advanced plan, or the older Business and Commerce plans. Only one pixel ID fits.

## Events

| Event | When | Data sent |
|---|---|---|
| ViewContent | A store page opens | Product name, SKU |
| Search | A site search | Query, result clicked |
| AddToCart | Add to Cart or Buy Now is clicked | Product, type, SKU, subtotal, currency |
| InitiateCheckout | The checkout page opens | The same, plus number of items |
| AddPaymentInfo | Continue is clicked at the payment step | Nothing |
| Purchase | The order completes | Product, type, SKU, subtotal, currency, number of items |
| Lead | A newsletter or pop-up signup, or opting in at checkout | Nothing |
| CompleteRegistration | A customer account is created | Nothing |

## Gaps

- **Purchase value is the subtotal.** Google Analytics gets the total with shipping, so the two will never agree.
- **Test orders send no Purchase event.** Test with a real order.
- **Subscriptions count once.** Renewals send nothing.
- **Form blocks are not listed.** Only newsletter-style signups send Lead.
- **Conversions API:** Squarespace's help page does not mention server-side events. Third-party guides contradict each other on this. Look at the connection method shown for your events in Meta Events Manager rather than assuming.

## Consent

With the cookie banner and its **Manage cookies button** on, the built-in pixel waits for consent. Pasted pixel code does not.

## Double counting

Leaving the old code in place after adding the ID sends page views and purchases twice. The place people forget is the order confirmation field.

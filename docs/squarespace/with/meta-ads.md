---
title: Meta Pixel on Squarespace
summary: Squarespace lists eight events for the built-in pixel, including checkout steps that pasted code cannot reach. It takes one pixel ID, and Purchase skips test orders and renewals.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/115015760107-Using-Meta-Pixel-with-Squarespace
    quotes:
      - "The Meta Pixel integration is available in Core, Plus, Advanced, Business, Commerce Basic, and Commerce Advanced plans."
      - "you’ll need to remove the code to use the built-in integration"
      - "You can only add one pixel ID."
      - "A visitor clicks Add to Cart or Buy Now on any product details page"
      - "A visitor clicks Continue at the Payment step during checkout"
      - "A visitor signs up for a mailing list through a newsletter block, promotional pop-up, cover page, or at checkout"
      - "Purchase events aren't created for test orders, and don't differentiate between one-time purchases and subscriptions."
      - "only the first order creates a purchase event"
      - "Pixel records the event, but no additional data"
      - "non-essential cookies like the Meta Pixel will not be placed on site visitor devices unless the visitor consents"
      - "you may have Meta Pixel code in Google Tag Manager"
      - "sometimes it can take up to an hour"
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "You can’t add custom code to checkout pages."
  - url: https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
    quotes:
      - "Purchase total (includes shipping)"
  - url: https://www.clickminded.com/squarespace-facebook-pixel/
    quotes:
      - "it runs a Conversions API layer alongside the browser pixel"
  - url: https://support.squarespace.com/hc/en-us/articles/206545727-Providing-cookie-consent-options-with-a-banner
    quotes:
      - "If your site has custom code injection that drops non-essential cookies, you may want to ensure your cookie banner can interact with the code."
---

Use the built-in integration for a store. It reports from inside checkout, where your own code is not allowed.[^2]

1. Remove any pixel code from Code Injection (Header and the order page fields) and from individual pages.[^1]
2. Open the **Meta Pixel & Ads** panel, paste the pixel ID and click **Save**.[^1]

It needs a Core, Plus or Advanced plan, or the older Business and Commerce plans. Only one pixel ID fits. If a red error appears when you add the ID and Code Injection is clean, look for pixel code in Google Tag Manager.[^1]

## Events

Most events reach Meta in a minute or two, some take up to an hour.[^1]

| Event | When | Data sent |
|---|---|---|
| ViewContent | A store page opens | Page name, product or product group, SKU |
| Search | A site search | Query, result clicked, its tags and categories |
| AddToCart | Add to Cart or Buy Now is clicked | Product, type, SKU, subtotal, currency |
| InitiateCheckout | The checkout page opens | The same, plus number of items |
| AddPaymentInfo | Continue is clicked at the payment step | Nothing |
| Purchase | The order completes and the confirmation page opens | Product, type, SKU, subtotal, currency, number of items |
| Lead | A signup through a newsletter block, pop-up or cover page, or at checkout | Nothing |
| CompleteRegistration | A customer account is created | Nothing |

## Gaps

- **Purchase value is the subtotal.**[^1] Google Analytics gets a total that includes shipping, so the two will differ on any order with a shipping charge.[^3]
- **Test orders send no Purchase event.** Test with a real order.[^1]
- **Subscriptions count once.** Only the first order of a subscription sends Purchase.[^1]
- **Form blocks are not listed.** Squarespace names only mailing-list signups as a source of Lead.[^1]
- **Conversions API:** Squarespace's help page does not mention server-side events. One third-party guide, from May 2026, says the integration sends some.[^4] We could not confirm it. Look at the connection method shown for your events in Meta Events Manager rather than assuming.

## Consent

With the cookie banner and its **Manage cookies button** on, the built-in pixel waits for consent.[^1] Pasted pixel code needs [your own link to the banner](doc:squarespace/setup/add-scripts#consent).[^5]

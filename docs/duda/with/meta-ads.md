---
title: Meta Ads on Duda
summary: Paste both halves of the pixel into Body End HTML and the Native Store then sends four events by itself, but not product views.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.duda.co/hc/en-us/articles/26519955720599
  - https://support.duda.co/hc/en-us/articles/30486602387607
  - https://support.duda.co/hc/en-us/articles/26519250445079
---

Duda's instructions have you paste the Meta Pixel code; they mention no Pixel ID field. Put the whole snippet, script and `<noscript>`, into **Body End HTML** at **[[fact:duda#head_html_path]]**, then republish. Custom code needs a Team plan or higher.

Do not use the Head HTML field. It does not keep the pixel's image, and a consent app cannot hold back code placed there.

## Store events

When the pixel is on the page, Duda's Native Store sends:

| Event | Sent when |
|---|---|
| `AddToCart` | A product is added |
| `InitiateCheckout` | Checkout starts |
| `AddPaymentInfo` | The shopper reaches the payment step |
| `Purchase` | The order completes, with value and currency |

- **`ViewContent` is not on the list.** Catalog ads that retarget people who viewed a product need it, so add it to product pages yourself.
- **Do not add your own purchase code.** It would be counted on top of the store's event.
- `AddPaymentInfo` means different things in the two integrations. For Meta it is reaching the payment step; for Google Analytics it is submitting payment details. The totals will not match.

Duda's article does not mention the Conversions API, so plan for blocked browsers to be missing.

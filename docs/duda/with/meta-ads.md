---
title: Meta Ads on Duda
summary: "Paste the whole pixel into Body End HTML. Since November 2026 the native store reports five events by itself, from product view to purchase."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.duda.co/product-updates/duda-s-monthly-wrap-up-november-2026
    quotes:
      - "the store automatically reports five key events"
      - "ViewContent, AddToCart, InitiateCheckout, AddPaymentInfo, and Purchase, including order value and currency for completed purchases. No custom JavaScript needed."
      - "December 1, 2026"
      - "Duda's native store now supports standard Meta Pixel eCommerce events"
  - url: https://hazelchat.co/integrations/duda/
    quotes:
      - "Duda offers its custom code fields from Team upwards."
      - "Duda's head field accepts only link, script and meta tags and removes anything it considers incorrect."
  - url: https://support.corksy.io/articles/7514782574-site-settings
    quotes:
      - "Consent management apps are not able to prevent code from running prior to consent when the code is placed in the header HTML."
  - url: https://developer.duda.co/docs/javascript-functions
    quotes:
      - "When a Duda contact form is submitted on the website"
  - url: https://developers.facebook.com/documentation/meta-pixel/get-started.md
    quotes:
      - "we highly recommend that you add its base code between the opening and closing"
      - "Placing the code within your"
---

Paste the full pixel snippet, script and `<noscript>` together, into **Body End HTML** under **[[fact:duda#head_html_path]]**, then republish. Custom code needs a Team plan or higher.[^2]

Meta's own instructions strongly recommend the head.[^5] On Duda that is the wrong field for two reasons: it removes the pixel's `<noscript>` image,[^2] and a consent app cannot reliably hold back code placed there.[^3]

## Store events

Once the pixel is connected, Duda's native store sends five standard events with no further code:[^1]

- `ViewContent`
- `AddToCart`
- `InitiateCheckout`
- `AddPaymentInfo`
- `Purchase`, with the order's value and currency

This was announced on December 1, 2026.[^1] **If you added your own code for any of these, remove it now.** Events counted twice make ads look better than they are.

To check, open a product and place a test order with Events Manager's Test Events screen open. Each step should appear once.

## What is still missing

- **Conversions API.** Duda's announcement mentions only the browser pixel. Visitors who block it are not reported. Sending [server events](doc:meta-ads/setup/server-side) needs another service or your own code, and both copies must share an [event ID](doc:meta-ads/setup/deduplication).
- **Catalog matching.** The announcement does not say which product IDs `ViewContent` carries. Before you run catalog ads, compare the `content_ids` in Test Events with the IDs in your catalog.
- **Leads.** The five events are for the store. To report a form as a `Lead`, listen for [Duda's form event](doc:duda/troubleshoot/events-not-firing#send-an-action-to-another-tool)[^4] and call `fbq('track', 'Lead')` in place of the data layer line.

The announcement says the pixel must be "connected" and does not explain how.[^1] So test that the store finds yours, above all if you load it through Tag Manager.

---
title: Meta Ads on Webflow
summary: The native Meta Pixel field sends three store events and has an optional consent delay that blocks everything until your own banner grants consent.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/integrations/the-facebook-pixel
    quotes:
      - "Go to Site settings > Apps & Integrations > Meta Pixel."
      - "Paste only the numeric Pixel ID, not the full script."
      - "If you previously pasted the pixel base code into custom code, delete that code."
      - "With Ecommerce turned on, Viewed product, Added product to cart, and Purchased product events flow into Meta Events Manager without custom code."
      - "Browser tracking can also miss conversions when an ad blocker or a browser privacy setting stops the script."
      - "The Embed Meta Pixel help article doesn't document Conversions API support"
      - "Leave the Meta Pixel base code out of the snippet when your Pixel ID is already in site settings."
      - "The \"Delay for cookie consent\" toggle holds the pixel until a visitor accepts cookies, and you then need a banner to ask for consent."
      - "window.localStorage.setItem('fbGrantConsent', 'true');"
      - "Webflow's own tracking consent tools cover Analyze and Optimize and don't mention the Meta Pixel, so the toggle and this script are what hold the pixel back."
      - "a script inside the success block runs when the page loads, before the form is submitted"
      - "Select the Form block, open the Settings panel, and set the redirect to that page."
      - "Custom code requires a Core, Growth, Agency, or Freelancer Workspace, or an active Site plan."
      - "AddToCart, InitiateCheckout, and Purchase events on Webflow Ecommerce, sent with order value and currency (PixelFlow)"
      - "PixelFlow and Signal Beam send events from both browser and server and deduplicate them."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr
    quotes:
      - "You need to call revoke on every page."
---

Add the Pixel ID under **[[fact:webflow#integrations_path]] → Meta Pixel**. Paste only the number, not the script, then publish. Remove any pixel you pasted into custom code first,[^1] or events are sent twice.

## Events

With Webflow Ecommerce on, the field sends three events: product viewed, product added to cart and product purchased.[^1] It names no checkout-start event. They come from the browser, and Webflow documents no Conversions API connection for the field,[^1] so purchases can go missing when an ad blocker or browser privacy setting stops the script.[^1]

To fill both gaps, Webflow points to third-party Marketplace apps such as PixelFlow, which lists checkout-start events and sends from browser and server.[^1] If an app sends the browser events too, empty the native field or check that [events are deduplicated](doc:meta-ads/setup/deduplication).

## Leads

Do not put a script in the form's success message. It runs when the page loads, before anyone has submitted.[^1] Instead:

1. Create a thank-you page.
2. Select the **Form Block**, open the **Settings** panel and set the redirect to that page.[^1]
3. Add the event to that page's custom code, which [needs a paid plan](doc:webflow/setup/add-scripts). Leave out the base pixel code, because the native field already loads it.[^1]

```html
<script>
  window.addEventListener('load', function () {
    if (window.fbq) fbq('track', 'Lead');
  });
</script>
```

Keep the page out of menus and search results, or visits to it count as leads.

## Consent

**Delay for cookie consent** holds the pixel until the visitor accepts. Webflow does not supply the banner, and its own consent tools do not cover the pixel.[^1] If you turn the setting on and nothing on the page calls `fbq('consent', 'grant')`, the pixel stays silent.

Meta's hold applies page by page,[^2] so store the visitor's choice and repeat the grant on every page. Webflow's sample does this with `localStorage`, under `fbGrantConsent`.[^1] If you use a consent tool, configure it to make the same call. More on [what the hold does](doc:meta-ads/setup/consent).

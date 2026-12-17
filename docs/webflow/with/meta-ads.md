---
title: Meta Ads on Webflow
summary: The native Meta Pixel field sends three store events and has a consent delay that blocks everything until your own banner grants consent.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.webflow.com/hc/en-us/articles/33961406577171
---

Add the Pixel ID under **Site settings → Apps & Integrations → Meta Pixel**, then publish. Remove any pixel you pasted into custom code first, or every event is sent twice.

## Events

With Webflow Ecommerce enabled, Webflow sends product views, adds to cart and purchases. It documents no checkout-start event. These are browser events: the help page describes no Conversions API connection, so blocked browsers are lost unless you add server events another way.

For anything else, such as a lead, add the event call to the page's custom code. Leave out the base pixel code, because the integration already loads it:

```html
<script>
  window.addEventListener('load', function () {
    if (window.fbq) fbq('track', 'Lead');
  });
</script>
```

Custom code needs a paid plan. The Pixel ID field is separate.

## Consent

**Delay for cookie consent** holds the pixel until something on the page calls `fbq('consent', 'grant')`. Webflow does not supply the banner. If you turn the setting on without adding that call, the pixel never reports.

Store the visitor's choice and repeat the grant on every page. Webflow's sample code keeps it in `localStorage` under `fbGrantConsent`. If you use a consent tool, configure it to make the same call.

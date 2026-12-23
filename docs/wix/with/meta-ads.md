---
title: Meta Ads on Wix
summary: Use the Meta integration rather than pasted pixel code, and check which Wix events it can receive.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Tracking scripts for Google Analytics, Google Tag Manager, and Facebook and TikTok pixels don't work through custom code."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
    quotes:
      - "Only one marketing tag of each type is supported per Wix site."
      - "When the site owner changes the domain of a Wix site, the embedded marketing tags won’t load anymore."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "Marketing Tags: a tracking ID for a supported service, shown under Marketing Integrations."
      - "A free site answers 428 with NOT_A_PREMIUM_SITE."
      - "so upserting a new Meta Pixel ID replaces the old one"
      - "a visitor who accepts analytics and rejects advertising gets the ANALYTICS code and not the ADVERTISING code"
      - "When consent keeps the tag from loading, fbq and gtag are undefined, so the call checks first"
  - url: https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
    quotes:
      - "RemoveFromCart When a site visitor removes a product from the shopping cart. Google Analytics"
      - "ClickProduct When a site visitor clicks on a product. Google Analytics"
      - "CheckoutStep When a site visitor completes a checkout step. Google Analytics"
      - "The CompleteRegistration event doesn't take any parameters. Facebook Pixel"
      - "The Schedule event doesn't take any parameters. Facebook Pixel"
  - url: https://dev.wix.com/docs/overview/platform-overview/types-of-wix-sites
    quotes:
      - "Frontend code works through Wix's APIs rather than the DOM."
---

Connect the pixel by its ID under **Marketing Integrations** in the site dashboard.[^3] Wix's documentation says the Facebook pixel does not work through Custom Code.[^1]

## Limits

- A free site is refused.[^3]
- The site holds one pixel.[^2] Connecting another ID replaces it.[^3]
- Change the site's domain and the pixel stops loading until you reconnect it.[^2]
- It is advertising code. A visitor who accepts analytics but refuses advertising cookies loads Google Analytics and not the pixel,[^3] so expect the two to disagree.

## Events

The [Wix event list](doc:wix/reference/events) shows which events Meta can receive. `RemoveFromCart`, `ClickProduct` and `CheckoutStep` are listed for Google Analytics only. `CompleteRegistration` and `Schedule` take no parameters, so they cannot carry a value.[^4]

A conversion sent from a snippet in Custom Code should check that the pixel loaded:

```javascript
if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
```

Without the check, the call throws an error for everyone whose consent keeps the pixel from loading.[^3] In Wix Editor and Wix Studio, page code works through Wix's APIs and not the DOM,[^5] so call [`trackEvent()`](doc:wix/reference/events#send-an-event-yourself) there instead.

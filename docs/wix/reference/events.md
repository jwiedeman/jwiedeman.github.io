---
title: Analytics events
summary: The standard events Wix knows about, which connected tools can receive them, and how to send one yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
    quotes:
      - "AddPaymentInfo When a site visitor saves payment information. Google Analytics, Facebook Pixel"
      - "AddProductImpression When a site visitor views a product. Google Analytics"
      - "AddToCart When a site visitor adds a product to the shopping cart. Google Analytics, Facebook Pixel"
      - "CheckoutStep When a site visitor completes a checkout step. Google Analytics"
      - "ClickProduct When a site visitor clicks on a product. Google Analytics"
      - "The CompleteRegistration event doesn't take any parameters. Facebook Pixel"
      - "InitiateCheckout When a site visitor starts the checkout process. Google Analytics, Facebook Pixel"
      - "Lead When a site visitor subscribes to a newsletter or submits a contact form. Google Analytics, Facebook Pixel"
      - "Purchase When the customer successfully completes the checkout process. Google Analytics, Facebook Pixel"
      - "RemoveFromCart When a site visitor removes a product from the shopping cart. Google Analytics"
      - "The Schedule event doesn't take any parameters. Facebook Pixel"
      - "StartPayment When a site visitor starts the payment process. Google Analytics"
      - "ViewContent When a site visitor views a key page, for example the product page. Google Analytics, Facebook Pixel"
      - "This method will continue to work, but a newer version is available."
      - "This method only runs on published versions of a site."
      - "It can send events to Google Analytics, Facebook Pixel or analytics tools set up with the Google Tag Manager."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/analytics/track-event.md
    quotes:
      - "standard events aren't automatically forwarded to external analytics platforms. Call `trackEvent()` to report them to connected platforms."
      - "import { analytics } from '@wix/site';"
      - "analytics.trackEvent(\"Lead\");"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/about-analytics-events
    quotes:
      - "Wix doesn't automatically forward standard events to external analytics platforms."
      - "Wix business solutions, such as Wix Stores or Wix Events, trigger standard events automatically."
      - "some external analytics platforms require certain properties, such as eventCategory and eventAction"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/wix-stores/purchase
    quotes:
      - "Triggered when the Thank You page loads."
      - "orderId text Order ID. revenue text Total purchase amount. currency currency Purchase currency in ISO-4217 format. contents array All purchased products."
  - url: https://dev.wix.com/docs/develop-websites-sdk/get-started/tutorials/monitoring/tutorial-send-tracking-and-analytics-events.md
    quotes:
      - "import { window } from \"@wix/site-window\";"
      - "await window.trackEvent(\"CustomEvent\", {"
      - "When sending a custom event to Google Analytics, use these parameters"
      - "only works with premium sites"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/analytics/register-event-listener.md
    quotes:
      - "Registers an event handler that runs whenever an analytics event occurs on the site."
      - "analytics.registerEventListener((eventName, eventData) => console.log(eventName, eventData) );"
  - url: https://dev.wix.com/docs/develop-websites-sdk/code-your-site/best-practices/seo-best-practices
    quotes:
      - "Wix helps you track specific visitor events such as page views and purchases and report them to your integrated marketing tool."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/general/lead
    quotes:
      - "The Lead event is triggered when a form is submitted."
      - "formId string Form ID."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/general/page-view
    quotes:
      - "The PageView event is triggered whenever a site page is opened."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/wix-members/sign-up-or-login-tracking
    quotes:
      - "Sign up Success / Sign up Submit / Sign up Failure / Log in Success / Log in Submit / Log in Failure."
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "No access to Wix APIs"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/introduction.md
    quotes:
      - "To use the Site API, install the `@wix/site` package."
      - "Site developers using Wix Studio or Wix Editor can use the Site API"
  - url: https://dev.wix.com/docs/sdk/frontend-modules/window/track-event
    quotes:
      - "Deprecated. This method will continue to work, but a newer version is available."
      - "This method only runs on published versions of a site."
      - "remove the original import { window } from \"@wix/site-window\"; statement."
---

Wix apps such as Stores, Bookings and Events raise these events when a visitor acts.[^3] Code can send the same names, or its own, to the tools connected under Marketing Integrations. The last two columns show which tools Wix lists for each event. Tools set up through Google Tag Manager can receive them too.[^1]

| Event | Raised when a visitor | Google Analytics | Meta Pixel |
|---|---|---|---|
| `AddPaymentInfo` | saves payment information | Yes | Yes |
| `AddProductImpression` | sees a product | Yes | No |
| `AddToCart` | adds a product to the cart | Yes | Yes |
| `CheckoutStep` | completes a checkout step | Yes | No |
| `ClickProduct` | clicks a product | Yes | No |
| `CompleteRegistration` | finishes registering | No | Yes |
| `InitiateCheckout` | starts checkout | Yes | Yes |
| `Lead` | submits a contact form or subscribes | Yes | Yes |
| `Purchase` | completes checkout | Yes | Yes |
| `RemoveFromCart` | removes a product | Yes | No |
| `Schedule` | books an appointment | No | Yes |
| `StartPayment` | starts payment | Yes | No |
| `ViewContent` | views a key page such as a product | Yes | Yes |

`CompleteRegistration` and `Schedule` carry no parameters.[^1]

Some events are documented elsewhere and are missing from that list. `PageView` is raised each time a page opens.[^9] Sign-ups and logins to a members area raise an event whose `eventAction` is one of six texts, such as "Sign up Success" or "Log in Failure".[^10]

## Purchase and Lead

The Stores `Purchase` event is raised when the Thank You page loads, not when the payment clears. It carries `orderId`, `revenue`, `currency` and `contents`.[^4] An order whose buyer never reaches that page has no event, so compare the tool's total with the orders list before trusting it.

`Lead` is raised when a form is submitted and carries the `formId`,[^8] so one site-wide event can still tell forms apart.

## Send an event yourself

In a Wix Editor or Wix Studio site, install the `@wix/site` package first.[^12]

```javascript
import { analytics } from '@wix/site';

analytics.trackEvent('Lead');

analytics.trackEvent('CustomEvent', {
  eventCategory: 'Engagement',
  eventAction: 'Brochure download',
});
```

This is the current form.[^2] For Google Analytics, a custom event needs both `eventCategory` and `eventAction`.[^5] Two older forms are deprecated and still work: `wixWindowFrontend.trackEvent()`[^1] and `window.trackEvent()` from `@wix/site-window`.[^13] Wix's own tutorial still uses the second.[^5]

The older methods run only on the published site, not in preview.[^1][^13] A connected analytics tool needs a Premium plan.[^5] Custom code pasted in the dashboard has no access to any of these calls.[^11]

To see events as they happen, register a listener, which needs the same package:[^6]

```javascript
import { analytics } from '@wix/site';

analytics.registerEventListener((eventName, eventData) => {
  console.log(eventName, eventData);
});
```

## Are standard events forwarded automatically?

Wix's own pages disagree. The API reference says standard events do not reach outside platforms unless code calls `trackEvent()`.[^2][^3] Its SEO article says Wix reports events such as page views and purchases to the connected tool.[^7] Connect the tool, place a test order and look at what arrives before adding calls of your own. Sending an event that is already forwarded counts it twice.

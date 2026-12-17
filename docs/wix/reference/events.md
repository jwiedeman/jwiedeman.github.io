---
title: Analytics events
summary: The standard events Wix knows about, which connected tools can receive them, and how to send one yourself.
status: reviewed
checked: 2026-12-16
sources:
  - https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
  - https://dev.wix.com/docs/sdk/host-modules/site/analytics/track-event
  - https://dev.wix.com/docs/sdk/host-modules/site/events/about-analytics-events
  - https://dev.wix.com/docs/sdk/host-modules/site/events/wix-stores/purchase
  - https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/embedded-scripts/analyze-user-behavior-using-embedded-scripts
---

Wix apps such as Stores, Bookings and Events raise these events when a visitor acts. Site code can send the same names, or its own, to the tools connected under Marketing Integrations.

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

`CompleteRegistration` and `Schedule` carry no parameters.

## Purchase

The Stores `Purchase` event is raised when the Thank You page loads, not when the payment clears. It carries `orderId`, `revenue`, `currency` and `contents`. An order whose buyer never reaches that page has no event, so compare the tool's total with the orders list before trusting it.

## Send an event from site code

```javascript
import { analytics } from '@wix/site';

analytics.trackEvent('Lead');

analytics.trackEvent('CustomEvent', {
  eventCategory: 'Engagement',
  eventAction: 'Brochure download',
});
```

`wixWindowFrontend.trackEvent()` from Velo still works but is deprecated in favor of the version above. It runs only on the published site, not in preview. Dashboard custom code has no access to either one.

To see events as they happen, register a listener:

```javascript
import { analytics } from '@wix/site';

analytics.registerEventListener((eventName, eventData) => {
  console.log(eventName, eventData);
});
```

## Are standard events forwarded automatically?

Wix's own pages disagree. The developer reference says standard events are not passed to external platforms unless code calls `trackEvent()`. The help center describes the marketing integrations as reporting predefined events once connected. Connect the tool, place a test order and look at what arrives before adding calls of your own. Sending an event that is already forwarded counts it twice.

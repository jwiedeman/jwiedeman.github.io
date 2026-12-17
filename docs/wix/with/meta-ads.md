---
title: Meta Ads on Wix
summary: Use the Meta integration rather than pasted pixel code, and check which Wix events it can receive.
status: reviewed
checked: 2026-12-16
sources:
  - https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
  - https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
  - https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
  - https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
---

Connect the pixel under Marketing Integrations in the site dashboard. Wix's developer documentation says the Facebook pixel does not work through Custom Code.

## Limits

- The integration needs a Premium site and holds one pixel. Connecting another ID replaces it.
- The pixel is stored with the site's domain. Change the domain and it stops loading until you reconnect it.
- It is advertising code, so a visitor who accepts analytics but refuses advertising cookies loads Google Analytics and not the pixel. Expect the two to disagree.

## Events

The [Wix event list](doc:wix/reference/events) shows which events Meta can receive. `RemoveFromCart`, `ClickProduct` and checkout steps are not among them. `CompleteRegistration` and `Schedule` arrive with no parameters, so they cannot carry a value.

Custom conversions sent from your own code should check that the pixel loaded:

```javascript
if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
```

Without the check, the call throws an error for everyone who declined advertising cookies.

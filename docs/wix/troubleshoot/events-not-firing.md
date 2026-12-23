---
title: Events not firing
summary: "Work through the causes in order: free plan, wrong place, changed domain, consent, page changes without a reload, and events Wix raises but does not send."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "A free site answers 428 with NOT_A_PREMIUM_SITE."
      - "Marketing Tags: a tracking ID for a supported service, shown under Marketing Integrations."
      - "After a choice, each category loads only if the visitor accepted it"
      - "When consent keeps the tag from loading, fbq and gtag are undefined, so the call checks first"
      - "gets none of the non-essential code, whatever else they accepted"
      - "Default true: loaded once per visit, not on every page change."
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Tracking scripts for Google Analytics, Google Tag Manager, and Facebook and TikTok pixels don't work through custom code."
      - "Custom code doesn't take effect in the editor and only runs on the published site."
      - "No access to Wix APIs"
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
    quotes:
      - "When the site owner changes the domain of a Wix site, the embedded marketing tags won’t load anymore."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/consent-policy-manager/set-consent-policy
    quotes:
      - "Changes to the consent policy take affect after the page is refreshed."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/analytics/register-event-listener.md
    quotes:
      - "Registers an event handler that runs whenever an analytics event occurs on the site."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/about-analytics-events
    quotes:
      - "Wix doesn't automatically forward standard events to external analytics platforms."
      - "You can also register event handlers for debugging"
  - url: https://dev.wix.com/docs/velo/velo-only-apis/$w/wix-forms-v2/introduction.md
    quotes:
      - "`WixFormsV2` only works with new forms."
      - "runs a callback when a site visitor submits a Wix Form yet before the Wix Form is actually sent to the server."
      - "by looking at the forms and submissions page in a site dashboard, where there's a tab for each"
  - url: https://dev.wix.com/docs/velo/velo-only-apis/$w/wix-forms-v2/on-submit-success
    quotes:
      - "Runs a callback when a site visitor submits a Wix Form and it is successfully received by the server."
  - url: https://dev.wix.com/docs/velo/velo-only-apis/$w/wix-forms/introduction.md
    quotes:
      - "`WixForms` only works with old forms."
      - "when a site visitor submits a Wix Form yet before the Wix Form is actually sent to the server"
      - "when a site visitor submits a Wix Form and the form is *successfully* sent to the server"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/wix-stores/purchase
    quotes:
      - "Triggered when the Thank You page loads."
  - url: https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
    quotes:
      - "This method only runs on published versions of a site."
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/general/lead
    quotes:
      - "The Lead event is triggered when a form is submitted."
order: 2
---

Test on the published site at its real domain, in a private window. Neither custom code[^2] nor the older `trackEvent()`[^11] runs in preview.

## The tool loads nothing at all

Open the Network panel and filter by the tool's name. If there is no request, check in this order:

1. **The plan.** A free site cannot use Marketing Integrations. Wix answers `NOT_A_PREMIUM_SITE`.[^1]
2. **The place.** Google Analytics, Tag Manager, Meta and TikTok go under Marketing Integrations.[^1] Wix says they do not work as custom code.[^2]
3. **The domain.** After the site moves to another domain, every connected tag stops loading.[^3] Connect each one again.
4. **Consent.** Once a visitor has chosen, a tag loads only if its category was accepted. A visitor who refuses to share data with third parties gets no optional code at all, even in categories they accepted.[^1] A change of choice takes effect after the page is refreshed,[^4] so reload before you judge.
5. **The script itself.** A console error about a locked object means it hits [Wix's restrictions](doc:wix/setup/add-scripts#what-custom-code-cannot-do).

## Only the first page is recorded

A snippet set to load once runs once per visit.[^1] On a site that changes pages without reloading, a tag that acts only when its script runs then misses the rest. See [load once, or on every page](doc:wix/setup/add-scripts#load-once-or-on-every-page).

## Page views arrive but events do not

First find out whether Wix raised the event. Register a listener in site code, which runs on every analytics event.[^5] It needs the [`@wix/site` package](doc:wix/reference/events#send-an-event-yourself).

```javascript
import { analytics } from '@wix/site';

analytics.registerEventListener((name, data) => console.log(name, data));
```

- **Nothing is logged.** Wix has not raised it. For your own buttons, [send an event](doc:wix/reference/events#send-an-event-yourself).
- **It is logged but the tool does not get it.** Wix's API documentation says standard events are not forwarded unless code calls `trackEvent()`,[^6] though [another Wix page says otherwise](doc:wix/reference/events#are-standard-events-forwarded-automatically). Check too that the tool is [listed for that event](doc:wix/reference/events).

[Harmony sites](doc:wix#which-editor-a-site-uses) have no site code, and dashboard custom code cannot use Wix's APIs.[^2] On those, rely on what the integration sends or on an app.

## Form submissions are missing

Submitting a form raises `Lead`.[^12] To send something more specific, attach your code to the form. Wix has two generations of forms, each with its own code. The forms page in the dashboard shows which you have, on separate tabs.[^7]

| Form | Runs after the server has received it | Runs before it is sent |
|---|---|---|
| New | `onSubmitSuccess()` [^8] | `onSubmit()` [^7] |
| Old | `onWixFormSubmitted()` [^9] | `onWixFormSubmit()` [^9] |

Code written for one kind does nothing on the other.[^7][^9] Use the middle column, or you count submissions that failed. On old forms the two names differ only in the ending.

## Purchases are lower than orders

`Purchase` is raised when the Thank You page loads.[^10] A buyer who pays and never returns to that page is not counted. An app that sends orders from the server avoids this, as described under [Google Tag Manager on Wix](doc:wix/with/google-tag-manager#wixs-store-events-do-not-use-ga4s-names).

## Your own code throws an error

If consent keeps a tag from loading, `gtag` and `fbq` do not exist.[^1] In a Custom Code snippet, check first:

```javascript
if (typeof window.gtag === 'function') window.gtag('event', 'brochure_download');
```

## Events arrive twice

Look for the same ID in Marketing Integrations, in Custom Code and inside your Tag Manager container. Then look for a `trackEvent()` call that repeats an event the integration already sends.

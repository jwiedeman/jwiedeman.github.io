---
title: Events and metadata fields
summary: Every event type the Pendo Web SDK sends, with its internal name, plus frustration signals, event properties and the standard visitor and account fields.
status: proven
checked: 2026-12-22
sources:
  - url: https://web-sdk.pendo.io/events/browser-events
    quotes:
      - "click on any element, even elements that don't normally listen for clicks"
      - "focus on any focusable element that receives focus"
      - "change on any"
      - "submit on the"
      - "Pendo will avoid collecting the value attribute of any"
  - url: https://web-sdk.pendo.io/events/pendo-events
    quotes:
      - "Emitted every time that Pendo detects a url change"
      - "Emitted whenever a non-anonymous visitor id is used when initializing/updating a visitor or when the account id changes"
      - "Emitted whenever the metadata for a visitor changes"
      - "Emitted whenever the web SDK function pendo.track is called"
      - "guideSeen Emitted every time a Guide Step is presented"
      - "guideActivity Emitted every time a button within a Guide Step is clicked"
      - "guideTimeout Emitted after an attempt to display a Guide Step and the step doesn't show"
      - "guideNotSeen Emitted when a guide would have been seen but the visitor was in the control group for the guide"
      - "pollResponse Emitted when the visitor responds to an in-Guide poll question"
      - "guideSnoozed Emitted every time a Guide Step is snoozed"
      - "guideSnoozeCanceled Emitted when a guide that was previously snoozed is shown"
  - url: https://web-sdk.pendo.io/config/analytics
    quotes:
      - "Available event types include: identify, meta, load, click, focus, submit, change, track"
      - "the web SDK will only send guide and poll events"
  - url: https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
    quotes:
      - "Rage clicks. Multiple rapid interactions in a concentrated area. Also available for mobile apps with SDK version 3.10.0 and later"
      - "Error clicks. Interactions that immediately result in a JavaScript error"
      - "Dead clicks. Interactions that don't result in a visible response or page update"
      - "U-turns. A visitor navigates to a Page and returns to the previous Page within a short time"
      - "Details > Ignore Frustration"
      - "You can mark rage, error, or dead clicks as expected behavior for a Feature"
      - "For mobile apps, only rage clicks are available"
  - url: https://support.pendo.io/hc/en-us/articles/7710433678619-Event-properties
    quotes:
      - "Location data. Geographical context derived from the visitor's IP address, including country and state/region"
      - "including UTM"
      - "If it's turned off, these properties aren't collected"
      - "Visitor or account metadata that's been enabled as historical"
      - "Technical details about the visitor's browser, device, and operating system"
      - "These capture attributes from your application interface at the time of a click"
      - "Metadata shows the value in the last event processed by Pendo"
      - "Page event properties aren't included in Settings > Event properties, and they can't be used for filtering, segmentation, or reporting"
  - url: https://support.pendo.io/hc/en-us/articles/18031691072667-Troubleshoot-installation-for-a-Pendo-implementation-that-uses-the-install-script
    quotes:
      - "// Required if user is logged in"
      - "// email: // Recommended if using Pendo Listen, or NPS Email"
      - "// full_name: // Recommended if using Pendo Listen"
      - "// is_paying: // Recommended if using Pendo Listen"
      - "// monthly_value:// Recommended if using Pendo Listen"
      - "// planLevel: // Optional // planPrice: // Optional // creationDate: // Optional"
      - "as long as it's not one of the above reserved names"
  - url: https://web-sdk.pendo.io/versions
    quotes:
      - "Error clicks no longer count harmless browser ResizeObserver notices"
order: 1
---

## Browser events

The SDK records these by itself, with the path to the element and the page's URL:[^1]

| Name | Sent when |
|---|---|
| `click` | Any element is clicked, interactive or not |
| `focus` | A focusable element gets focus |
| `change` | A form field changes |
| `submit` | A form is submitted |

The value typed into an ordinary input is not collected.[^1]

## Pendo events

| Name | Sent when[^2] |
|---|---|
| `load` | The URL changes, by page load or inside a single-page app |
| `identify` | A real visitor ID is set, or the account ID changes |
| `meta` | Visitor or account metadata changes |
| `track` | Your code calls `pendo.track()` |

To switch off any Pendo or browser event, list it in `analytics.excludeEvents`. `excludeNonGuideAnalytics: true` drops all of them and keeps only guide and poll events.[^3]

## Guide events

| Name | Sent when[^2] |
|---|---|
| `guideSeen` | A step is shown |
| `guideAdvanced`, `guideDismissed`, `guideSnoozed` | The visitor moves on, closes it, or postpones it |
| `guideSnoozeCanceled` | A snoozed guide is shown again |
| `guideActivity` | A button in a step is clicked |
| `guideTimeout` | Pendo tried to show a step and it did not appear |
| `guideNotSeen` | The visitor was in the control group |
| `pollResponse` | A poll question is answered |

`guideTimeout` is the one to look for when a guide's element has moved.

## Frustration signals

| Signal | Meaning[^4] |
|---|---|
| Rage click | Rapid clicks in one small area; the only one for mobile, from SDK 3.10.0 |
| Error click | A click followed at once by a JavaScript error |
| Dead click | A click with no visible result |
| U-turn | Opening a Page and going straight back |

If a Feature triggers rage, error or dead clicks by design, silence them under **Details → Ignore Frustration**.[^4] Web SDK 2.356.0 (December 2026) stopped counting harmless `ResizeObserver` notices as error clicks, so that number may fall without any change in your app.[^7]

## Event properties

Every event carries device and browser, server name, country and region from the IP address, and session details such as UTM parameters. Without IP collection, the server name and location are missing. You can add your own to Track Events, and to a Feature's clicks through the Visual Design Studio. Properties added to Pages help only with tagging; you cannot report on them.[^5]

A property holds the value at the time of the event. Metadata holds the latest value.[^5] A report on last year's events by `role` therefore uses today's role, unless you record it as history or as a property.

## Visitor and account fields

These names are reserved for the meanings below. Any other field can be added.[^6]

| Object | Field | Status |
|---|---|---|
| `visitor` | `id` | Required for logged-in users |
| `visitor` | `email` | Recommended for Listen and NPS email |
| `visitor` | `full_name` | Recommended for Listen |
| `visitor` | `role` | Optional |
| `account` | `id` | Highly recommended |
| `account` | `is_paying`, `monthly_value` | Recommended for Listen |
| `account` | `name`, `planLevel`, `planPrice`, `creationDate` | Optional |

The rules for names and values are under [send metadata](doc:pendo/setup/user-id#send-metadata).

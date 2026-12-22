---
title: "Consent and privacy"
summary: "To set no cookies before consent, do not call init() until the visitor agrees. Starting opted out is not enough. Then choose what is stored in the browser and what is sent."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management
    quotes:
      - "Amplitude may create cookies as soon as the SDK initializes, regardless of the user's opt-out status."
      - "Amplitude doesn't currently have a default integration with any of these tools."
      - "For consent management, you can track events before cookie consent and initialize the SDK later"
      - "By default, Amplitude cookies expire after 365 days (1 year)."
      - "Marketing campaign cookies: AMP_MKTG_ with the first 10 characters"
      - "Amplitude creates a new device_id for that user every time they visit your site"
  - url: https://amplitude.com/docs/data/privacy-and-consent-implementation/consent-required
    quotes:
      - "Make amplitude.init(...) run from one place only."
      - "confirm that no Amplitude cookies are present before consent"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/identity-and-sessions
    quotes:
      - "in a first-party cookie named AMP_ followed by the first 10 characters of your API key"
      - "setOptOut(true) stops the SDK from tracking or uploading events for this browser."
      - "\"sessionStorage\" sessionStorage No No"
      - "No, and a reload creates a new device and session"
      - "Yes, until cookieOptions.expiration (365 days)"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
    quotes:
      - "Where the SDK persists device ID, user ID, session state, and opt-out. \"none\" keeps them in memory."
      - "While opt-out is true, the SDK drops every event."
      - "trackingOptions.language"
      - "Fetches autocapture and custom enrichment settings from your project during init()."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
    quotes:
      - "It saves events to a queue in localStorage, uploads them in batches"
      - "Pass any object that implements the Storage interface (isEnabled, get, getRaw, set, remove, reset), or an in-memory store to keep events out of persistent storage"
      - "With memory-only storage, events still queued when the page unloads are lost. Identity storage is separate."
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
  - url: https://amplitude.com/docs/data/privacy-and-consent-implementation/limited-anonymous-measurement
    quotes:
      - "always keep them in separate Amplitude projects"
      - "Qualifying for the CNIL exemption requires completing a formal self-certification process with CNIL."
  - url: https://amplitude.com/docs/data/privacy-and-consent-implementation/additional-considerations
    quotes:
      - "It doesn't affect how Amplitude processes data."
      - "Replay can capture a richer set of user interactions, so it often requires its own privacy review, masking rules, and consent treatment."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/verify-events
    quotes:
      - "Set trackingOptions.ipAddress to false to omit it."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "maskTextRegex masks text that matches your patterns, in addition to the SDK's built-in masking."
      - "pageUrlAllowlist and pageUrlExcludelist limit tracking by page URL. The exclude list wins."
  - url: https://amplitude.com/docs/get-started/create-a-new-account
    quotes:
      - "You can't change this setting after you create your org."
order: 5
---

Amplitude has no consent banner and no built-in connection to one. Your [cookie banner](doc:concepts/consent-and-privacy/cookie-consent) has to tell the SDK what to do.[^1] Google's Consent Mode has no effect on it.[^8]

## Wait for consent

The SDK may create its cookies as soon as `init()` runs, even for a visitor who is opted out.[^1] So `optOut: true` does not give you a page without cookies. Not calling `init()` does.

```javascript
// Before consent, do nothing, or queue calls:
amplitude.track("Pricing Viewed");

// In your consent tool's "accepted" callback:
amplitude.init("AMPLITUDE_API_KEY");
```

Not run against a live project. Queued calls are sent once `init()` runs.[^1] Whether you may send actions from before the consent is a legal question. Leave the queue out if you are unsure.

Call `init()` in one place only, or nobody can prove that consent controls it. To check, open the site in a fresh browser and confirm there are no `AMP_` cookies before you accept.[^2]

## When consent is withdrawn

Call `amplitude.setOptOut(true)`. The SDK drops every event from then on, and it remembers.[^4] The cookies stay until you delete them. Their names are `AMP_` and `AMP_MKTG_`, each followed by the first 10 characters of the API key. But the opt-out itself is stored in the first one,[^3] so if you delete it, your consent tool has to prevent the next `init()`.

## Choose what is stored

| `identityStorage` | Shared across subdomains | Kept |
|---|---|---|
| `cookie` (default) | Yes | 365 days |
| `localStorage` | No | Until cleared |
| `sessionStorage` | No | Until the tab closes |
| `none` | No | Until the page reloads, which makes a new device and session |

That is Amplitude's description.[^3] Safari is stricter: it deletes script-made cookies and localStorage after seven days without a visit in which the person interacts with the site.[^6]

With `none`, every page load of an ordinary site counts as a new visitor until the person logs in. It suits page-view totals and nothing finer.

`none` covers identity only. Events waiting to be sent still go into localStorage, and a separate option, `storageProvider`, moves that queue to memory. Events still waiting when the page closes are then lost.[^5]

If you measure without consent and with it, keep the two in separate projects. France's CNIL exemption for audience measurement is narrow, and Amplitude notes that it needs a formal self-certification.[^7] See [CNIL guidelines](doc:concepts/compliance/cnil-guidelines) and [tracking without consent](doc:concepts/consent-and-privacy/tracking-without-consent).

## Limit what is sent

- **IP address.** Set `trackingOptions: { ipAddress: false }`.[^9] You lose location, which is derived from it. `language` and `platform` have switches too.[^4]
- **Clicks.** If you turn on `elementInteractions`, use `maskTextRegex` to hide text and `pageUrlExcludelist` to skip whole pages.[^10]
- **Addresses.** Page events hold the full URL. Remove personal data from query strings, or strip it with a [plugin](doc:amplitude/setup/track-events#change-or-drop-an-event).
- **Session Replay.** Amplitude advises a separate review of its masking and of its consent.[^8]

Settings made in Amplitude can override these for automatic events. The [event reference](doc:amplitude/reference/events#remote-settings-win) shows how to stop that.

## Where data is stored

You choose the US or the EU when you create the organization, for good.[^11] An EU organization must also set `serverZone: "EU"`: see [install](doc:amplitude/setup/install).

To delete a person's data, see [data retention and deletion](doc:amplitude/admin/data-retention).

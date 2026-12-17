---
title: "Consent and privacy"
summary: "Segment collects from everyone until you stop it. Delay loading until the visitor agrees, or label events with consent categories on the Business plan."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/privacy/consent-management
  - https://www.twilio.com/docs/segment/privacy/consent-management/configure-consent-management
  - https://www.twilio.com/docs/segment/privacy/consent-management/consent-in-segment-connections
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/cookie-validity-update
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
  - https://www.twilio.com/docs/segment/guides/regional-segment
order: 7
---

The standard snippet sets cookies and sends data on the first page view. Nothing in it waits for a banner.

## Wait for consent (any plan)

Take `analytics.load(...)` out of the snippet and call it when the visitor agrees. Calls made before that are held in memory and sent afterwards, so you keep the first page view.

```js
// Your consent tool calls this function. The name is a placeholder.
onConsentGiven(() => analytics.load('YOUR_WRITE_KEY'));
```

To allow some tools only, list them:

```js
analytics.load('YOUR_WRITE_KEY', {
  integrations: { All: false, 'Segment.io': true, 'Google Analytics': true }
});
```

Leave out `'Segment.io': true` and nothing reaches Segment at all. `load` can run once per page view, so a visitor who withdraws consent needs a page reload.

This controls what the browser loads. Cloud-mode destinations run on Segment's servers, so also pass the same choice in each event's `integrations`, or use the method below.

## Consent categories (Business plan)

Under **Privacy → Consent Management** you create categories and assign destinations to them. Each event must then carry the visitor's choices:

```json
{
  "context": {
    "consent": {
      "categoryPreferences": { "Advertising": false, "Analytics": true }
    }
  }
}
```

Segment routes by it. Wrappers for OneTrust, TrustArc and Ketch add this for you on websites. With another tool you write your own.

Two defaults let data through:

- An event with **no consent object goes to every destination**. Server events are the usual gap.
- A destination **in no category receives everything**.

A destination in two categories needs both. For device-mode destinations with the OneTrust wrapper, turn on **Destination Filters** in the source's Analytics.js settings, or the choices are not applied to them.

## Store less

| Goal | How |
|---|---|
| No cookies or local storage | `disableClientPersistence: true` when loading. Each page then starts a new anonymous ID, which raises your bill |
| Shorter or stricter cookies | The `cookie` [load option](doc:segment/reference/load-options) |
| Do not record IP addresses | Pass `{ context: { ip: '0.0.0.0' } }` with every call. There is no global switch in the library |
| Hide personal data from colleagues | Leave **PII Access** off for their [role](doc:segment/admin/roles) |
| Store data in the EU | An EU workspace, Business plan only. The default is the United States |

To erase one person, see [Delete data](doc:segment/admin/delete-data).

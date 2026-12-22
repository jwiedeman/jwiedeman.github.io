---
title: "Consent and privacy"
summary: "Segment collects from everyone until you stop it. Delay loading until the visitor agrees, or label events with consent categories on the Business plan."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'requires you to call load explicitly before analytics.js initiates any network activity'
      - 'destinations loaded, enqueued events are flushed'
      - 'Analytics.js includes a Page call by default as the final line in the Analytics.js snippet'
      - 'You can only call .load on page load, or reload (refresh).'
      - 'if you add All: false to your Load call, you must also add Segment.io: true to the integrations object'
      - 'Segment sets 3 cookies in general'
  - url: https://github.com/segmentio/analytics-next/blob/master/packages/browser/src/core/analytics/index.ts
    quotes:
      - 'this.integrations = options?.integrations ?? {}'
      - 'const segmentEvent = this.eventFactory.track( name, data as EventProperties, opts, this.integrations, pageCtx )'
  - url: https://www.twilio.com/docs/segment/privacy/consent-management/configure-consent-management
    quotes:
      - 'FREE x TEAM x BUSINESS ✓'
      - 'select the Privacy tab and click Consent Management'
      - 'Only users with the Workspace Owner role are able to create, edit, and disable consent categories.'
      - 'Segment assumes all destinations without a mapping do not require user consent and will receive all events containing a consent object.'
      - 'a user must consent to all categories for data to flow to the destination'
      - 'For Analytics.js sources only : Navigate to your Analytics.js source. Select Settings > Analytics.js and enable Destination Filters.'
      - 'AWS S3 and Engage destinations do not enforce consent preferences.'
      - 'For support and troubleshooting, contact TrustArc'
      - 'For support and troubleshooting, contact Ketch'
      - 'Segment requires you to build your own wrapper or use any mechanism'
  - url: https://www.twilio.com/docs/segment/privacy/consent-management/consent-in-segment-connections
    quotes:
      - 'The consent object is a JSON object nestled inside of the context object'
      - 'The JSON keys in the consent object should represent the categoryId for each consent category.'
      - 'Events without the consent object continue to flow to destinations without consent enforcement.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/cookie-validity-update
    quotes:
      - 'disables automatic identity tracking across pages'
      - 'This can cause increased MTU usage'
      - 'passing in a cookie object to the load method'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
    quotes:
      - 'You must add this override to every Track call to explicitly override IP collection.'
      - '{ context: { ip: "0.0.0.0" }}'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/roles
    quotes:
      - 'When PII Access turns off, detected PII is masked'
      - 'All Workspace Owners have PII access by default.'
  - url: https://www.twilio.com/docs/segment/guides/regional-segment
    quotes:
      - 'FREE x TEAM x BUSINESS ✓'
      - 'By default, new workspaces use U.S. infrastructure'
      - 'Only EU workspaces store data exclusively in the EU.'
      - 'Integrations available in EU workspaces do not guarantee data residency'
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/actions-google-analytics-4-web
    quotes:
      - 'Refer to it as Google Analytics 4 Web in the Integrations object'
order: 7
---

The standard snippet loads the library, sets cookies and records a page view at once.[^1] Nothing in it waits for a banner.

## Wait for consent (any plan)

Take `analytics.load(...)` out of the snippet and call it when the visitor agrees. Until then there is no network activity. Calls made earlier are held and sent once `load` runs, so you keep the first page view.[^1]

```js
// Your consent tool calls this function. The name is a placeholder.
onConsentGiven(() => analytics.load('YOUR_WRITE_KEY'));
```

To allow some tools only, list them:

```js
analytics.load('YOUR_WRITE_KEY', {
  integrations: { All: false, 'Segment.io': true, 'Google Analytics 4 Web': true }
});
```

Use the name given on each destination's page; this one is the browser version of GA4.[^9] With `All: false` you must include `'Segment.io': true`, or events do not get through Segment to the tools you allowed. `load` works once per page load, so a visitor who withdraws consent needs a page reload.[^1]

The library also copies this list into every event it sends, according to its source code, so Segment's servers see the same choice for cloud-mode destinations.[^2] Server events know nothing about it. Pass the choice in their own `integrations`, or use the method below.

## Consent categories (Business plan)

A workspace owner opens **Privacy → Consent Management**, creates categories and assigns destinations to them.[^3] Each event must then carry the visitor's choices, keyed by category ID:[^4]

```json
{
  "context": {
    "consent": {
      "categoryPreferences": { "Advertising": false, "Analytics": true }
    }
  }
}
```

Segment lists website integrations for OneTrust, TrustArc and Ketch. With another tool you write your own wrapper.[^3]

Three gaps let data through:

- An event with **no consent object is sent on without any check**.[^4] Server events are the usual gap.
- A destination **in no category receives everything**.[^3]
- **Amazon S3 and Engage** destinations ignore consent preferences.[^3]

A destination in two categories needs consent for both. For a website source, also turn on **Destination Filters** under the source's **Settings → Analytics.js**. Segment requires it if you have device-mode destinations.[^3]

## Store less

| Goal | How |
|---|---|
| No cookies or local storage | `disableClientPersistence: true` when loading. Segment then cannot follow a visitor from page to page, which can raise your bill[^5] |
| Shorter or stricter cookies | The `cookie` [load option](doc:segment/reference/load-options)[^5] |
| Do not record IP addresses | Pass `{ context: { ip: '0.0.0.0' } }` with every call[^6] |
| Hide personal data from colleagues | Leave **PII Access** off for their [role](doc:segment/admin/roles). Workspace owners always have it[^7] |
| Store data in the EU | An EU workspace, Business plan only. The default is the United States. The tools you connect may still store their copy elsewhere[^8] |

To erase one person, see [Delete data](doc:segment/admin/delete-data).

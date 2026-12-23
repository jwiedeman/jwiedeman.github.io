---
title: Web SDK and XDM
summary: How the Edge Network turns a Web SDK event into an Analytics hit, from xdm and data object fields to the payloads it counts as page views, links or nothing.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
    quotes:
      - 'The Edge Network forwards the appropriate information to the desired products.'
      - 'When a datastream forwards data to Adobe Analytics, they are translated into a format that Adobe Analytics can handle.'
      - 'you can add the [Adobe Analytics ExperienceEvent schema field group]'
      - 'a.x.animal.species // Raven'
      - 'a.x.array.0 // v0'
      - 'The maximum size for a given context data variable payload (including keys and values) is 32 KB.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
    quotes:
      - 'Adobe Experience Platform only contains the [`sendEvent`]'
      - '| `xdm.eventType = web.webpagedetails.pageViews` | considers payload a **page view** |'
      - 'considers payload a **link event** <br/>Also sets `xdm.web.webPageDetails.name` and `xdm.web.webPageDetails.URL` to `null`'
      - 'drops the payload and ignores the data'
      - '`data.__adobe.analytics.linkType` and (`data.__adobe.analytics.linkName` or `data.__adobe.analytics.linkURL`)'
      - 'XDM field names in the payload are case-sensitive'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md
    quotes:
      - 'without conforming to an XDM schema'
      - 'Recognized data object fields are then mapped and overwrite any previously set values when they map to the same Analytics variable.'
      - 'it replaces the entire set of events that would otherwise be derived from XDM'
      - 'Adobe cannot guarantee which field takes priority.'
      - 'Valid values include `o` (Custom links), `d` (Download links), and `e` (Exit links).'
      - 'implementation variable, following similar formatting'
      - 'use [Datastream mapping]'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/xdm-var-mapping.md
    quotes:
      - 'Adobe recommends instead using the `data` object to send data directly to Adobe Analytics without conforming to a schema'
      - 'are sent to Adobe Analytics as context data with the prefix `a.x.`'
      - 'Valid values include `other` (Custom links), `download` (Download links), and `exit` (Exit links).'
      - '| `xdm.commerce.order.purchaseID` | Sets the [purchaseID]'
      - '| `xdm.commerce.purchases.value` | Increments the [Orders]'
      - 'Helps determine the [Revenue]'
      - 'Helps determine the [Units]'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/web-sdk-javascript-library.md
    quotes:
      - 'Use the `data` object instead of the `xdm` object to send data to Adobe.'
      - 'CJA does not have a concept of props or eVars; they are treated as any other schema field.'
      - 'can make it more difficult to use other platform services'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
    quotes:
      - 'Instead of `doPlugins`, the Web SDK uses `onBeforeEventSend` with similar functionality.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
    quotes:
      - 'the Web SDK automatically reads the ECID from the AMCV cookie'
      - 'it defaults to `true`'
      - 'must be configured with the same [`orgId`]'
      - 'The Web SDK sets a new `kndctr_` identity cookie with the same ECID.'
      - 'Do not load the Visitor ID Service and the Web SDK on the same page at the same time'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
    quotes:
      - 'A4T calls are sent as separate hits'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - 'The value that you use for `trackingServerSecure` (or `edgeDomain`) depends on how your organization sends data to Adobe'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/plugins/getpreviousvalue.md
    quotes:
      - 'Locate and install the **[!UICONTROL Common Web SDK Plugins]** extension.'
order: 3
---

The Web SDK (`alloy.js`) sends an event to Adobe's Edge Network. A **datastream** with the Adobe Analytics service then turns the event into an Analytics hit.[^1] How it translates is decided by three parts of the payload.

## The three ways to send a value

| Part of the payload | Looks like | Use it when |
|---|---|---|
| `xdm` object | `xdm._experience.analytics.customDimensions.eVars.eVar1` | You built a schema with Adobe's Analytics ExperienceEvent field group,[^1] or you use standard XDM fields such as `xdm.commerce` and `xdm.productListItems` |
| `data` object | `data.__adobe.analytics.eVar1` (shorthand `v1`) | You are moving from AppMeasurement, or plan to use Customer Journey Analytics later. The fields take AppMeasurement's names and need no schema[^3][^4] |
| Anything else | Your own fields, such as `xdm.page.section` | You have your own schema. Unmapped fields reach Analytics as context data[^4] |

All three can appear in one event. The `data` object wins when both set the same variable, and it replaces rather than merges: if `data.__adobe.analytics.events` is present, every event derived from XDM is discarded. Do not send a full field name and its shorthand together (`eVar1` and `v1`); Adobe does not guarantee which wins.[^3]

Unmapped fields arrive with the prefix `a.x.`, flattened by path: `xdm.animal.species` becomes `a.x.animal.species`, and array items get their index, as in `a.x.array.0`. The context data payload is limited to 32 KB.[^1] Map these keys to props and eVars with [processing rules](doc:adobe-analytics/setup/processing-rules).

## Page view, link or nothing

There is only one command, `sendEvent`. Analytics decides what the event is:[^2]

| Payload contains | Counted as |
|---|---|
| `web.webPageDetails.name` or `.URL`, and no `web.webInteraction.type` | Page view |
| `eventType: "web.webpagedetails.pageViews"` | Page view |
| `web.webInteraction.type` plus a link or page name or URL | Link. Page name and URL are cleared from the hit |
| No page name, no page URL and no link type | Dropped. Nothing is recorded |

With the `data` object the same logic uses `pageName` or `pageURL` against `linkType` plus `linkName` or `linkURL`. The "dropped" row causes many silent losses: an event that carries only an eVar or a success event, without page details or a link type, never reaches reports.[^2] Events for Adobe Target and other decisioning products follow separate rules, listed in the same Adobe document.

Link types are `other`, `download` and `exit` in XDM,[^4] and `o`, `d` and `e` in the `data` object.[^3] Field names are case-sensitive.[^2] See [link tracking](doc:adobe-analytics/setup/link-tracking).

## A purchase in both styles

Not run against a real datastream; field names follow Adobe's mapping tables.[^4][^3]

```js
// XDM
alloy("sendEvent", {
  xdm: {
    web: { webPageDetails: { name: "Order confirmation" } },
    commerce: { purchases: { value: 1 }, order: { purchaseID: "ORDER12345" } },
    productListItems: [
      { SKU: "SKU-1", quantity: 2, priceTotal: 39.98 }
    ]
  }
});

// data object, AppMeasurement syntax
alloy("sendEvent", {
  data: { __adobe: { analytics: {
    pageName: "Order confirmation",
    events: "purchase",
    purchaseID: "ORDER12345",
    products: ";SKU-1;2;39.98"
  }}}
});
```

## Moving from AppMeasurement

Adobe documents a staged path. Replace the Analytics extension with the Web SDK extension (or `AppMeasurement.js` with `alloy.js`), and send the same values in the `data` object. You can put off XDM until you need Experience Platform or Customer Journey Analytics.[^5]

Things that change in the move:

- `doPlugins` is replaced by the `onBeforeEventSend` callback.[^6] Many plugins are available in the **Common Web SDK Plugins** tag extension;[^10] see [plugins](doc:adobe-analytics/setup/plugins).
- The visitor ID moves from the `AMCV_` cookie to `kndctr_…_identity`. With `idMigrationEnabled` (on by default), the Web SDK reads the existing ECID, so visitors are not counted twice. Use the same organization ID and domain as before, and do not run both libraries on one page.[^7] See [identity and cookies](doc:adobe-analytics/setup/identity).
- A4T (Analytics for Target) data arrives as separate hits.[^8]
- The tracking server becomes the **edge domain** (`edgeDomain`).[^9]

If the data will later feed Customer Journey Analytics, avoid building on the Analytics field group. Props and eVars have no special meaning there, and Adobe warns that the group makes other Platform services harder to use.[^5] Send Analytics values in the `data` object instead,[^4] and map them to your own schema in the datastream when you are ready.[^3]

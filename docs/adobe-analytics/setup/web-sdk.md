---
title: Web SDK and XDM
summary: How a Web SDK event becomes an Analytics hit. Use the xdm object, the data object or both, know which payloads count as page views, links or nothing, and map everything else from context data.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/xdm-var-mapping.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/web-sdk-javascript-library.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/functions/doplugins.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
order: 3
---

The Web SDK (`alloy.js`) does not know about props or eVars. It sends an event to Adobe's Edge Network; a **datastream** with the Adobe Analytics service turns the event into an Analytics hit for the report suites you list. How it translates is decided by three parts of the payload.

## The three ways to send a value

| Part of the payload | Looks like | Use it when |
|---|---|---|
| `xdm` object | `xdm._experience.analytics.customDimensions.eVars.eVar1` | You built a schema with Adobe's Analytics ExperienceEvent field group, or you use standard XDM fields such as `xdm.commerce` and `xdm.productListItems` |
| `data` object | `data.__adobe.analytics.eVar1` (shorthand `v1`) | You are moving from AppMeasurement. The fields take AppMeasurement's names and string formats and need no schema |
| Anything else | Your own fields, such as `xdm.page.section` | You want a clean schema for Customer Journey Analytics. Unmapped fields reach Analytics as context data |

All three can appear in one event. The `data` object wins when both set the same variable, and it replaces the whole set rather than merging: if `data.__adobe.analytics.events` is present, every event derived from XDM is discarded. Do not mix a full field name and its shorthand (`eVar1` and `v1`); Adobe does not say which wins.

Fields that do not map automatically arrive as context data with the prefix `a.x.`, flattened by path: `xdm.animal.species` becomes `a.x.animal.species`, and array items get their index, as in `a.x.array.0`. Map them to props and eVars with [processing rules](doc:adobe-analytics/setup/processing-rules). The total context data payload is capped at 32 KB per event.

## Page view, link or nothing

There is only one command, `sendEvent`. Analytics decides what the event is:

| Payload contains | Counted as |
|---|---|
| `web.webPageDetails.name` or `.URL`, and no `web.webInteraction.type` | Page view |
| `eventType: "web.webpagedetails.pageViews"` | Page view |
| `web.webInteraction.type` plus a name or URL | Link. Page name and URL are cleared from the hit |
| None of these | Dropped. Nothing is recorded |

With the `data` object the same logic uses `pageName` or `pageURL` against `linkType` plus `linkName` or `linkURL`. The "dropped" row causes many silent losses: an event that only carries an eVar or an event, without page details or a link type, never reaches reports.

Link types are `other`, `download` and `exit` in XDM, and `o`, `d` and `e` in the data object. See [link tracking](doc:adobe-analytics/setup/link-tracking).

## A purchase in both styles

Not run against a real datastream; field names follow Adobe's mapping tables.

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

Adobe documents a staged path. Replace the Analytics extension with the Web SDK extension (or `AppMeasurement.js` with `alloy.js`), and send the same values in the `data` object so reports keep working. Build a proper XDM schema later, when Experience Platform or Customer Journey Analytics needs one.

Things that change in the move:

- `doPlugins` is replaced by the `onBeforeEventSend` callback, which can edit every event before it leaves. Most common plugins are available in the **Common Web SDK Plugins** tag extension.
- The visitor ID moves from the `AMCV_` cookie to `kndctr_…_identity`. With `idMigrationEnabled` (on by default), the Web SDK reads the existing ECID from `AMCV_` so visitors are not counted twice. See [identity and cookies](doc:adobe-analytics/setup/identity).
- A4T (Analytics for Target) data arrives as separate hits instead of riding on the page view.
- The tracking server becomes the **edge domain** (`edgeDomain`). A first-party collection domain can be reused.

Adobe advises against using the Analytics field group in a schema that will later feed Customer Journey Analytics, where props and eVars mean nothing. A schema of your own, mapped to Analytics through context data or datastream mapping, carries over unchanged.

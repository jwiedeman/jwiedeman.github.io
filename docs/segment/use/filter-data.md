---
title: "Filter data"
summary: "Six ways to stop events reaching a tool, which plans have them, and what each one does not catch."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/guides/filtering-data
  - https://www.twilio.com/docs/segment/connections/destinations/destination-filters
  - https://www.twilio.com/docs/segment/guides/ignore-bots
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/middleware
order: 1
---

| Method | Where | Plan | Stops |
|---|---|---|---|
| Source middleware | Your code | Any | The event, before it leaves the browser |
| `integrations` object | Your code | Any | An event reaching named destinations |
| Schema event filter | Source → **Schema** | Business | An event everywhere, warehouses included. It is not stored |
| Schema integration filter | Source → **Schema** | Business | An event reaching chosen destinations. Warehouses still get it |
| Destination filter | Destination → **Filters** | Business | Events or single fields, by rule |
| [Protocols](doc:segment/use/protocols) blocking | Source → **Settings → Schema Configuration** | Business add-on | Anything not in the tracking plan |

On the free and Team plans you filter in code. These filters cannot undo a mistake: a blocked event is not kept for later unless you forwarded it somewhere.

## Which to use

- **Personal data going to the wrong tool.** Stop sending it at the source. Filters are a second line of defense.
- **One noisy event you cannot remove from the code yet.** Schema event filter. It can take up to six hours to reach every destination.
- **A tool should only receive purchases.** Destination filter, or the mapping's own trigger.
- **Staff traffic or bots.** Segment has no bot filter. Bots are billed as people unless you stop them in your code.

## What they miss

- Filters do not apply to a device-mode tool's own automatic collection. If it records page views by itself, it still does.
- Destination filters work on device-mode only after you turn them on under **Settings → Analytics.js** in the source. They never apply to warehouses.
- An `integrations` value set in code overrides a schema integration filter. If turning a destination off has no effect, look for its name in your code.

## Drop events in the browser

```js
analytics.addSourceMiddleware(({ payload, next }) => {
  if (location.hostname === 'staging.example.com') return; // dropped
  next(payload);
});
```

Not calling `next` drops the event. The sample was not run; test yours before relying on it.

---
title: 'Filter data'
summary: 'Eight ways to stop events or fields reaching a tool, which plans have them, and what each one does not catch.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/guides/filtering-data
    quotes:
      - 'The Integrations object is available to all customers, regardless of Segment plan.'
      - 'Change this to ''All'': false to block data from all downstream destinations, except data warehouses'
      - 'Integration filters won''t override values in the integrations object.'
      - 'Events filtered out of individual destinations using this method still arrive in your data warehouse(s).'
      - 'Schema integration filters are available only on Business Tier workspaces.'
      - 'Schema event filters let you discard and permanently remove Page, Screen, and Track events from event-based sources.'
      - 'By default, data from blocked events and properties isn''t recoverable.'
      - 'In rare cases, it can take up to 6 hours for an event to stop arriving in all destinations.'
      - 'This feature is available only if the source isn''t connected to a tracking plan and the workspace is on a Business Tier plan.'
      - 'Warehouse Selective Sync is available only to Business Tier customers, and you must be a workspace owner to change Selective Sync settings.'
      - 'Warehouse Selective Sync lets you stop sending specific data to specific warehouses.'
      - 'By default, blocked events are permanently discarded: they don''t flow to destinations and can''t be replayed'
  - url: https://www.twilio.com/docs/segment/connections/destinations/destination-filters
    quotes:
      - 'Destination filters are only available to Business Tier customers.'
      - 'You can conditionally filter out event properties, traits, and fields, or even filter out the event itself.'
      - 'Click on the Filters tab of your destination.'
      - 'Destination filters don''t filter on native events that the destination SDK collects.'
      - 'navigate to Settings > Analytics.js and turn the toggle on for Destination Filters'
      - 'You can''t apply destination filters to Warehouses or S3 destinations.'
      - '(For iOS and Android mobile device-mode) Destination filters aren''t supported.'
      - 'Segment''s Swift, Kotlin and React Native libraries do support device-mode destination filters.'
      - 'you''ll still need to add the Destination Filters plugin to your application'
  - url: https://www.twilio.com/docs/segment/guides/ignore-bots
    quotes:
      - 'Segment doesn''t offer an out-of-the-box solution to filter or ignore bot traffic.'
      - 'bot traffic will still make it to Segment, affecting your MTU count'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/middleware
    quotes:
      - 'If the middleware provided does not call this function, the event is dropped on the client and is not delivered to Segment or any destinations.'
      - 'Source and destination middlewares are available on the Analytics.js snippet version 4.12.0 and later.'
  - url: https://www.twilio.com/docs/segment/protocols
    quotes:
      - 'Protocols is a premium add-on feature available to Business Tier customers'
  - url: https://www.twilio.com/docs/segment/connections/sources/schema
    quotes:
      - 'Blocked traits are not omitted from calls to device-mode Destinations.'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Segment watches for data that matches the conditions you define for the subscription (called triggers).'
  - url: https://www.twilio.com/docs/segment/privacy/data-controls
    quotes:
      - 'The controls are available to all customers, across all plan types.'
      - 'blocks the properties from entering Segment, but does not block the rest of the event data from flowing through'
      - 'This does not support blocking to device-mode destinations.'
      - 'If you block Segment data at the source level using these controls, the data does not enter Segment and we can not Replay it.'
      - 'Only fields added to the Data Inventory are blocked by a Privacy Control.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/roles
    quotes:
      - 'The Privacy Portal is only accessible by Workspace owners.'
order: 1
---

| Method | Where | Plan | Stops |
|---|---|---|---|
| Source middleware[^4] | Your code | Any | The event, before it leaves the browser |
| `integrations` object[^1] | Your code | Any | An event reaching named destinations |
| Privacy controls[^8] | **Privacy** portal, owners only[^9] | Any | Fields you have classed as sensitive. The rest of the event goes through |
| Schema event filter[^1] | Source → **Schema** | Business | An event everywhere, warehouses included. It is not stored |
| Schema integration filter[^1] | Source → **Schema** | Business | An event reaching chosen destinations. Warehouses still get it |
| Destination filter[^2] | Destination → **Filters** | Business | Events or single fields, by rule |
| [Protocols](doc:segment/use/protocols) blocking[^5] | Source → **Settings → Schema Configuration** | Business add-on | Anything not in the tracking plan |
| Selective Sync[^1] | The warehouse's settings, owners only | Business | Chosen events or properties reaching one warehouse |

On the Free and Team plans you filter whole events in code; only the privacy controls work from the app. A blocked event is not kept for later unless you forwarded it to another source.[^1]

## Which to use

- **Personal data going to the wrong tool.** Stop sending it at the source. Privacy controls are the backstop: they keep a field out of Segment altogether, but only once it is listed in the Data Inventory, and they do not cover device-mode destinations.[^8]
- **One noisy event you cannot remove from the code yet.** Schema event filter. In rare cases it takes up to six hours to reach every destination. It is only offered while no tracking plan is connected to the source; with a plan, use Protocols.[^1]
- **A tool should only receive purchases.** Destination filter, or the trigger on an Actions destination's own mapping.[^7]
- **Staff traffic or bots.** Segment has no bot filter, and bots count toward your billed users unless you stop them in your code.[^3]

## What they miss

- Filters do not apply to a device-mode tool's own automatic collection.[^2] If it records page views by itself, it still does.
- Traits you block on the Schema page still reach device-mode destinations.[^6]
- Destination filters work on device-mode web destinations only after you turn them on under **Settings → Analytics.js** in the source. In mobile device-mode, the Swift, Kotlin and React Native libraries need a source setting and a plugin, and the older iOS and Android libraries do not support them. They never apply to warehouses or S3.[^2]
- `All: false` in the `integrations` object does not stop warehouses, which have their own syntax.[^1]
- An `integrations` value set in code overrides a schema integration filter.[^1] If turning a destination off has no effect, look for its name in your code.

## Drop events in the browser

```js
analytics.addSourceMiddleware(({ payload, next }) => {
  if (location.hostname === 'staging.example.com') return; // dropped
  next(payload);
});
```

Not calling `next` drops the event. This needs snippet version 4.12.0 or later.[^4] The sample was not run; test yours before relying on it.

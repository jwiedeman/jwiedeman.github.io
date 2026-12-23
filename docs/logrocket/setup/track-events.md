---
title: Track events
summary: LogRocket.track('Name', {properties}) marks actions for filters, funnels and conditional recording; property names stay under 100 characters and a session holds up to 2,000 properties.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/reference/track
    quotes:
      - 'You can then search for sessions containing these events using a Custom Event filter'
      - 'Properties may be of type boolean, integer, float, or string. Arrays of primitives (boolean, integer, float, or string) are also supported.'
      - 'Property names must be under 100 characters.'
      - 'A maximum of 2000 properties may be uploaded per session. Properties over this limit will not be recorded.'
      - 'The ''revenue'' property is a special property that you can use to pass data into our funnels.'
  - url: https://docs.logrocket.com/docs/introduction
    quotes:
      - 'LogRocket autocaptures and tracks every event, page, and action without additional instrumentation.'
  - url: https://docs.logrocket.com/docs/conditional-recording
    quotes:
      - 'Capture sessions based on a specific custom event you set in your code.'
  - url: https://docs.logrocket.com/reference/console
    quotes:
      - 'If you''d like to log data but not have it appear in the browser console while developing, you can call any of these methods'
      - 'LogRocket.log('
  - url: https://docs.logrocket.com/reference/capture-exception
    quotes:
      - 'Use captureException() to manually report an Error caught by your code.'
      - 'The values contained in the tags and extra objects must be scalar values'
      - 'Tags and extra data will appear with the error in the Issues view'
      - 'The following tag keys will be omitted from the Custom Tags section'
  - url: https://docs.logrocket.com/reference/capture-message
    quotes:
      - 'This message will be treated as an error within LogRocket.'
      - 'Aggregated console errors do not include stack traces.'
      - 'surfaced as an error in LogRocket'
      - 'optional (default - false)'
  - url: https://docs.logrocket.com/docs/google-tag-manager
    quotes:
      - 'wrap dataLayer.push() using an approach like this in a Custom HTML tag that is loaded after LogRocket with Initialization - All Pages'
      - 'typeof window.LogRocket.track !== "function"'
      - 'payload.event === "page_view"'
      - 'typeof value === "object"'
      - 'LogRocket does not accept nested objects, so preserve them'
      - 'We recommend Window Loaded, but you can also use Page View.'
      - 'Capture events that were pushed before this tag ran.'
order: 5
---

LogRocket records clicks, pages and other actions without code.[^2] Add custom events for business actions you want to search, chart or use as funnel steps.

```js
LogRocket.track('PurchaseComplete', {
  revenue: 42.99,
  productCategory: 'Clothing',
  couponApplied: true,
  customerSegments: ['aef34b', '97cb20']
});
```

The sample follows LogRocket's reference and was not run against a live project. The rules for properties:[^1]

| Rule | Limit |
|---|---|
| Types | Boolean, integer, float, string, or arrays of those |
| Name | Under 100 characters |
| Per session | 2,000; more are not recorded |

A property named `revenue` is special: its value can be used in funnels.[^1] Events can also drive [Conditional Recording](doc:logrocket/reference/limits#conditional-recording), so that a session is kept only if a given event happens.[^3]

## Logs and errors

- `LogRocket.log(...)` and its siblings write to the session's log without showing in the browser console.[^4]
- `LogRocket.captureException(error, { tags, extra })` reports an error you caught. It appears under Issues. Tag and extra values must be scalars, and reserved tag keys such as `release`, `url` and `user` are left out.[^5]
- `LogRocket.captureMessage(text, { tags, extra })` reports a message as an error.[^6]
- `console.error` calls are not counted as errors unless you set `console.shouldAggregateConsoleErrors: true`, and then they come without stack traces.[^6]

## From Google Tag Manager

LogRocket publishes a Custom HTML tag that wraps `dataLayer.push` and copies each event to `LogRocket.track`. It skips `page_view` and GTM's own `gtm.` events, and turns objects and arrays into JSON strings.[^7]

Mind the order. The tag is meant to fire on **Initialization - All Pages**, after LogRocket, while the same page recommends loading LogRocket on **Window Loaded**, which comes later. The code drops an event if LogRocket is not there yet.[^7] It does go back over earlier pushes, but only once, when the tag runs. So make the LogRocket tag run first, for example as the setup tag in a [tag sequence](doc:google-tag-manager/use/tags), and check that early events arrive. We have not tested this.

Review what your data layer carries before you turn this on. Almost every key pushed with an event becomes an event property, customer details included.

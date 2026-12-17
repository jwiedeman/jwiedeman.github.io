---
title: Track events
summary: LogRocket.track('Name', {properties}) marks actions for filters, funnels and conditional recording; property names stay under 100 characters and a session holds up to 2,000 properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/reference/track
  - https://docs.logrocket.com/reference/console
  - https://docs.logrocket.com/reference/capture-exception
  - https://docs.logrocket.com/reference/capture-message
  - https://docs.logrocket.com/docs/google-tag-manager
  - https://docs.logrocket.com/docs/conditional-recording
order: 5
---

Clicks, page views, network calls and errors are recorded without code. Add custom events for business actions you want to search, chart or use as funnel steps.

```js
LogRocket.track('PurchaseComplete', {
  revenue: 42.99,
  productCategory: 'Clothing',
  couponApplied: true,
  customerSegments: ['aef34b', '97cb20']
});
```

The sample follows LogRocket's reference and was not run against a live project.

| Rule | Limit |
|---|---|
| Property types | Boolean, integer, float, string, or arrays of those |
| Property name | Under 100 characters |
| Properties per session | 2,000; more are dropped |

A property named `revenue` is special: funnels can sum it.

Events also drive [Conditional Recording](doc:logrocket/reference/limits#conditional-recording), so a session can be kept only if a given event happens.

## Logs and errors

- `LogRocket.log(...)`, `.info`, `.warn`, `.error`, `.debug` write to the session's console without showing in the browser console.
- `LogRocket.captureException(error, { tags, extra })` and `LogRocket.captureMessage(text, { tags, extra })` report errors that appear under Issues. Tag and extra values must be scalars, and keys such as `release`, `url` and `user` are reserved. Upload source maps so stack traces are readable.

## From Google Tag Manager

LogRocket publishes a Custom HTML tag that wraps `dataLayer.push` so GTM events are copied to `LogRocket.track`. Fire it on **Initialization - All Pages**, after the LogRocket tag. Review what your data layer carries first; every pushed value becomes an event property.

---
title: Track events
summary: Use woopra.track with a lowercase event name and properties, add campaign data with utm or woo tags, and tag buttons with data-woopra attributes when click tracking is on.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/woopratrack
  - https://docs.woopra.com/reference/woopraconfig
  - https://docs.woopra.com/docs/custom-actions-and-visitor-data
  - https://docs.woopra.com/docs/conventional-fields
  - https://docs.woopra.com/docs/campaign-tracking
  - https://docs.woopra.com/docs/estimating-total-event-count
order: 3
---

```js
woopra.track('signup', {
  plan: 'team',
  trial_days: 14
});
```

Event names and property names should be lowercase, with underscores instead of spaces. You can give events friendlier labels later in the **schema** without changing the data.

The third argument can be a callback, or an object with `onSuccess`, `onError`, `onBeforeSend` and other options. `queue: true` sends the event with `navigator.sendBeacon` when the page is left, which suits clicks that navigate away.

## What counts as an event

Every tracked action, every page view, and also every change to a user property or segment membership. A login that updates five properties can show as several events on the profile and in your quota. Woopra's own rule of thumb is 20 to 50 events per monthly visitor for software products and 10 to 20 for stores. Track what you will report on.

## Campaigns

Woopra reads `utm_` tags from the page address, and its own `woo_` tags as an alternative. On events sent from code, the properties `campaign_name`, `campaign_source`, `campaign_medium`, `campaign_content`, `campaign_term` and `campaign_id` are treated as campaign data. Set `hide_campaign: true` in the config to strip the tags from the address bar after they are read.

## Buttons without code

With `click_tracking: true`, every link and button click is recorded. Attributes on the element refine it:

```html
<button data-woopra="pricing_cta_click" data-woopra-position="header">Start</button>
```

`data-woopra` replaces the generic click with your event name; each `data-woopra-<name>` attribute adds a property.

## Change or cancel an event

`woopra.update(actionId, props)` changes an event after it was tracked, and `woopra.cancelAction(actionId)` cancels one. The action ID is available in the `onSuccess` and `onBeforeSend` callbacks.

The samples follow Woopra's documentation; we have not run them.

---
title: Track events and goals
summary: Send custom events with a CSS class or plausible('Name'), then add a goal with the same name in site settings or nothing shows; pageview goals need no code, and props and revenue need the Business plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/custom-event-goals
  - https://plausible.io/docs/goal-conversions
  - https://plausible.io/docs/pageview-goals
  - https://plausible.io/docs/custom-props/introduction
  - https://plausible.io/docs/custom-props/for-custom-events
  - https://plausible.io/docs/ecommerce-revenue-tracking
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/docs/metrics-definitions
  - https://plausible.io/docs/funnel-analysis
order: 2
---

Plausible has two kinds of goal. A **pageview goal** counts visits to a page or a pattern of pages and needs no code. A **custom event goal** counts an event your site sends. Either way, the goal must exist in **Site settings → Goals → Add goal** before it shows on the dashboard. Events that arrive for a goal you have not created do not show in goal reports; if Plausible has already received them, the Add goal screen offers to create goals for those event names.

## Pageview goals

Choose **Pageview** and enter a path such as `/thank-you`, or a pattern with `*` such as `/checkout/*/done`. It counts from existing page views, so it works at once and does not add to your bill.

## Custom events without code

Add a class to the element: `plausible-event-name=Signup`. Use `+` for spaces (`Newsletter+Signup` shows as "Newsletter Signup"). A class on a wrapper element also counts clicks inside it.

```html
<button class="btn plausible-event-name=Signup">Sign up</button>
```

Some builders, such as Webflow, turn `=` into `-` in class names. Plausible's docs give a small script that adds the classes by element ID for those cases.

## Custom events from JavaScript

```js
plausible('Signup')
plausible('Download', { props: { format: 'pdf' } })
plausible('Video play', { interactive: false })
```

The options object accepts `props` (custom properties), `revenue`, `callback` (called after the event is sent, ignored or failed) and `interactive`. An event with `interactive: false` is recorded but does not stop the visit counting as a bounce.

Custom events count toward your monthly billable usage, as do the automatic outbound-link, file-download, form and 404 events. Pageview goals do not.

## Custom properties

Properties are key–value pairs attached to an event or page view, used to filter and break down the dashboard. They are a Business plan feature.

```js
plausible('Signup', { props: { plan: 'Pro', source: 'pricing-page' } })
```

| Limit | Value |
|---|---|
| Properties per event | 30 |
| Name length | 300 characters |
| Value length | 2,000 characters |
| Value types | Strings, numbers, booleans; no objects or arrays |

Plausible requires that properties carry no personal data: no names, emails, user IDs or advertising IDs. A property value cannot be deleted once recorded, short of deleting the whole site.

## Revenue

On the Business plan, a custom event goal can have **Enable revenue tracking** switched on, with a base currency. Then send an amount with the event:

```js
plausible('Purchase', { revenue: { currency: 'USD', amount: 49.90 } })
```

You can send the currency the buyer paid in; Plausible converts to the goal's currency. There is no order ID, so nothing stops a reloaded thank-you page from counting the sale again; fire the event only once per order in your own code. Purchases on hosted checkouts can be tracked from your thank-you page, or from your server while handling the visitor's request (see [server-side](doc:plausible/setup/server-side)), but not from payment webhooks, which cannot be tied to a visit.

## Other automatic measurements

Outbound links, file downloads and form submissions are switches in site settings. 404 pages, scroll depth and time on page have their own guides; scroll depth is measured on every page view automatically and can be used as a goal threshold.

## Funnels

Funnels (Business plan) chain up to eight steps, each a page or an event, and show where visitors drop off. They can be sequential (other activity allowed between steps), flexible (only the first and last step required) or strict (steps in a row).

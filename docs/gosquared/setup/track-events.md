---
title: Track events
summary: Record actions with _gs('event', name, data); each project allows 1,000 event names, every event counts toward the pageview quota, and the data inside an event is not searchable.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/docs/javascript-tracking-code/track-events/
  - https://www.gosquared.com/support/articles/609683-event-tracking
  - https://www.gosquared.com/support/articles/1273481-events
  - https://www.gosquared.com/plans/
  - https://www.gosquared.com/support/articles/1193828-set-up-campaign-tracking-utm
  - https://www.gosquared.com/support/articles/1647685-manually-install-ecommerce-transaction-tracking
order: 2
---

```js
_gs('event', 'Upgraded Plan', { plan: 'pro', seats: 5 });
_gs('event', 'Clicked Like');
```

The name is what GoSquared reports on: the most frequent events appear in the **Events** widget of Trends, and in Contacts you can filter people by the events they triggered. The data object is stored and shown on the person's profile, but it cannot be searched or filtered. Put anything you will want to filter by into the name or into a [person property](doc:gosquared/setup/identify-users).

## Limits and cost

- Each project accepts **[[fact:gosquared#name_limit]] event names**. Events with new names after that are ignored silently, so never build IDs or values into names.
- Every event counts toward the monthly pageview quota, the same as a page view.

## Clicks and links

An inline handler is the simplest way:

```html
<button onclick="_gs('event', 'Clicked Signup Button')">Sign up</button>
```

For links that leave the page, the browser may unload before the event is sent. GoSquared's advice is to open such links in a new tab with `target="_blank"`, so the current page stays loaded:

```html
<a href="/guide.pdf" target="_blank" onclick="_gs('event', 'Downloaded Guide')">Download</a>
```

## Campaigns

GoSquared reads UTM tags (`utm_campaign`, `utm_source`, `utm_medium` and the others) from landing page addresses and groups campaigns by `utm_campaign` in Now and Trends. Campaigns also appear on profiles in Contacts. Nothing needs configuring.

## Transactions

The tracker and the tracking API can record transactions with items and revenue, but the ecommerce dashboard that reports them is offered only to Enterprise customers and existing users. Test transactions cannot be removed, so use a separate test project.

Samples follow GoSquared's documentation; we have not run them.

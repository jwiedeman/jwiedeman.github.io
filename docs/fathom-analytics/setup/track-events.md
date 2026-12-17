---
title: Track events
summary: Call fathom.trackEvent('name') for a conversion, optionally with _value in cents; events appear automatically, take their currency from site or per-event settings, and cannot be renamed or currently deleted.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/events/overview
  - https://usefathom.com/docs/events/ecommerce-conversions
  - https://usefathom.com/docs/events/link-clicks
  - https://usefathom.com/docs/script/script-advanced
  - https://usefathom.com/pricing
order: 2
---

An event in Fathom is a name and, optionally, a value. There are no properties or categories. Events show in the dashboard's Events box as soon as the first one arrives; there is no goal to create first.

```js
fathom.trackEvent('newsletter signup');
fathom.trackEvent('purchase', { _value: 4990 });   // $49.90, in cents
```

These samples follow Fathom's documentation and were not run against a live account. Put event code after the Fathom script tag so `fathom` exists when it runs. Every event counts toward your monthly pageview allowance.

## On clicks

```html
<a href="/pricing" onclick="fathom.trackEvent('pricing click');">Pricing</a>
```

Or attach a listener after the page loads:

```js
window.addEventListener('load', () => {
  document.getElementById('signup-button').addEventListener('click', () => {
    fathom.trackEvent('signup click');
  });
});
```

Fathom has guides for external links, form submissions, 404 pages and page-load conversions, all built on the same call.

## Values and currency

`_value` is an integer in cents (or the smallest unit). Currency is not sent with the event; it is set in the dashboard. Open the currency icon in the Events box, set a **Default currency for this site**, and optionally an individual currency per event name. A pattern with `*` (`Purchase: *`) covers a family of names. New sites start with no currency.

Fathom has no order ID, so it cannot detect a sale counted twice by a reloaded thank-you page. Guard against that in your own code.

## Names

Use names your team will recognize, without special characters or emoji. Product-specific names such as `added to cart: Blue shoe` work, but each becomes its own row.

You cannot rename an event after it has been recorded; send a new name from your code instead. Event deletion is "under maintenance" at the time of writing, so a junk name cannot be removed from the dashboard. To stop collecting a name, add it to **Settings → your site → Firewall → Events** with **Block**, or switch to **Allow** to accept only names you list.

## Conversion rate

By default an event's conversion rate is completions divided by page views. In the site settings, **Event Conversion Formula** can change that to completions divided by people.

## Test data

Events are recorded from local and staging environments too. Block those hosts or IPs in the firewall, or your test clicks end up in the dashboard.

## The old trackGoal

Before October 25, 2023, Fathom used goal codes with `fathom.trackGoal('CODE', value)`. Existing calls keep working and are recorded under the goal's event name, but new goals cannot be created that way. Use `trackEvent` for anything new.

---
title: Events and conversion goals
summary: Send events with a pirsch-event CSS class, data-pirsch-event attribute or pirsch('Name', {meta}) (up to 20 metadata pairs, no personal data); conversion goals then count pages, events or custom metrics such as revenue.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/advanced/events
  - https://docs.pirsch.io/advanced/conversion-goals
  - https://docs.pirsch.io/billing
  - https://docs.pirsch.io/advanced/funnels
  - https://docs.pirsch.io/api-sdks/api-v1
order: 3
---

Events appear on the dashboard as soon as they are sent; no setup is needed first. Each counts toward your monthly page view allowance.

## Sending events

| Method | Example | Note |
|---|---|---|
| CSS classes | `class="pirsch-event=Signup pirsch-meta-plan=Pro"` | Clicks only; `+` becomes a space |
| HTML attributes | `data-pirsch-event="Signup" data-pirsch-meta-plan="Pro"` | Clicks only |
| JavaScript | `pirsch("Signup", { meta: { plan: "Pro" } })` | Any trigger |
| API | `POST /api/v1/event` from your server | See [server-side](doc:pirsch/setup/server-side) |

Two more options exist on every method: a **duration** (a number Pirsch averages in the event details) and **non-interactive**, which leaves the session counted as a bounce.

```js
document.getElementById('signup').addEventListener('click', () => {
  pirsch('Signup', { duration: 42, meta: { plan: 'Pro' } });
});
```

Firing an event immediately on page load can create a duplicate session; Pirsch's docs show how to delay it. These samples follow Pirsch's documentation; we did not run them.

## Limits and rules

| Item | Limit |
|---|---|
| Metadata pairs per event | 20, including tags the script adds automatically |
| Metadata key | 100 characters |
| Metadata value | 2,000 characters |

Pirsch requires that metadata carries no personally identifiable information.

## Conversion goals

Goals turn pages and events into conversion rates. Create one with the plus icon on the **Conversion Goals** panel, or under **Settings → Goals**. A goal needs a name and a path pattern, an event, or both.

| Pattern | Matches |
|---|---|
| `/thanks` | Exactly that page |
| `/blog/*` | One level below `/blog` |
| `/blog/**` | Any depth below `/blog` |
| `/blog/**/first` | Pages below `/blog` ending in `/first` |

Advanced options accept a full regular expression. A goal can also filter by an event and a metadata value, for example a *Registration* event with `affiliate=Yes`.

## Revenue and other custom metrics

On Pirsch Plus, a goal can total and average a number from event metadata, which is how revenue is tracked:

```js
pirsch('Sale', { meta: { currency: 'USD', amount: 99.42 } });
```

Add a custom metric of type decimal on the `amount` key to a goal filtered to the *Sale* event (and currency). The goal then shows average and total over time. There is no order ID handling or currency conversion, so keep one currency per goal and send each sale once.

## Funnels

Funnels have up to eight steps, each defined by pages, page patterns, events or other filters, and show how many visitors complete each.

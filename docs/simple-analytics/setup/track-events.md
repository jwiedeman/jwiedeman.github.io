---
title: Track events and goals
summary: Call sa_event("event_name") or add data-simple-event to a link; names keep only letters, digits and underscores and are case-sensitive; goals then filter page views and events, with metadata, into conversion cards.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/events
  - https://docs.simpleanalytics.com/metadata
  - https://docs.simpleanalytics.com/automated-events
  - https://docs.simpleanalytics.com/goals
order: 2
---

## Send an event

```js
sa_event("click_signup");
```

From script version 12, links and buttons can use an attribute instead:

```html
<a href="/pricing" data-simple-event="click_pricing_page">See pricing</a>
```

If events may fire within seconds of page load, add this queue function in the `<head>`, before other scripts, so early calls are not lost:

```html
<script>window.sa_event=window.sa_event||function(){var a=[].slice.call(arguments);window.sa_event.q?window.sa_event.q.push(a):window.sa_event.q=[a]};</script>
```

These samples follow Simple Analytics' documentation; we did not run them.

## Event names

Only letters, digits and underscores are kept. The script turns every other character, or run of characters, into an underscore and trims underscores at both ends, so `Sign up!` becomes `Sign_up`. Names are case-sensitive: `Click_Signup` and `click_signup` are two events. Names of 1,000 characters or more do not show in the dashboard.

## Automated events

A separate automated-events script, installed once, records outbound links, downloads, and clicks on email and phone links without further code. Use it before writing your own.

## Metadata

Page views and events can carry metadata, for example a plan name or article type. It can be passed with `sa_event`, set on a window object, or returned from a callback; the three are merged. Metadata shows up in goals, the Events Explorer, exports, the Stats API and the Looker Studio connector.

Simple Analytics forbids personal data in metadata, such as email addresses or user identifiers, and says accounts that send it may be suspended.

## Goals

Goals (on plans that include them) are cards built from filters on page views and events, including metadata. Add steps to a goal to make a simple funnel, for example home page, then pricing page, then a signup event.

There is no revenue field or order ID. If you want sales figures, send the value as metadata and read it in exports; Simple Analytics' docs do not describe summing it in the dashboard.

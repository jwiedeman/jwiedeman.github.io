---
title: Define and track events
summary: Turn autocaptured clicks, changes, submits and page views into named events that also cover past data, and use heap.track() and event properties for what autocapture cannot see.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271983537937-Events-overview
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
  - https://developers.heap.io/docs/api-reference
  - https://developers.heap.io/docs/web
  - https://developers.heap.io/docs/ignoring-sensitive-data-and-pii
  - https://help.heap.io/hc/en-us/articles/37271979566225-How-are-UTM-parameters-captured
order: 3
---

## What is captured without code

| Raw event | Captured on |
|---|---|
| View page | Page load and client-side route changes |
| Click on | Clicks on any element |
| Change on | Changes to `input`, `textarea` and `select` |
| Submit on | Form submissions |
| Start Session | First activity after [[fact:heap#session_timeout]] |

Each raw event carries the element's selector hierarchy, target text and page. Heap does not record what users type into fields, but it does record visible element text unless you turn that off.

## Define an event

Raw events are not reportable on their own. You label them, and the definition applies to all data since installation:

- **Visual labeling:** open your site through Heap's labeler and click the element.
- **Explore raw events** or the event details page: define by event type, CSS selector, target text and page.
- **Combo events** group several definitions into one.

Because definitions are retroactive, you can rename or fix an event later without losing history. That only works if Heap was recording the element: an element hidden from Heap (`heap-ignore`), text you disabled, or a page without the snippet has nothing to define.

Fragile selectors are the main risk. If developers change a class name, the definition silently stops matching new data. Give important elements stable IDs or attributes and check verified events after releases.

## Custom events

Use `heap.track()` for things autocapture cannot see, such as a value calculated in code or a confirmed payment:

```javascript
heap.track("Purchase", { order_value: 50, plan: "pro" });
```

Event names are limited to 255 characters; property keys to 512 characters and values to 1,024. Custom events get no autocaptured element data.

## Properties on many events

| Call | Effect |
|---|---|
| `heap.addEventProperties({ plan: "pro" })` | Added to every later event, stored in a cookie |
| `heap.removeEventProperty("plan")`, `heap.clearEventProperties()` | Stop adding them |
| `heap.addPageviewProperties({...})` | Added to events on the current page view |
| `heap.addUserProperties({...})` | Stored on the user; see [identify users](doc:heap/setup/user-id) |

## Campaigns

`utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content` are read from the first page of each session and stored as session properties. Other query parameters, including click IDs such as `gclid`, are kept in the page's query string property, from which you can define properties. Redirects that strip parameters before the snippet loads lose them.

## Keep data out

- `heap-ignore` on an element stops all capture of it.
- `data-heap-redact-text` and `data-heap-redact-attributes` replace text or attribute values with asterisks before they leave the browser.
- `disableTextCapture: true` in `heap.load()`, or the **Target Text Autocapture** toggle in [[fact:heap#privacy_path]], stops element text for the whole site.
- `disableInteractionEvents: ['click', 'change', 'submit']` turns off chosen interaction types.

The [event reference](doc:heap/reference/events) lists the automatic properties.

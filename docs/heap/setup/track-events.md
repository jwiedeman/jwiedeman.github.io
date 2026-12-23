---
title: Define and track events
summary: Turn captured clicks, changes, submits and page views into named events that also cover past data, and use heap.track() for the few things autocapture cannot see.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.heap.io/blog/how-autocapture-actually-works
    quotes:
      - "Heap has a point-and-click UI that lets anyone do it"
      - "Users can only see and analyze Defined Events."
      - "the Virtual Event that you create is retroactive to the moment you installed Heap"
      - "All you have to do then is create a Combo Event that merges the old version with the new version"
      - "Event count for the blue button will go to 0, and Heap will let you know"
      - "admins in a Heap account can add values from text in an element on the page, or a value of Javascript"
      - "Snapshot properties are not retroactive"
      - "manually capture 5-10 core KPIs with our Track API"
      - "change the event criteria, or even combine multiple events together, any user can do that on the fly and the data applies retroactively"
  - url: https://www.heap.io/sample-cookie-description-for-customers
    quotes:
      - "view page, click, submit, change"
  - url: https://developers.heap.io/docs/shadowdom
    quotes:
      - 'when the shadow root is set to "closed," we only capture click events propagated to the regular DOM host element'
      - "At the moment, the Visual Labeler does not support Shadow DOM. We recommend using Live View instead."
  - url: https://developers.heap.io/docs/installing-heap-in-an-iframe
    quotes:
      - "To capture interactions within an iframe, Heap must be installed on the iframe source page with the secureCookie flag enabled."
  - url: https://www.heap.io/platform/governance
    quotes:
      - "Event definitions that haven't collected data in 72 hours are automatically surfaced to admins for repair or archival."
  - url: https://developers.heap.io/docs/api-reference
    quotes:
      - "Limited to 255 characters."
      - "Keys must be a string fewer than 512 characters and values must be an array, boolean, number or string fewer than 1024 characters."
      - "a set of global key-value pairs that get attached to all of a user's subsequent events"
      - "Use this API to attach custom properties at a pageview level."
      - "It's important to note that pageview properties are automatically cleared upon page refresh or load."
      - "to stop a single event property from getting attached to all subsequent events"
  - url: https://developers.heap.io/reference/track
    quotes:
      - "heap.track calls cannot be named click, change,pageview, submit because those names clash with internal variables."
      - "We recommend naming custom events broadly and using properties to distinguish between different types of events."
  - url: https://developers.heap.io/reference/addeventproperties
    quotes:
      - "we recommend calling clearEventProperties before addEventProperties on every page"
      - "Note that there is a 4k limit on the sum of cookies per domain, and that properties may be dropped if the limit is exceeded."
      - "They're applied to both autocaptured and custom events."
      - "or they'll be dropped silently"
      - "this API may not work well with Single Page Applications"
  - url: https://developers.heap.io/docs/web
    quotes:
      - "using disableInteractionEvents: ['click', 'submit'] will prevent the autocapture of click and submit events, while change events will still be captured"
  - url: https://developers.heap.io/docs/ignoring-sensitive-data-and-pii
    quotes:
      - "you exclude an element from being tracked in its entirety, not just the sensitive part(s)"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Leaving the CSS selector empty on defined click, change and submit events will now apply to all corresponding events"
  - url: https://developers.heap.io/docs/install-heapjs
    quotes:
      - "We only support Visual labeling for the latest version of Chrome on desktop."
order: 3
---

Heap captures page views, clicks, field changes and form submits by itself.[^2] That raw data is hidden from reports until someone defines an event from it, and the definition then applies back to the day Heap was installed,[^1] as far as [your plan's history](doc:heap/admin/data-retention) reaches.

## Define an event

Open your site in Heap's Visual Labeler and click the element.[^1] Heap supports the labeler only in the latest desktop Chrome.[^12] A definition can also use a CSS selector; if you leave the selector empty, the event matches every click, change or submit.[^11] Because definitions sit on top of the raw data, you can rename one, change its criteria or combine several at any time, and past data follows.[^1]

Definitions break without an error. When a developer changes the button's markup, the old definition drops to zero. Heap tells admins about definitions with no data for 72 hours.[^5] The repair is a **Combo Event**: define the new version of the button, then merge old and new into one event, which restores an unbroken history.[^1] Stable IDs or data attributes on important elements save you most of this work.

## What cannot be recovered later

Retroactive definitions only work on what was recorded. These leave gaps for good:

- Elements marked `heap-ignore`,[^10] or an interaction type switched off with `disableInteractionEvents`.[^9]
- Pages without the snippet, including pages shown inside an iframe. The framed page needs its own, with [secure cookies](doc:heap/troubleshoot/common-problems#too-many-sessions-each-with-one-page-view) on.[^4]
- Submits and changes inside a closed shadow root. Heap sees only the click, attached to the host element. For open shadow roots all three are captured, but the Visual Labeler does not work there.[^3]
- **Snapshots**, which attach text or a JavaScript value from the page to an event. They are set up in Heap's interface without a code release, but start on the day you create them.[^1] Set these up early.

## Send a custom event

Use `heap.track()` for what a click cannot tell you, such as a confirmed payment. Heap's own advice is to code 5 to 10 core events and leave the rest to autocapture.[^1]

```javascript
heap.track("Purchase", { order_value: 50, plan: "pro" });
```

Keep names broad and put the detail in properties: one `Error` event with a `message`, not one event per error. The names `click`, `change`, `pageview` and `submit` are not allowed, because they clash with Heap's own.[^7] Names can have 255 characters, property keys fewer than 512 and values fewer than 1,024.[^6]

If the event must match your books, send it [from the server](doc:heap/setup/server-side) instead.

## Attach properties to many events

| Call | Applies to |
|---|---|
| `heap.addEventProperties({...})` | Every later event, until cleared[^6] |
| `heap.removeEventProperty("plan")`, `heap.clearEventProperties()` | Stops one, or all, of them[^6] |
| `heap.addPageviewProperties({...})` | Later events on the same page; cleared by a refresh or a page load[^6] |
| `heap.addUserProperties({...})` | The person; see [identify users](doc:heap/setup/user-id) |

`addEventProperties` stores its values in a cookie and adds them to autocaptured events too. Heap recommends calling `clearEventProperties()` first on every page, so a stale value does not stick. Cookies for a domain share a 4 KB limit in total, and properties can be dropped beyond it without a warning. In a single-page app the timing is unreliable, so check the results there.[^8]

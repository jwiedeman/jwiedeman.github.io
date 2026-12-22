---
title: Autocaptured events and properties
summary: The interactions heap.js 5 records on its own, and the user, session, page view and element details it sends with each one.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/plugin-framework-heap-event-schema
    quotes:
      - "captured for change, click, and submit events"
      - "metadata user event: meta_user"
      - "metadata session event: meta_session"
      - "metadata pageview event: meta_pageview"
      - "track event: core_track"
      - "we will be sharing a subset of the properties on our event messages"
      - "page linking to the site that initiated the session"
      - "UTM source parameter of the first page of the session"
      - "UTM campaign parameter of the first page of the session"
      - "search keyword of the referrer"
      - "information associated with the first session of the user"
      - "information associated with the first pageview of the session"
      - "previous page path visited in this session"
      - "hash fragment of the pageview URL"
      - "query parameters of the pageview URL"
      - "begins with the target element and traverses upwards"
      - "list of the element's class names"
      - "this is only captured for the target element"
      - "Only modifications to the targetText will be persisted."
      - "identity of the user"
      - '"browser_version":"116.0.5845.187"'
      - '"screen_height":879'
  - url: https://developers.heap.io/docs/web
    quotes:
      - "Setting the disableTextCapture option will prevent heap.js from capturing the text content of elements."
      - "will prevent automatic capturing of pageviews triggered by event listeners such as pushState, replaceState, popstate, and hashchange"
  - url: https://developers.heap.io/docs/heapjs-changelog
    quotes:
      - "Capture rage clicks as a property on events"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Trimmed oversized elements in hierarchies rather than truncating the whole ancestor chain"
      - "[5.3.19] - 2026-11-04"
      - "Updated pageview autocapture to capture from bfcache"
      - "[5.3.3] - 2025-09-30"
  - url: https://developers.heap.io/docs/using-identify
    quotes:
      - "Heap sets some of these properties automatically, such as Initial Location, Initial Referrer, Initial Marketing Channel, and more."
      - "A full list of all user properties captured by default is available in Autocaptured Data."
  - url: https://developers.heap.io/docs/plugin-framework
    quotes:
      - "so these APIs will need to be called on each page where you want to use the plugin framework"
      - "By default, your transformer will be added to the general pipeline, unless otherwise specified."
      - "defaulting to general pipeline (track events)"
      - "responsible for the enrichment, transformation, and redaction of heap event messages"
order: 1
---

This is what the web SDK sends, from the message format in Heap's developer documentation. Heap says the published format is a subset.[^1] Heap also sets user properties that are not in it, such as Initial Location and Initial Marketing Channel; the full list is in its [Autocaptured Data](https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data) article.[^5]

## What triggers a record

| Trigger | Sent as |
|---|---|
| Click, change or submit | `core_track`, with an `interaction`[^1] |
| Page load or route change in a single-page app[^2] | `meta_pageview`[^1] |
| New session | `meta_session`[^1] |
| New user | `meta_user`[^1] |
| Your own `heap.track()` call | `core_track`, with a `custom` name and properties[^1] |

Rage clicks are not a separate trigger. Heap records them as a property on the event.[^3] Since version 5.3.3 (September 2025), a page restored by the browser's back-forward cache also produces a page view,[^4] so page view counts can rise when a site moves to that version.

## Details on every record

Each interaction carries its page view, and each page view its session, which is why you can split a click by landing page or campaign. The fields are:[^1]

| Level | Fields |
|---|---|
| User | ID, first-seen time, identity if set, and the details of the first session |
| Session | ID, start time, referrer, search keyword from the referrer, five UTM values, and the first page view |
| Page view | ID, time, title, domain, path, query, hash, previous page in the session, your own page view properties |
| Device | User agent, platform and browser version, screen size |

**UTM values come from the first page of the session only.**[^1] A campaign link opened halfway through a session does not change them. Its parameters are still in that page view's `query`.

## Details on the element

An interaction includes the chain of elements from the one clicked up through its ancestors. For each element Heap records the tag, ID, classes, attributes and any link address. Visible text is taken only from the element that was clicked, not from its parents.[^1] `disableTextCapture` removes that text.[^2]

The chain has a size limit. Before 5.3.19 (November 2026) one oversized element cut the whole ancestor chain short. Now Heap trims that element instead.[^4] A definition that relies on a distant ancestor may therefore match more often from that version on.

## Change what is sent

A custom transformer, registered with `heap.addTransformerFn()`, can edit messages before they are sent. Register it on every page, and pass `metadata` as the third argument to reach the user, session and page view messages; the default covers track events only.[^6] For element details, only changes to the target text are kept.[^1] To hide classes or attributes, use the [redaction attributes](doc:heap/setup/consent#redact-text-on-the-page).

---
title: Tag pages and features, and send Track Events
summary: Pages and Features are rules applied to data Pendo already has, so they work backward in time; Track Events come from your code through pendo.track() and count only from the day they ship.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
    quotes:
      - "Page rules can consist of an individual URL or a group of URLs"
      - "Feature rules are created with specific CSS selectors"
      - "you can modify or delete tags without negatively impacting your Pendo data"
      - "Only click events associated with existing Feature tags display in your analytics"
  - url: https://support.pendo.io/hc/en-us/articles/10508118459035-Pendo-data-processing-and-visibility
    quotes:
      - "Pendo starts processing event data in reverse chronological order"
      - "Processing the full 90-day history usually completes within an hour"
      - "Editing an existing tag removes previously matched events from the UI and reprocesses the tag using the updated rules"
  - url: https://support.pendo.io/hc/en-us/articles/360031861612-HTML-attributes-in-data-collection
    quotes:
      - "your CSS selectors should be static, unique, and stable"
      - "we don't collect user-entered text inside of"
      - "The text inside of elements, such as"
      - "a click anywhere inside that div is ignored by Pendo"
      - "Add a .pendo-ignore class to any element in your code to prevent Pendo from capturing the element"
      - "doing so can complicate Feature tagging if you are using :contains rules"
      - "This stops Pendo from collecting the attributes that you specify on all future click events and focus events"
  - url: https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
    quotes:
      - 'pendo.track("Registered", {'
      - "Pendo supports up to 5,000 different named Track Events per Pendo app"
      - "its quotes, the JSON object, and its brackets and values can't exceed 512 bytes"
      - "Don't begin or end with double underscores"
      - "Keep names under 32 characters"
      - "Don't start with a number"
      - "By default, Track Event properties are collected as strings"
      - "Changing the category overwrites any previously collected property data"
      - "Avoid using error as a custom event property name"
      - "Settings > Event properties"
  - url: https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
    quotes:
      - "the updated name is only reflected in the Pendo UI"
      - "you can't create a new Track Event with the deleted name"
      - "there's no historical data associated with Track Events"
      - "By default, Track Events aren't considered when we calculate a visitor's time spent in your app"
      - "you can't use event properties and are limited to the used or not used options"
  - url: https://support.pendo.io/hc/en-us/articles/10038502353051
    quotes:
      - "this is likely due to the Track Event function running before the Pendo Web SDK has loaded"
  - url: https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
    quotes:
      - "adding pendo-ignore to the BODY element prevents all data capture"
      - "excludeAllText doesn't block text stored in HTML attributes, such as the title attribute"
      - "You can use the Location API to modify the browser URL that the Pendo Web SDK receives"
      - "ask Pendo support to add HTML attributes to your htmlAttributeBlacklist"
  - url: https://web-sdk.pendo.io/config/analytics
    quotes:
      - "These are not selectors but are equality checks"
  - url: https://support.pendo.io/hc/en-us/articles/360031950492
    quotes:
      - "Tags shouldn't include dynamically changing elements"
  - url: https://support.pendo.io/hc/en-us/articles/360032203171-Time-on-page-and-app-calculations
    quotes:
      - "The Track Event is not considered application usage and is excluded from the MAU metric"
order: 3
---

Use a tag for anything that is a page view or a click. Use a Track Event for what the browser cannot see as either: an export that finished, a payment that failed.

## Tag Pages and Features

| Tag | Rule |
|---|---|
| **Page** | One URL, or a pattern that covers several[^1] |
| **Feature** | A CSS selector for the element people click[^1] |

A tag is a filter over stored events, so a new one shows usage from before you made it, and editing or deleting it loses no data.[^1] Pendo works backward from today. The last 90 days are usually ready within an hour. Editing a rule clears its numbers and starts that again, so avoid it just before a presentation.[^2]

Feature rules break when the markup changes. Pendo asks for selectors that are static, unique and stable,[^3] which generated class names from CSS-in-JS and similar tools are not.[^9] Ask developers for a fixed `id` on elements that matter.

## Send a Track Event

```javascript
pendo.track("Registered", { plan: "Pro Annual", source: "invite" });
```

Not run; it follows Pendo's documented format.[^4] If the console says `pendo.track` is not a function, the call ran before the SDK loaded.[^6]

Nothing exists before the code ships.[^5] The rest of the rules:

- An app can have [[fact:pendo#track_event_limit]], and one event's whole `properties` object must fit in [[fact:pendo#track_properties_limit]].[^4]
- Property names use letters, numbers and underscores, stay under 32 characters, do not start with a number, and do not begin or end with a double underscore. Do not name one `error`; Pendo writes to it.[^4]
- Properties arrive as strings. Set number or list types in **Settings → Event properties** straight away, because changing the type later overwrites what was collected.[^4]
- You cannot target a guide by event property, only by whether the event was used.[^5] If a guide needs "exported a PDF", make that its own event name.

Two traps with names: renaming an event in Pendo changes only the label, so the code must keep sending the old name. And a deleted name cannot be created again without support.[^5]

Track Events do not count toward time in app or MAU by default.[^10] The app setting that changes this is explained under [server-side events](doc:pendo/setup/server-side#events-arrive-but-nobody-is-active).

## Keep data out

Pendo does not collect what people type into inputs.[^3] It does collect the text and attributes of clicked elements, which can include names on buttons and links.[^3] To limit that:

| Tool | Effect |
|---|---|
| Class `pendo-ignore` | Nothing is captured for the element or anything inside it[^3] |
| `excludeAllText: true` | Drops element text, but not attributes such as `title`[^7] |
| `allowedText: ["Save"]` | Lets exact strings through; it is not a selector[^8] |
| `htmlAttributeBlacklist` | Drops named attributes; only support can set it[^7] |
| Location API | Rewrites the URL Pendo sees, for example to strip a token[^7] |

Turning text off makes tagging harder, since `:contains` rules rely on it.[^3] None of these removes what was already collected.

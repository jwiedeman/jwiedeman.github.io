---
title: Tag pages and features, and send Track Events
summary: Pages and Features are tagging rules applied to data Pendo already recorded, so they work retroactively; Track Events are sent from your code with pendo.track() and only count from the day they are added.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/23335876011803-Events-overview
  - https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
  - https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
  - https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
  - https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
order: 3
---

## What Pendo records by itself

Once installed, the Web SDK sends page loads, clicks and focus events, among others, along with the URL, element details and visible text. It also flags frustration: rage clicks, error clicks, dead clicks and U-turns (leaving a page and coming straight back).

None of this shows in reports until you tag it.

## Tag Pages and Features

| Tag | Rule | Counts |
|---|---|---|
| **Page** | One URL or a pattern of URLs | Page load events matching the rule |
| **Feature** | A CSS selector, created by clicking the element in Pendo's Visual Design Studio | Click events matching the rule |

Tags are filters over stored data, so a new tag shows usage back to installation and editing or deleting a tag loses nothing. Product Areas group Pages and Features (paid plans).

Feature rules depend on your markup. If a release changes the class or structure an element is matched by, the Feature stops counting new clicks. Stable IDs or `data-` attributes make better selectors.

## Track Events

For anything that is not a click or page load (an export finished, an error shown, a plan upgraded), developers add:

```javascript
pendo.track("Registered", { plan: "Pro Annual", source: "invite" });
```

Not run; the call follows Pendo's documentation. Rules:

- Up to [[fact:pendo#track_event_limit]]. Deleted ones do not count.
- The whole `properties` object must fit in [[fact:pendo#track_properties_limit]]; larger ones show "event properties JSON too large".
- Property names: letters, numbers and underscores, under 32 characters, not starting with a number or double underscore. Avoid `error`, which Pendo uses itself.
- Track Events are **not** retroactive. They start counting when the code ships.
- By default they do not count toward time in app; an app setting changes that.

Renaming a Track Event in Pendo changes only its display name; your code must keep sending the original name.

## Keep data out

- Class `pendo-ignore` on an element stops all collection for it (on `<body>` it stops everything).
- `excludeAllText: true` in `pendo.initialize()` stops collecting element text; `allowedText` lets specific strings through.
- Sensitive HTML attributes are blocked by Pendo support adding them to `htmlAttributeBlacklist`.
- URL transforms can strip IDs or tokens from captured addresses.

The [event reference](doc:pendo/reference/events) lists the event types.

---
title: Automatic events
summary: The events and properties the Kissmetrics JavaScript library records without any code, and the settings that switch each one on or off.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/javascript-settings
  - https://support.kissmetrics.io/reference/track-main
  - https://support.kissmetrics.io/docs/url-api
  - https://support.kissmetrics.io/docs/user-privacy
order: 1
---

These come only from the hosted JavaScript library. Server libraries and integrations record nothing by themselves.

## Events

| Event | Recorded when | Properties |
|---|---|---|
| `Visited Site` | Once per visit; a new visit starts after 30 minutes without activity | `KM Referrer`, `KM Landing Page`, `KM Returning`, device, screen, operating system, browser, city, region, country, continent |
| `Ad Campaign Hit` | The address has `gclid` or `utm_` parameters | `Campaign Source`, `Campaign Medium`, `Campaign Terms`, `Campaign Content`, `Campaign Name` |
| `Search Engine Hit` | The visitor came from an organic search | `Search Engine`, `Search Terms` |
| `Page View` | Every page load. **Off by default** | `Viewed URL`, `Referrer` |
| Your form event | A form tagged with `trackSubmit` or an Event Manager form rule is submitted | One property per form field, named after the field |

`KM Returning` is `new` on a person's first visit and `returning` after that. Ad Campaign Hit is listed in settings as "Google Ad Traffic", and Search Engine Hit as "Search Engine Traffic".

Turning on Page View can multiply your event count, and you pay by event.

## Settings you can change

All are in [[fact:kissmetrics#js_settings_path]] and apply only to the hosted library.

| Setting | Effect |
|---|---|
| Each automatic event above | On or off |
| Include URL Host and Subdomain | Event Manager URL rules tell subdomains apart |
| Tagged URLs | Turns the URL API (`kme`, `kmi`, `km_`) on or off. On by default |
| Respect Do Not Track Header | Skips browsers that send Do Not Track |

## Parameters the library reads from the address

| Parameter | Effect |
|---|---|
| `kme` | Records an event with this name |
| `kmi` | Sets the visitor's identity |
| `km_` + name | Sets a property, for example `km_Link+Location=top` |
| `utm_*`, `gclid` | Trigger `Ad Campaign Hit` |

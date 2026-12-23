---
title: Automatic events
summary: The events and properties the Kissmetrics JavaScript library records without any code, and the settings that switch each one on or off.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/javascript-settings
    quotes:
      - "After 30 minutes of inactivity, the next time the visitor comes back will trigger a new Visited Site event"
      - "KM Landing Page: the first page a user visited at the start of session"
      - "KM Continent: the continent where the user is located"
      - "We detect this by checking the URL for ?gclid or ?utm_ parameters"
      - "Campaign Terms: corresponds to utm_term"
      - "Triggered if a visitor reaches your site via a search engine, through organic search."
      - "The Property Search Terms - indicates the search terms used."
      - "(disabled by default!)"
      - "The Property Viewed URL - indicates the page viewed."
      - "Each <input> field will be saved as Property"
      - "(listed in settings as \"Google Ad Traffic\")"
      - "(listed in settings as \"Search Engine Traffic\")"
      - "the Event Manager can differentiate URL-based events that come from two or more of your subdomains"
      - "Enable or disable the use of our URL API."
      - "Toggling this 'on' honors that request"
      - "the JavaScript settings in Kissmetrics only apply to the JavaScript library hosted by Kissmetrics"
  - url: https://support.kissmetrics.io/reference/track-main
    quotes:
      - "The first time a user visits your site, km_returning will be set to \"new.\" On every subsequent visit, km_returning will be set to \"returning.\""
      - "they will also have the km_returning property set to \"Returning\""
      - "https://app.kissmetrics.io/product.js_settings"
  - url: https://kissmetrics.io/product/track
    quotes:
      - "The snippet records four events on its own from the moment it lands: visited site, page view, search engine hit and ad campaign hit."
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - "Generated: 2025-09-22"
      - "(\"undefined\"==typeof KM_SKIP_PAGE_VIEW||!KM_SKIP_PAGE_VIEW)&&KM.pageView()"
      - "KM.sc(\"vs\",\"1\",a,!0)"
      - "terms:f||\"not provided\""
      - "c[\"Campaign Medium\"]=\"paid\""
      - "c[\"Campaign Source\"]=\"google\""
      - "bot|spider|crawl|mediapartners|archive|slurp|agent|grab"
  - url: https://support.kissmetrics.io/docs/url-api
    quotes:
      - "you should have Tagged URLs enabled in your site settings (it's on by default)"
      - "If your URL includes the parameter kme Kissmetrics will record an event"
      - "You can also pass in an identity by adding a kmi parameter."
      - "Any URL parameter with the prefix km_ will be set as a property for the user."
  - url: https://support.kissmetrics.io/docs/events-visits-the-url
    quotes:
      - "This option is enabled by default."
order: 1
---

These come from the JavaScript library. Server libraries do not record them, and the settings below do not affect those libraries.[^1]

## Events

As documented by Kissmetrics:[^1]

| Event | Recorded when | Properties |
|---|---|---|
| `Visited Site` | Once per visit; a new visit starts after 30 minutes without activity | `KM Referrer`, `KM Landing Page`, `KM Returning`, device, screen, operating system, browser, city, region, country, continent |
| `Ad Campaign Hit` | The address has `gclid` or `utm_` parameters | `Campaign Source`, `Campaign Medium`, `Campaign Terms`, `Campaign Content`, `Campaign Name` |
| `Search Engine Hit` | The visitor came from an organic search | `Search Engine`, `Search Terms` |
| `Page View` | Every page load | `Viewed URL`, `Referrer` |
| Your form event | A form tagged with `trackSubmit` or an Event Manager form rule is submitted | One property per form field, named after the field |

`KM Returning` is `new` on a person's first visit and `returning` after that. The help center also writes the second value as `Returning`;[^2] values are [case-sensitive](doc:kissmetrics/setup/track-events#naming), so check yours before you filter on it.

Four details from the library itself, in a copy generated in September 2025:[^4]

- `Ad Campaign Hit` is not only about ads. Any `utm_` tag sets it off, including one in your own newsletter. A `gclid` without UTM tags is recorded as source `google`, medium `paid`. Other ad networks' click IDs are not read, so tag those links with UTMs.
- The 30 minutes of a visit are counted from the last page load, not from the last click. Someone who spends 40 minutes on one page starts a new visit on the next.
- `Search Terms` is `not provided` when the search engine does not pass the phrase on.
- Browsers whose user agent contains words such as `bot`, `spider` or `crawl` are not tracked at all.

## Page View may be on

Kissmetrics' sources disagree. The help center says `Page View` is disabled by default.[^1] The product site lists it among four events the snippet records from the start.[^3] The library copy we read, built for a product named "My First Product", had it on.[^4]

Look at your own setting on the first day. Page views are billed like any other event, and on a content site they can outnumber everything else.

## Settings you can change

All are in [[fact:kissmetrics#js_settings_path]] and apply only to the hosted library:[^1]

| Setting | Effect |
|---|---|
| Each automatic event above | On or off. `Ad Campaign Hit` is listed as "Google Ad Traffic", `Search Engine Hit` as "Search Engine Traffic" |
| Include URL Host and Subdomain | Event Manager URL rules tell subdomains apart. On by default[^6] |
| Tagged URLs | Turns the URL API (`kme`, `kmi`, `km_`) on or off. On by default[^5] |
| Respect Do Not Track Header | Meant to skip browsers that send Do Not Track. [It is weak](doc:kissmetrics/setup/consent#do-not-track-is-weak) |

## Parameters the library reads from the address

| Parameter | Effect |
|---|---|
| `kme` | Records an event with this name[^5] |
| `kmi` | Sets the visitor's identity[^5] |
| `km_` + name | Sets a property, for example `km_Link+Location=top`[^5] |
| `utm_*`, `gclid` | Trigger `Ad Campaign Hit`[^1] |

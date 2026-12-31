---
title: Metrics, occurrences and instances
summary: What each built-in Adobe Analytics metric counts, with occurrences, instances, page views and page events compared on one example visit.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/occurrences.md
    quotes:
      - "shows the number of hits where a given dimension was set or persisted"
      - "Adobe automatically applies this metric to the project"
      - "Instances do not include hits where a dimension item persists"
      - "Occurrences include all hit types"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/instances.md
    quotes:
      - "shows the number of times a dimension was explicitly defined in an image request"
      - "you would see one eVar1 instance and six occurrences"
      - "Instances include all hit types"
      - "only include hits that explicitly set a dimension item in the image request"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/page-views.md
    quotes:
      - "This metric counts all page view tracking calls"
      - "It does not include link tracking calls"
      - "For dimensions, it includes hits where a dimension item is set or persisted"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/page-events.md
    quotes:
      - "shows the number of times any link tracking call was made"
      - "All link types are included in this metric"
      - "It does not include page view calls"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/visits.md
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins"
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit"
      - "Attempting to sum visits that report on dimension items usually does not make sense"
      - "Visit timeout for standard report suites cannot exceed 30 minutes, so you can only shorten it"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/unique-visitors.md
    quotes:
      - "This metric counts the number of unique visitor IDs for a given dimension item"
      - "this metric is replaced with the [Unique devices]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/entries.md
    quotes:
      - "the number of times a given dimension item is captured as the first value in a visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/exits.md
    quotes:
      - "the number of times a given dimension item is captured as the last value in a visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/bounces.md
    quotes:
      - "the number of visits that contained exactly one hit"
      - "If a visitor fires both a page view and link tracking call, the visit is not considered a bounce"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/bounce-rate.md
    quotes:
      - "divided by [Entries](entries.md)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/single-page-visits.md
    quotes:
      - "contained only a single value for the entire visit"
      - "A visit still qualifies as a single page visit if a visitor fires link tracking calls"
      - "If a visitor reloads the page, it disqualifies as a single page visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/single-access.md
    quotes:
      - "shows the number of visits where the applicable reporting dimension contained only a single value for an entire visit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/reloads.md
    quotes:
      - "dimension contains the same value as the previous hit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/searches.md
    quotes:
      - "shows the number of hits that match Adobe's external search detection"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/custom-events.md
    quotes:
      - "Counts the number of hits where the matching custom event"
      - "Sums the numeric value assigned to the event in the `events` variable"
      - "Applies currency conversion against that day's exchange rate, then sums the numeric value assigned to each hit"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/overview.md
    quotes:
      - "it is likely either a [custom event](custom-events.md) or a [calculated metric]"
      - "click the information icon to determine its formula"
      - "A basic report shows rows of string values (dimension), against a column of numeric values (metric)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/time-spent.md
    quotes:
      - "time spent on the last hit of a visit cannot be known"
      - "uses the sequences that include a dimension item"
      - "The **numerator** in all time spent calculations is total seconds spent"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/time-spent-per-visit.md
    quotes:
      - "`divided by (`[`[Visits]`](visits.md) `minus` [`[Bounces]`](bounces.md)`)`"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/terms.md
    quotes:
      - "Stores a custom value for a single hit."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/orders.md
    quotes:
      - "This metric counts the number of hits where `purchase` exists"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/units.md
    quotes:
      - "sum the 'Quantity' field within the [`products`]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/revenue.md
    quotes:
      - "sum the 'Price' field within the [`products`]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "Count the total number of rows"
      - "Count the number of rows where a value is in `post_pagename` or `post_page_url`"
order: 2
---

In Adobe Analytics, **occurrences** counts every hit where a dimension had a value, whether the hit set it or it persisted from an earlier one.[^1] **Instances** counts only the hits that set the value themselves.[^2] Metrics are the number columns of a report; dimensions are the rows.[^16]

## Occurrences vs instances

| Metric | Page views, `s.t()` | Link hits, `s.tl()` | Hits where an eVar value persists |
|---|---|---|---|
| **Occurrences**[^1] | Yes | Yes | Yes |
| **Instances**[^2] | Yes | Yes | No |
| **Page Views**[^3] | Yes | No | Yes |
| **Page Events**[^4] | No | Yes | Adobe does not say |

Adobe's example: a visitor searches once, which sets eVar1, then views five more pages. The report shows one instance and six occurrences.[^2]

Here is a visit with a link click in it. eVar1 holds the search term and has not expired.

| Hit | Call | Sets eVar1? | Occurrences | Instances | Page Views |
|---|---|---|---:|---:|---:|
| Search results | `s.t()` | Yes, "boots" | 1 | 1 | 1 |
| Product page | `s.t()` | No, persists | 1 | 0 | 1 |
| Size guide click | `s.tl()` | No, persists | 1 | 0 | 0 |
| Cart | `s.t()` | No, persists | 1 | 0 | 1 |
| **Total for "boots"** | | | **4** | **1** | **3** |

Which one to use:

- **How many times was this searched, clicked or shown?** Instances.
- **How much activity happened while this value applied?** Occurrences.
- **How many pages were seen?** Page Views.

A prop holds its value for one hit only,[^19] so for a prop the two should be about equal. A large gap on an eVar means the value persists for a long time. Check its [expiration](doc:adobe-analytics/setup/props-and-evars) before you blame the tag.

Workspace adds Occurrences by itself when you drag a dimension onto an empty canvas,[^1] so the first number people see is often the wrong one for an eVar. Replace it.

## Page events are link clicks

**Page Events** counts link tracking calls of every type: custom, download and exit. Page views are left out.[^4] It is not a count of success events, and it has nothing to do with `s.events`. For those, see [events](doc:adobe-analytics/reference/events).

## Traffic metrics

| Metric | Counted from |
|---|---|
| Page Views | Every `s.t()` call or Web SDK page view; link hits are left out[^3] |
| Visits | Runs of hits from one visitor. A visit ends after 30 minutes without a hit, 12 hours of activity, 2,500 hits, or more than 100 hits in its first 100 seconds[^5] |
| Unique Visitors | Distinct visitor IDs. With Cross-Device Analytics it becomes Unique Devices[^6] |
| Searches | Hits that arrived from an external search engine Adobe recognizes[^14] |
| Reloads | Hits whose page is the same as on the hit before[^13] |

Do not add up visits across rows. One visit can contain several values, so it counts in several rows.[^5] The 30-minute timeout can be shortened for a report suite but not lengthened; a virtual report suite can use another value.[^5]

## Entry, exit and bounce metrics

| Metric | Counted from |
|---|---|
| Entries | First value of a dimension in a visit[^7] |
| Exits | Last value of a dimension in a visit[^8] |
| Bounces | Visits with exactly one hit. A single link hit is enough to prevent a bounce[^9] |
| Bounce Rate | Bounces divided by entries, not by visits[^10] |
| Single Page Visits | Visits that saw only one page, whatever links were tracked. If the project counts repeat instances, a reload disqualifies the visit[^11] |
| Single Access | The same idea for whichever dimension is in the report[^12] |

If the site sends a link hit on nearly every page, such as a scroll or video event, bounces fall to almost nothing. Report Single Page Visits instead.

## Time spent metrics

Time spent is the gap between one hit and the next. The last hit of a visit has none, and neither does a bounce.[^17]

| Metric | Formula |
|---|---|
| Time Spent per Visit | Total seconds ÷ (visits − bounces)[^18] |
| Average Time on Site | Total seconds ÷ sequences, where a sequence is a run of hits with the same value. The last hit of a visit is left out[^17] |

The two can disagree widely for a single page and still both be right.

## Conversion metrics

| Metric | Counted from |
|---|---|
| Orders | Hits with the `purchase` event[^20] |
| Units | Sum of the quantity field in the products string on those hits[^21] |
| Revenue | Sum of the price field on those hits[^22] |
| Counter event | Hits that contain the event,[^15] unless you [send a count](doc:adobe-analytics/reference/events#counter-numeric-and-currency-events) with it |
| Numeric event | Sum of the values sent[^15] |
| Currency event | Sum of the values sent, converted at that day's exchange rate[^15] |

## A metric that is not on this page

If a name in your report is in neither these tables nor Adobe's documentation, it is probably a custom event your company named, or a [calculated metric](doc:adobe-analytics/use/calculated-metrics). For a calculated metric, the information icon shows the formula.[^16]

## Count them in a data feed

Adobe's recipe for occurrences is the total number of rows, and for page views the rows with a value in `post_pagename` or `post_page_url`.[^23] Remove [the rows Workspace leaves out](doc:adobe-analytics/use/data-feeds#rows-workspace-leaves-out) first.

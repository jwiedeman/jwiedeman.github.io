---
title: Views and filters
summary: A view was a separate set of reports from one property, shaped by filters that permanently changed its data. GA4 has no views.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2649553
    quotes:
      - "Any data you send to an Analytics property automatically appears in all views associated with that property."
      - "Other Analytics reporting tools, like Goals, Segments, and Alerts are all applied to individual views."
      - "You can also restrict user access to specific views"
      - "Analytics automatically creates one unfiltered view for every property"
  - url: https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/analytics.v3.json
    quotes:
      - "The currency type associated with this view (profile), defaults to USD."
      - "Time zone for which this view (profile) has been configured."
      - "The query parameters that are excluded from this view (profile)."
      - "The site search query parameters for this view (profile)."
  - url: https://support.google.com/analytics/answer/1009618
    quotes:
      - "You should leave this original view unfiltered, so that you always have a view in which you can see all the data."
      - "that view will show data from June 1 forward, but will not show any data collected prior to June 1"
      - "If you delete a view, that specific perspective of the data is gone forever."
  - url: https://support.google.com/analytics/answer/1033162
    quotes:
      - "This type of filter excludes log file lines (hits) that match the Filter Pattern."
      - "All non-matching hits are ignored"
      - "Converts the contents of the field into all uppercase or all lowercase characters."
      - "search for a pattern within a field and replace the found pattern with an alternate form"
      - "This type of filter allows you to build a field from one or two other fields."
      - "exclude traffic from particular IP addresses, include only data from specific subdomains or directories"
      - "Filters are destructive."
      - "Filters require up to 24 hours before they are applied to your data."
      - "Filters are account-level objects."
      - "any other views that use the filter are also affected by the change"
      - "the hit will be processed as if there was no filter"
  - url: https://support.google.com/analytics/answer/1034832
    quotes:
      - "If you apply multiple Include Filters, the hit must match every applied Include Filter in order to save the hit."
  - url: https://support.google.com/analytics/answer/1034823
    quotes:
      - "By default, view filters are applied to the data in the order in which the filters were added."
  - url: https://support.google.com/analytics/answer/1009671
    quotes:
      - "Reduce the number of possible values in the Page dimension by filtering out any dynamic session/customer ID variables"
  - url: https://support.google.com/analytics/answer/2853423
    quotes:
      - "You can create up to five Content Groupings."
      - "You create Content Groupings at the view level"
  - url: https://support.google.com/analytics/answer/3123666
    quotes:
      - "User-ID data can appear only in a dedicated User-ID view."
      - "User-ID Views can't be converted to standard views, and standard views cannot be converted"
  - url: https://support.google.com/analytics/answer/9964640
    quotes:
      - "does not require a separate User-ID reporting view"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Google Analytics properties currently do not support filters, while data in Universal Analytics reporting may be subject to view filters that exclude data."
      - "Data filters: Create include/exclude filters for internal and developer traffic."
      - "Create fully-functional properties that are subsets of the data in your 360 properties."
      - "Event modifications and custom events: Modify event names and parameters."
order: 6
---
Every hit sent to a property went to all its views. Each view then had its own goals, segments, alerts and permissions,[^1] and its own time zone and currency.[^2] Older pages call a view a **profile**, and so does the old management API.[^2]

A new property started with one unfiltered view,[^1] and Google advised leaving that one alone.[^3] A sensible set was three:

1. **Unfiltered**, never touched, as a backup.
2. **Test**, where new filters were tried.
3. **Main**, used for reporting.

## What a filter could do

These were the types Google listed.[^4]

| Type | Effect |
|---|---|
| Exclude | Dropped matching hits |
| Include | Dropped everything that did not match. With two include filters a hit had to match both[^5] |
| Lowercase, uppercase | Merged `/About` and `/about` |
| Search and replace | Rewrote a value |
| Advanced | Built one field from one or two others, such as hostname plus path |

Common uses were leaving out office traffic by IP address, keeping one subdomain or folder,[^4] and adding the hostname to page paths.

## What caught people out

- **Filters were destructive.** A wrong one lost data for good in that view.[^4]
- **Nothing was retroactive.** A new view showed data from the day it was created,[^3] and a filter could take 24 hours to start.[^4]
- **Order mattered.** Filters ran in the order they were added, unless you changed it.[^6]
- **Filters were shared.** They belonged to the account, so editing one changed every view that used it.[^4]
- **A missing field skipped the filter.** A hit without a hostname passed straight through a hostname filter.[^4]
- **Deleting a view deleted its data.**[^3]

View settings also removed unwanted query parameters and defined [site search](doc:universal-analytics/use/reports).[^2] Session IDs left in addresses could cause an [(other) row](doc:universal-analytics/reference/limits#other-rows).[^7] Up to five content groupings could be defined per view.[^8]

## User-ID views

Data for signed-in people could only be seen in a special User-ID view. It could not be converted to or from a normal view.[^9] GA4 needs no separate view for it.[^10]

## When you read old exports

Ask which view the file came from. Two exports for the same site and month can both be right and still disagree, because they came from views with different filters.

## In GA4

GA4 has no view filters.[^11] These are the nearest replacements; the first three are named in Google's comparison.[^11]

| View was used for | GA4 alternative |
|---|---|
| Removing office traffic | [Data filter](doc:google-analytics/setup/filter-traffic) |
| One subdomain or country | Subproperty in 360; otherwise a comparison or report filter |
| Lowercasing or rewriting values | Event modification, or fix the value before sending it |
| Limiting who sees what | Separate property; subproperty in 360 |
| A backup | [BigQuery export](doc:google-analytics/setup/bigquery-export) |

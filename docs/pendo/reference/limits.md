---
title: Limits
summary: Pendo's limits on IDs, metadata, Track Events, event age, exclude lists, deletion requests, retention and the free plan, with what happens when you pass each one.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
    quotes:
      - "Pendo supports up to 5,000 different named Track Events per Pendo app"
      - "If event properties exceed 512 bytes, event properties JSON too large displays in the Pendo UI"
      - "Keep names under 32 characters"
      - "the total number of unique values might exceed 50,000. Although there's no hard limit"
      - "20 properties can cause performance issues if the strings are large, and 50 properties are likely to cause performance issues"
      - "when submitted event property maps exceed 25KB or the application's configured MaxEventPropertyBytes"
      - "The timestamp exceeds seven days"
  - url: https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
    quotes:
      - "Deleted Track Events don't count toward the 5,000 Track Event limit"
      - "the entire map is discarded and replaced with a system-generated property named error"
  - url: https://support.pendo.io/hc/en-us/articles/21326198721563-Choose-IDs-and-metadata
    quotes:
      - "Visitor ID values are limited to 128 bytes in size. Larger values are truncated"
  - url: https://support.pendo.io/hc/en-us/articles/360046272771
    quotes:
      - "The total size of the metadata passed during initialization must be less than 64 KB"
      - "it'll be dropped by the web SDK"
  - url: https://support.pendo.io/hc/en-us/articles/7710433678619-Event-properties
    quotes:
      - "Your subscription can have up to 1,000 unique custom event properties"
  - url: https://support.pendo.io/hc/en-us/articles/10508118459035-Pendo-data-processing-and-visibility
    quotes:
      - "After 90 minutes, unsent events are discarded"
  - url: https://support.pendo.io/hc/en-us/articles/360032209171-Exclude-and-include-lists
    quotes:
      - "You can add up to 10,000 unique items to your exclude lists. This is a global limit across all four lists"
      - "we don't recommend exceeding 5,000 items"
  - url: https://support.pendo.io/hc/en-us/articles/13857784403611-Bulk-delete-accounts-and-visitors-through-the-API
    quotes:
      - "Each batch request can delete up to 500 visitors or accounts"
      - "more than once per second, there's a significant likelihood of returning errors"
      - "it can take up to 21 days"
  - url: https://engageapi.pendo.io/api/collections/16265887/Tzm6jvKG?segregateAuth=true&versionTag=latest
    quotes:
      - "Any calls that takes longer will timeout with a <code>408 Request Timeout</code>"
      - "the call is limited to five (5) minutes"
  - url: https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
    quotes:
      - "up to 10 at a time"
  - url: https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
    quotes:
      - "Pendo retains subscription raw event data for a period of 7 years (84 months)"
      - "Replays are automatically deleted after 30 days, or 90 days if your subscription includes extended retention"
      - "limited to 1 year (12 months) for Pendo Free"
  - url: https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
    quotes:
      - "Pendo Free has a limit of 500 monthly active users (MAUs)"
      - "based on a random sampling of 500 visitors"
  - url: https://support.pendo.io/hc/en-us/articles/360032202751-Anonymous-visitors
    quotes:
      - "which defaults to 100 days of inactivity"
  - url: https://support.pendo.io/hc/en-us/articles/57215017328667
    quotes:
      - "you can add up to six custom categories, for a total of 10"
order: 2
---

## What your code sends

| Limit | Value | Past it |
|---|---|---|
| Visitor ID | 128 bytes | Cut off[^3] |
| Metadata in `initialize()` | 64 KB | Dropped if still too large when compressed[^4] |
| Named Track Events | [[fact:pendo#track_event_limit]] | Deleted ones do not count[^2] |
| Track Event `properties` | [[fact:pendo#track_properties_limit]] | "event properties JSON too large"[^1] |
| Event property map | 25 KB by default | All properties replaced by one called `error`[^2] |
| Property name | Under 32 characters | Not shown in Pendo[^1] |
| Custom event properties | 1,000 per subscription[^5] | |
| Event timestamp | 7 days old | Not processed[^1] |
| Events held while a web app is offline | 90 minutes | Discarded[^6] |
| Unused anonymous ID | 100 days by default | The person gets a new one[^13] |

Pendo's pages give both 512 bytes and 25 KB for Track Event properties and do not explain how they fit together. Stay under 512.

Two softer ones: reports slow down when a property has more than about 50,000 distinct values, and events with 50 properties are likely to cause trouble.[^1]

## Administration and API

| Limit | Value | Past it |
|---|---|---|
| Exclude lists | 10,000 entries in total; 5,000 advised[^7] | Slower analytics |
| Cookie consent categories | 10 per app[^14] | |
| Invitations | 10 emails at a time[^10] | |
| Bulk deletion | 500 IDs per request, one request a second | Errors[^8] |
| Deletion time | Up to 21 days[^8] | |
| Bulk metadata update | 5 minutes per call | 408 timeout[^9] |

## Plan and retention

| Limit | Value | Past it |
|---|---|---|
| Free plan | [[fact:pendo#free_mau]] | Sampled reports, no new guides or segments[^12] |
| History shown on Free | 12 months | Kept but hidden[^11] |
| Raw events | [[fact:pendo#raw_retention]] | Deleted[^11] |
| Session replays | 30 days, or 90 with extended retention | Deleted[^11] |

The MAU limit applies to paid plans as well; [plans](doc:pendo/admin/plans#going-over-the-limit) explains the sampling.

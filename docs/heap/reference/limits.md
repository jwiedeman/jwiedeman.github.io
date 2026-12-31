---
title: "Limits and quotas"
summary: Heap's documented limits on names, property sizes, identities, server request rates, batches, sessions, history and cookies.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/api-reference
    quotes:
      - "Limited to 255 characters."
      - "Keys must be a string fewer than 512 characters and values must be an array, boolean, number or string fewer than 1024 characters."
      - "Must be fewer than 255 characters."
      - "values must be a boolean, number or string fewer than 1024 characters"
  - url: https://developers.heap.io/reference/track-1.md
    quotes:
      - "The name of the server-side event. Limited to 1024 characters."
      - "Requests are limited to 30 requests per 30 seconds per identity per app_id."
      - "any characters beyond this limit will be truncated"
      - "Each key and property must either be a number or string with fewer than 1024 characters."
      - "Case-sensitive string, limited to 255 characters."
  - url: https://developers.heap.io/reference/bulk-track
    quotes:
      - "a max of 1000 events per request"
      - "Requests are limited to 1000 events per minute per identity per app_id and 15,000 events per minute per app_id."
  - url: https://developers.heap.io/reference/bulk-add-user-properties
    quotes:
      - "with a max of 1000 users per request"
  - url: https://developers.heap.io/reference/bulk-add-account-properties
    quotes:
      - "There is a max of 1000 accounts per request."
  - url: https://developers.heap.io/reference/identify-1.md
    quotes:
      - "we limit the number of identities mapped to a user_id to 1"
      - "We also limit the number of user_ids mapped to an identity to 10, over a one-month period."
  - url: https://developers.heap.io/reference/user-deletion
    quotes:
      - "Up to 10,000 users can be submitted in a single request."
  - url: https://www.heap.io/pricing
    quotes:
      - "Up to 10k monthly sessions"
      - "On web, a session ends after 30 minutes of pageview inactivity from the user."
      - "On mobile, a session ends after 5 minutes of inactivity"
      - "6 months data history"
      - "12 months data history"
      - "1 Year (Add-on Additional Years)"
      - "Extend your analysis capabilities out to 3 years."
  - url: https://docs.contentsquare.com/en/web/cookies/
    quotes:
      - "13 months minus a day"
      - "Contains all metadata related to user/session"
  - url: https://developers.heap.io/reference/addeventproperties
    quotes:
      - "there is a 4k limit on the sum of cookies per domain, and that properties may be dropped if the limit is exceeded"
      - "All properties (keys and values) must be less than 4096 character in total, or they'll be dropped silently."
  - url: https://developers.heap.io/docs/plugin-framework
    quotes:
      - "Max duration is 5000 milliseconds."
  - url: https://developers.heap.io/reference/add-user-properties.md
    quotes:
      - "Requests are limited to 30 requests per 30 seconds per identity per app_id"
  - url: https://developers.heap.io/reference/adduserproperties
    quotes:
      - "with the value being 255 characters or fewer"
      - "Requests are limited to 30 requests per 30 seconds per identity per app_id"
order: 2
---

Heap allows 255 characters for an event name in the browser,[^1] 30 server Track requests per 30 seconds for one identity,[^2] and 1,000 events in a bulk request.[^3]

## Names and values

| Limit | Value |
|---|---|
| Event name, browser | 255 characters[^1] |
| Event name, server Track | 1,024 characters[^2] |
| Property key, browser | Fewer than 512 characters[^1] |
| Property value, browser | Fewer than 1,024 characters[^1] |
| User property value, browser | Heap's pages disagree: 255 characters or fewer,[^13] or fewer than 1,024[^1] |
| Property key and value, server Track | Fewer than 1,024 characters each[^2] |
| Array property, server | Joined with `\|\|`, cut at 1,024 characters[^2] |
| Identity | 255 characters on the server and case-sensitive;[^2] fewer than 255 in the browser[^1] |

An event name longer than 255 characters can therefore exist only if it came from a server. Keep names under the browser limit so both sides can use them.

## Server APIs

| Limit | Value |
|---|---|
| Track | 30 requests per 30 seconds, per identity and environment[^2] |
| Add User Properties, server or browser | 30 requests per 30 seconds, per identity and environment[^12][^13] |
| Bulk Track, per request | 1,000 events[^3] |
| Bulk Track, per minute | 1,000 events per identity; 15,000 per environment[^3] |
| Bulk user properties | 1,000 users per request[^4] |
| Bulk account properties | 1,000 accounts per request[^5] |
| Identify | One identity per user ID; 10 user IDs per identity in a month[^6] |
| User deletion | 10,000 users per request[^7] |

## Browser

| Limit | Value |
|---|---|
| Heap cookies | 13 months minus a day[^9] |
| Properties set with `addEventProperties` | Under 4,096 characters in total, keys and values, or they are dropped silently. They also share about 4 KB with all other cookies on the domain[^10] |
| Blocking plugin (adapter) | Can hold events for at most 5 seconds[^11] |

## Account

| Limit | Value |
|---|---|
| Web and mobile session | Ends after [[fact:heap#session_timeout]][^8] |
| Free plan | [[fact:heap#free_sessions]][^8] |
| History in the app | [[fact:heap#history_by_plan]][^8] |

We found no maximum number of defined events or properties in Heap's developer documentation. What to do about the rate limits is covered in [server-side collection](doc:heap/setup/server-side).

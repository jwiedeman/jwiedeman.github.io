---
title: Server-side Track Events and APIs
summary: Post Track Events to your region's /data/track endpoint with the app's shared secret, using the same visitor and account IDs as the browser; other API work uses an integration key.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/360032294291-Configure-Track-Events
    quotes:
      - "Settings > Subscription settings > Applications, selecting the relevant app, then selecting Show next to Track Event shared secret"
      - "Each app has its own shared secret"
      - "The new secret replaces the old one immediately"
      - "Pendo Support generates new Track Event shared secrets"
      - "return a 401 Unauthorized response, and Pendo doesn't record those events"
      - "Events with past timestamps won't be processed during the regular hourly intervals"
      - "The timestamp exceeds seven days"
      - "The timestamp occurred before the application's first recorded event"
      - "The timestamp occurred before the name was defined"
      - "can't exceed 512 bytes"
      - "isn't reflected in tables, reports, dashboards, and Track Events"
  - url: https://engageapi.pendo.io/api/collections/16265887/Tzm6jvKG?segregateAuth=true&versionTag=latest
    quotes:
      - "https://data.pendo.io/data/track"
      - "https://data.eu.pendo.io"
      - "https://us1.data.pendo.io"
      - "https://data.jpn.pendo.io"
      - "https://data.au.pendo.io"
      - "key:x-pendo-integration-key,value:<Pendo_trackEventSecret_Key>"
      - "Access to this API is dependent on your level of service with Pendo"
      - "for system events that are not associated with a browser session"
  - url: https://support.pendo.io/hc/en-us/articles/360032294151-Track-Events
    quotes:
      - "The API call must include the relevant Visitor and Account IDs, which must match the web events for those users"
  - url: https://support.pendo.io/hc/en-us/articles/9491198203547
    quotes:
      - "Settings > Integrations > Integration keys"
      - "The integration key provides access to all applications in the Pendo subscription"
      - "An integration key's value is only displayed at the time of creation"
  - url: https://support.pendo.io/hc/en-us/articles/360032203171-Time-on-page-and-app-calculations
    quotes:
      - "By default, this setting is turned off, and Track Events don't count toward time calculations"
      - "The Track Event counts as a proxy for application usage and is included in the MAU metric"
      - "It's not possible to turn this on for only some Track Events and not others"
      - "Track Events only count toward time calculations if they're received while this setting is turned on"
  - url: https://support.pendo.io/hc/en-us/articles/16193784369691-Use-Track-Events-in-non-web-environments
    quotes:
      - "In-app messaging capabilities such as guides, polls, NPS, or the Resource Center"
      - "you should enable this setting so that each track event is treated as visitor activity"
  - url: https://support.pendo.io/hc/en-us/articles/10038502353051
    quotes:
      - "If you use an Include List, you must add _apitrackevent_ to the allowed list"
  - url: https://support.pendo.io/hc/en-us/articles/28403116836763-Send-server-side-Track-Events-from-Twilio-Segment-to-Pendo
    quotes:
      - "The Webhooks (Actions) destination sends server-side Track Events"
      - "This is to avoid sending the same client-side Track Events twice"
      - "This stops us from being able to automatically associate Account ID with groupId"
order: 6
---

Send events from your server for things the browser never sees: a scheduled export, an API call, an email. They join a person's history only if the visitor and account IDs match exactly what the [install script](doc:pendo/setup/install) sends.[^3]

## Two kinds of secret

| Key | Used for | Where |
|---|---|---|
| **Track Event shared secret** | Sending Track Events; one per app | **Settings → Subscription settings → Applications → your app → Show** next to it[^1] |
| **Integration key** | Everything else: metadata, queries, deletions; opens every app in the subscription | **Settings → Integrations → Integration keys**[^4] |

Both travel in a header called `x-pendo-integration-key`, which is why they get mixed up.[^2] An integration key is shown once, when you create it.[^4] API access depends on your plan.[^2]

## Send an event

```bash
curl -X POST https://data.pendo.io/data/track \
  -H "content-type: application/json" \
  -H "x-pendo-integration-key: YOUR_TRACK_EVENT_SHARED_SECRET" \
  -d '{
    "type": "track",
    "event": "Export finished",
    "visitorId": "VISITOR_ID",
    "accountId": "ACCOUNT_ID",
    "timestamp": '"$(date +%s)"'000,
    "properties": { "format": "pdf" }
  }'
```

Not run against Pendo; it follows the API reference. The hosts are:[^2]

| Region | Host |
|---|---|
| US | `data.pendo.io` |
| EU | `data.eu.pendo.io` |
| US1 | `us1.data.pendo.io` |
| Japan | `data.jpn.pendo.io` |
| Australia | `data.au.pendo.io` |

You can add a `context` object with the user's IP, user agent and URL when the event belongs to a browser session. Leave it out for system events.[^2]

## Timing rules

`timestamp` is in milliseconds and should be now. A past time waits for Pendo's daily and weekly reprocessing. An event is dropped if it is more than seven days old, or older than the event name or the app's first event.[^1] So you cannot backfill history, and a retry queue must drain within a week.

The size and naming limits are the same as [in the browser](doc:pendo/setup/track-events#send-a-track-event).

## Events arrive but nobody is active

**Count Track Events as time in app** is an app setting that is off by default.[^5] While it is off, a visitor known only from server events is missing from tables and reports.[^1] Turn it on when Track Events are all you have, as with a desktop or TV app.[^6] It applies to every Track Event in the app but not to events already received, and those visitors then count toward your MAU limit.[^5]

If you use a server host include list, add `_apitrackevent_` to it, or server events are filtered out.[^7]

Track Events cannot show guides or surveys in such an app.[^6]

## Rotate the secret

Only support can issue a new shared secret, and the old one stops at that moment. Requests that still use it get a 401 and are not recorded. Keep the secret in configuration you can change without a deploy, and queue anything that returns 401 to send again.[^1]

## Through Twilio Segment

Segment sends server events through its **Webhooks (Actions)** destination, not the Pendo Web one. If you run both, turn off Send Track Event in Pendo Web or browser events arrive twice. Then add `groupId` to the properties of your browser calls, since Pendo no longer fills in the account by itself.[^8]

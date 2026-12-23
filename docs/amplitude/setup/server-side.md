---
title: "Server-side collection"
summary: "Send events from your servers with a server SDK or the HTTP V2 API, using the browser's user and device IDs, and put an insert_id on each event so retries do not count twice."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/data/client-side-vs-server-side
    quotes:
      - "Node.js SDK. Go SDK. Python SDK. Java SDK."
      - "especially for programming languages Amplitude's SDKs don't support, like PHP"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "Send the time parameter in each event as milliseconds since epoch. Any other format (such as ISO format) results in a 400 Bad Request response."
      - "Amplitude ignores subsequent events sent with the same insert_id on the same device_id (if the event has a device_id value) in each app within the past 7 days."
      - "If a device_id isn't sent with the event, then it's set to a hashed version of the user_id."
      - "Pause sending events for that user or device for 30 seconds, then retry."
      - "wait 60 seconds before you resend events"
      - "Split your events array payload into multiple requests and try again."
      - "If you retry the request, the retry could duplicate the events."
      - "One of user_id or device_id is required, and the event_type is required."
      - "Include properties like session_id at the top level of the event payload. Otherwise, Amplitude can't map the value correctly."
      - "Use $remote to use the IP address on the upload request."
      - "then the revenue value is (price x quantity)"
  - url: https://amplitude.com/docs/apis/analytics/batch-event-upload
    quotes:
      - "The Batch Event Upload API uses the /batch path."
      - "Send a JSON body with your project API key and an events array."
  - url: https://amplitude.com/docs/get-started/what-is-amplitude
    quotes:
      - "you have to manage session IDs yourself when using HTTP APIs"
  - url: https://amplitude.com/docs/data/troubleshooting/missing-data
    quotes:
      - "setting any one of these fields automatically resets all others"
      - "Setting any of these fields resets all other property values to null unless you set them explicitly for the same event."
  - url: https://amplitude.com/docs/data/data-backfill
    quotes:
      - "Because no way exists to undo an import, create a test project"
      - "Historical user property values overwrite current live values during a backfill."
      - "\"$skip_user_properties_sync\": true"
      - "The event has only the user properties sent with the event"
      - "it can take up to 48 hours to appear in some parts of Amplitude"
      - "Amplitude double-counts users"
      - "Amplitude guarantees that it processes events in the order it receives them"
      - "the order in which events are uploaded matters"
      - "Events in the backfill count toward your monthly event volume."
  - url: https://amplitude.com/docs/get-started/identify-users
    quotes:
      - "Server SDKs don't store a user ID. Pass user_id with each event and Identify call instead."
  - url: https://amplitude.com/docs/data/privacy-and-consent-implementation/additional-considerations
    quotes:
      - "server-side tracking of authenticated users doesn't trigger ePrivacy Directive requirements"
      - "Your legal team should confirm"
order: 6
---

Send from the server what the browser cannot know or might lose, such as a renewal, a refund or a paid invoice. [Server-side tracking](doc:concepts/tracking/server-side-tracking) covers when that is worth it in general.

Amplitude has server SDKs for Node.js, Python, Java and Go. For anything else, PHP included, call the API.[^1]

## Endpoints

| API | US | EU | Use for |
|---|---|---|---|
| HTTP V2 | [[fact:amplitude#http_v2_us]] | [[fact:amplitude#http_v2_eu]] | Live events |
| Batch Event Upload[^3] | `https://api2.amplitude.com/batch` | `https://api.eu.amplitude.com/batch` | High volume, history |

Both take the project API key and an `events` array in a JSON body,[^3] so you can switch by changing the address.

```bash
curl -X POST https://api2.amplitude.com/2/httpapi \
  -H "Content-Type: application/json" \
  -d '{"api_key":"AMPLITUDE_API_KEY","events":[{
        "user_id":"USER_ID",
        "event_type":"Subscription Renewed",
        "time":1797000000000,
        "insert_id":"9f1c2d3e-0000-4000-8000-000000000001",
        "event_properties":{"plan":"pro"}}]}'
```

This follows Amplitude's format and was not run. Each event needs an `event_type` and a `user_id` or `device_id`. `time` must be in milliseconds since 1970, and an ISO date gets a 400.[^2]

## Join the browser's events

Use the same `user_id` as the browser, on every call, because server SDKs do not remember one.[^7] For someone who has not logged in, send `amplitude.getDeviceId()` from the page to your server and pass it as `device_id`. If you send only a `user_id`, Amplitude makes a device ID from it.[^2]

Nothing manages sessions for you here.[^4] To place an event in the visitor's session, pass the browser's session ID as `session_id`, at the top level of the event and not inside `event_properties`.[^2]

Location and device have two traps:

- `"ip": "$remote"` means the address of whoever sent the request.[^2] From your server that is your data center. Send the visitor's address instead, or leave it out.
- Fields come in sets. If you send only `country`, then city, region and market area are cleared. If you send only `platform`, the other device fields are.[^5]

For revenue, do not send `price`, `quantity` and a different `revenue` total together. Price times quantity wins.[^2]

## Stop duplicates

Give every event an `insert_id` and reuse it when you retry. Amplitude ignores a repeat with the same `insert_id` and device ID for seven days.[^2] A 500, 502 or 504 does not tell you whether the event was saved, so without the ID a retry may count twice.[^2]

## Limits and retries

The numbers are on the [limits page](doc:amplitude/reference/limits#uploads). What to do:

| Response | Do this[^2] |
|---|---|
| 413 | Split the request |
| 429 for a user or device | Pause that user or device for 30 seconds |
| 429 for the project | Wait 60 seconds |

Send one user's events in order. Amplitude stamps the current user properties on each event as it arrives, and it processes them in the order received.[^6]

## Load history

There is no undo, so try a few days in a test project first.[^6] Then watch for these:

- Old user property values overwrite today's. Add `"$skip_user_properties_sync": true` to each event to prevent it. Such an event carries only the user properties you send with it.
- If the old user IDs differ from the current ones, people are counted twice.
- Events 30 or more days old can take 48 hours to show everywhere.
- The events count toward this month's volume.[^6] On an [MTU plan](doc:amplitude/admin/plans#events-or-mtus) the people do too.

## Consent

Amplitude says server-side tracking of logged-in users does not touch the visitor's device, and so in many places falls outside the [ePrivacy](doc:concepts/compliance/eprivacy-directive) cookie rule. It also says to have your lawyers confirm that.[^8] Data protection law still applies to what you store.

---
title: Server-side collection
summary: Send events, identities and user or account properties to Heap's HTTP APIs from a server, naming each user by identity or Heap user ID and using an idempotency key to stop duplicates.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/reference/track-1.md
    quotes:
      - "Requests are limited to 30 requests per 30 seconds per identity per app_id."
      - "It is required that you use either the identity or user_id param, but not both."
      - "Please note: fetch, jQuery, and XMLHttpRequest options are not currently supported."
      - "https://c.eu.heap-api.com/api/track"
      - "Do not use user_id, session_id, or screen_name as keys inside the properties object."
      - "Upon ingestion, array values are converted to strings with a || delimiter."
      - "The converted string value can be up to 1024 characters, any characters beyond this limit will be truncated."
      - "Subsequent calls with the same idempotency key will not update data."
      - "Defaults to the current time if not provided."
      - "The environment ID corresponding to one of your environments."
      - "If no such identity exists, then a new user will be created with that identity. Case-sensitive string, limited to 255 characters."
      - "We recommend using this for events that need to exactly match your backend"
      - "An identifier corresponding to a user's session"
      - "The user_id must be the string representation of a number between zero and 2^53 - 1."
  - url: https://developers.heap.io/reference/bulk-track
    quotes:
      - "an events array of objects with a max of 1000 events per request"
      - "Requests are limited to 1000 events per minute per identity per app_id and 15,000 events per minute per app_id."
  - url: https://developers.heap.io/reference/identify-1.md
    quotes:
      - "https://c.eu.heap-api.com/api/v1/identify"
      - "all events associated with the provided user_id are migrated to the user with the provided identity"
      - "we limit the number of identities mapped to a user_id to 1"
      - "We also limit the number of user_ids mapped to an identity to 10, over a one-month period."
      - "The environment ID of your Main Production project."
  - url: https://developers.heap.io/reference/add-user-properties.md
    quotes:
      - "https://c.eu.heap-api.com/api/add_user_properties"
      - "If the identity does not exist in Heap, Heap will create it as a user but with no events."
      - "Requests are limited to 30 requests per 30 seconds per identity per app_id"
      - "you must send the key lowercase as per the example above"
      - "Please note: fetch, jQuery, and XMLHttpRequest options are not currently supported."
      - "calls cannot be named all casings of id"
      - "The environment ID of your Main Production project."
      - "will overwrite the previous property if one already exists with the same name"
  - url: https://developers.heap.io/reference/add-account-properties.md
    quotes:
      - "https://c.eu.heap-api.com/api/add_account_properties"
      - "Please note: fetch, jQuery, and XMLHttpRequest options are not currently supported."
      - "You will need to configure the Account ID setting before using this API to send your account data into Heap."
  - url: https://developers.heap.io/reference/bulk-add-user-properties
    quotes:
      - "with a max of 1000 users per request"
  - url: https://developers.heap.io/reference/bulk-add-account-properties
    quotes:
      - "There is a max of 1000 accounts per request."
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Lowercased email-like identity input before processing"
      - "[5.3.20] - 2026-12-17"
  - url: https://developers.heap.io/reference/server-side-apis-overview
    quotes:
      - "Delete users from your Heap workspace (auth token required)"
      - "you must send server-side API calls to https://c.eu.heap-api.com instead of https://heapanalytics.com"
order: 6
---

Send an event from your server when it must match your records exactly, such as an order or a renewal,[^1] or when it happens with no browser open. The call must come from server code: for Track and the property APIs, Heap says that `fetch`, jQuery and `XMLHttpRequest`, the ways a browser would call them, are not supported.[^1][^4][^5]

## Endpoints

| API | US address | Batch size |
|---|---|---|
| Track[^1] | [[fact:heap#server_track_url]] | 1,000 events in an `events` array[^2] |
| Identify[^3] | `https://heapanalytics.com/api/v1/identify` | |
| User properties[^4] | `https://heapanalytics.com/api/add_user_properties` | 1,000 users in a `users` array[^6] |
| Account properties[^5] | `https://heapanalytics.com/api/add_account_properties` | 1,000 accounts in an `accounts` array[^7] |

For an EU account, keep the path and replace the host with `c.eu.heap-api.com`.[^9] Account properties also need the Account ID setting configured in Heap first.[^5]

`app_id` in the request body is an environment ID.[^1] For Identify and user properties, Heap's reference asks for the Main Production one.[^3][^4] Only deletion requires an auth token,[^9] so anyone who reads the ID from your page source could send events under it. Do not treat Heap as a system of record for money.

## A minimal Track call

```bash
curl -X POST https://heapanalytics.com/api/track \
  -H "Content-Type: application/json" \
  -d '{
    "app_id": "YOUR_ENVIRONMENT_ID",
    "identity": "USER_ID",
    "event": "Subscription Renewed",
    "timestamp": "2026-12-22T09:03:11+00:00",
    "idempotency_key": "9f1c2d3e-0000-4000-8000-000000000001",
    "properties": { "plan": "pro" }
  }'
```

Not run; it follows Heap's reference. The rules that catch people out:[^1]

- Send `identity` or `user_id`, never both. `user_id` is the number `heap.getUserId()` returns in the browser, sent as a string. You can add a `session_id` as well.
- An unknown `identity` creates a new user instead of failing, so a typo produces a ghost profile.
- `timestamp` defaults to now. Set it when you send from a queue or backfill.
- Do not name a property `user_id`, `session_id` or `screen_name`.
- An array is stored as one string joined with `||` and cut at 1,024 characters.

## Match the browser's identity exactly

Identities are case-sensitive on the server.[^1] Since version 5.3.20, released December 17, 2026, heap.js lowercases identities that look like email addresses.[^8] If you identify people by email, lowercase it on the server too, or `Ana@example.com` from your backend and `ana@example.com` from the browser may become two people. A database ID avoids the problem. See [identify users](doc:heap/setup/user-id).

The server Identify call moves an anonymous user's events to an identity. Each `user_id` can get one identity, and each identity accepts at most 10 `user_id`s a month; Heap ignores the rest.[^3]

User properties overwrite the old value. To fill Heap's built-in Email property, the key must be lowercase `email`; `Email` creates a second property. A user property cannot be named `id` in any casing.[^4]

## Limits and duplicates

- **Track and user properties:** 30 requests per 30 seconds for one identity in one environment.[^1][^4]
- **Bulk Track:** 1,000 events a minute for one identity, and 15,000 a minute for the environment.[^2] Pace a backfill to that.
- **Retries:** send an `idempotency_key` with every event and reuse it when you retry. A repeat with the same key changes nothing, which also means you cannot correct an event by sending it again.[^1]

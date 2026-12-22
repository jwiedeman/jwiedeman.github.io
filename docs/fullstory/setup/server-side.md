---
title: Server-side events
summary: The v2 server API creates users and events from your backend, tied to a session or not; paid plans include 500,000 server events a month and the free plan 5,000.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/7403241175191
    quotes:
      - "Business, Advanced and Enterprise plan types will include 500,000 server side events per month."
      - "Fullstory Free plans include 5,000 server side events per month."
      - "In-session events will appear in the event stream within session playback"
      - "Out-of-session events do not appear in session playback but can be used to enrich your analysis throughout Fullstory."
      - "Additional server events requests are available to purchase for Enterprise & Advanced plans only."
  - url: https://developer.fullstory.com/server/getting-started/
    quotes:
      - "All API requests use the api.fullstory.com domain. They are automatically routed to the correct data center"
      - "POST /v2/users and POST /v2/users/batch"
      - "POST /v2/events and POST /v2/events/batch"
      - "it is actually required that you omit these suffixes for all custom properties"
      - "that value is immutable and any attempt to update the existing value will result in an error"
      - "Unlike the V1 API, a 404 error will not be returned if you send user data that hasn't already been captured in a session."
      - "Some features that will remain in the V1 API: Segment Export Privacy Settings Get User Events"
  - url: https://developer.fullstory.com/server/events/introduction/
    quotes:
      - "If you have a Fullstory session.id, set the session.id and don't set any other user or session properties."
      - "set user.uid and set session.use_most_recent to be true"
      - "Fullstory will create a new user to associate with that event"
      - "it will not affect your server event quota"
      - "provide only one form of identification. Otherwise, the request will fail and you'll receive a 400 error"
      - "including events that would have been linked to sessions and not counted against your server event quota"
  - url: https://developer.fullstory.com/server/events/create-events/
    quotes:
      - "the request is rejected with a 400 response and code: session_page_limit_exceeded"
      - "sessions at/beyond the limit are ignored for targeting"
      - "large numbers of events intended for the same session should be sent together as closely as possible"
  - url: https://developer.fullstory.com/overview/limits/
    quotes:
      - "When a rate limit is hit a Retry-After header will be included with the response."
      - "exceeding your plan's server event quota (code: quota_exceeded)"
      - "Retrying these immediately will not help"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624654
    quotes:
      - "Server event overages are available for Enterprise plans only."
  - url: https://developer.fullstory.com/server/authentication/
    quotes:
      - "Navigate to Settings > Integrations > API Keys."
      - "Standard — Send data into Fullstory (events, users)"
      - "Authorization: Basic {YOUR_API_KEY}"
  - url: https://developer.fullstory.com/server/idempotent-requests/
    quotes:
      - "All create requests accept idempotency keys."
      - "will be eligible for reuse after 24 hours"
order: 8
---

Use the server API for what the browser never sees, such as a payment gateway's answer, a store purchase or a change in your CRM.

Create a key at **Settings → Integrations → API Keys**. A Standard key is enough to send data.[^7] Every call goes to `https://api.fullstory.com`, and Fullstory routes it to your US or EU data center.[^2]

| Endpoint | Creates |
|---|---|
| `POST /v2/events`, `/v2/events/batch` | One event, or many |
| `POST /v2/users`, `/v2/users/batch` | Users, or updates to them |

You can create users who have never had a session, which version 1 refused.[^2] Send an `Idempotency-Key` header on create calls, so that a retry within 24 hours does not make a duplicate.[^8]

## Tie an event to a session

| You have | Set | Result |
|---|---|---|
| The session ID from the browser | `session.id` only | Shows in that replay |
| Only the user | `user.uid` and `session.use_most_recent: true` | Fullstory tries to match a recent session |
| The user, and no session wanted | `user.uid` only | Counts in analysis, not in any replay |
| Nothing | Neither | Fullstory makes a new nameless user for the event |

Send one kind of identification only; mixing them fails with a 400 error.[^3] Events outside a session never appear in a replay.[^1]

Send a session's events close together. One that collects many over a long time reaches an internal limit. After that, events sent with its `session.id` are refused with `session_page_limit_exceeded`, and `use_most_recent` skips the session.[^4]

## Quota

Business, Advanced and Enterprise include 500,000 server events a month and the free plan 5,000.[^1] An event attached to an existing session does not use the quota. But Fullstory checks the quota before it knows whether an event has a session, so once you reach it **every** server event is refused.[^3]

The refusal is a `429` with the code `quota_exceeded` and no `Retry-After` header; retrying does not help. An ordinary rate limit is also a `429`, but it does say how many seconds to wait.[^5] Make your code tell the two apart.

Fullstory's pages disagree on who can buy more: one says Enterprise and Advanced,[^1] another only Enterprise.[^6]

## Moving from v1

Leave the type suffixes off property names (`plan_str` becomes `plan`); v2 requires it. A uid cannot be changed once it is set.[^2] Some features, such as reading a user's events and Segment Export, are still in v1 only.[^2]

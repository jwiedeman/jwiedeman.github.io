---
title: Server-side tracking
summary: Send events to Woopra's HTTP tracking API with the project, a lowercase event name and an identifier. Pass the visitor's IP address and check for 202, 402 and 403 responses.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/reference/track-ce
    quotes:
      - "To track events in Woopra, send Http GET requests to this endpoint"
      - "Endpoint: http(s)://www.woopra.com/track/ce"
      - "IP address of the visitor. If defined, it overrides the physical IP address of the connection."
      - "Event timestamp – time in milliseconds since the UNIX epoch that the event occurred."
      - "In milliseconds, defaults to 30000 (equivalent to 30 seconds) after which the event will expire and the visit will be marked as over"
      - "The Cookie should be thought of as a device id."
      - "Properties to set on the visit/session."
      - "(this can be back-dated, but not in the future.)"
      - "User’s browser. If defined, it overrides the auto-detected browser from the request's user-agent."
  - url: https://docs.woopra.com/reference/intro-http-tracking
    quotes:
      - "All of the tracking SDKs use this API."
      - "Custom Event properties are prefixed with ce_"
      - "Custom Visitor properties are prefixed with cv_"
      - "Custom Session properties are prefixed with cs_"
      - "the tracking server will usually accept the request, but will generate a random value and place it in the cookie field of the visitor"
      - "202 -- Queued. Request could not be processed within 300 ms due to load, so it has been queued."
      - "401 -- Unauthorized: you have secure tracking enabled, but the request is not authenticated"
      - "402 -- Over Quota: Your project has reached its quota for number of actions tracked."
      - "403 -- Forbidden: Your project is not registered, or you have defined exclusions for this visitor"
      - "It is recommended to use non-blocking http clients, especially for high volume traffic."
  - url: https://docs.woopra.com/docs/generated-visit-properties
    quotes:
      - "Woopra will then use the ip of whatever device sent us the track request, and that ip will belong to a server in a data center"
  - url: https://docs.woopra.com/docs/serverside-tracking
    quotes:
      - "The Woopra cookie can be accessed on the browser by window.woopra.cookie."
      - "this means that you do not prefix the cookie field in the request with cv_ or cs_"
      - "Currently there is no function that calls a callback in case the cookie has not yet been set"
  - url: https://docs.woopra.com/docs/secure-tracking
    quotes:
      - "Any events that are sent which do not contain the secret key will not be accepted. We don't recommend this feature unless you're only interested in server-side tracking."
      - "HTTP Basic Authentication"
  - url: https://docs.woopra.com/reference/the-import-api
    quotes:
      - "The Import API allow you to bulk fill events and visitor properties into your Woopra instance in a single transaction."
      - "This means that labels, triggers, and other automations are not evaluated for imported events."
  - url: https://docs.woopra.com/reference/track-identify
    quotes:
      - "Identify requests can be used to ID a visitor and/or add properties to that visitor."
  - url: https://github.com/Woopra/node-woopra
    quotes:
      - "This repository was archived by the owner on Nov 14, 2022. It is now read-only."
  - url: https://docs.woopra.com/reference/getting-started-with-tracking-sdks
    quotes:
      - "We may not be able to quickly update our Python SDK for Python 3"
      - "the last resort should always be to simply use the HTTP Tracking API directly"
  - url: https://docs.woopra.com/reference/woopraconfig
    quotes:
      - "300000 (5 minutes)"
  - url: https://docs.woopra.com/docs/profile-id-system
    quotes:
      - "A tracking event must come in with at least one user identifier, or else it will be dropped"
order: 5
---

Send a GET request to [[fact:woopra#track_endpoint]]:[^1]

```sh
curl -G "https://www.woopra.com/track/ce" \
  --data-urlencode "project=mybusiness.com" \
  --data-urlencode "event=subscription_renewed" \
  --data-urlencode "cv_id=user-48213" \
  --data-urlencode "ip=203.0.113.7" \
  --data-urlencode "ce_plan=team" \
  --data-urlencode "ce_amount=120"
```

We built this from the documented parameters and have not run it.

All of Woopra's SDKs wrap this API.[^2] Calling it directly is often the safer choice: the Node.js library was archived in 2022,[^8] and Woopra says it may be slow to update others, naming Python.[^9]

## Parameters

| Parameter | Meaning[^1] |
|---|---|
| `project`, `event` | Required. The event name is lowercase |
| `cv_` + name | A user property. `cv_id` and `cv_email` identify the person |
| `cookie` | The browser's Woopra cookie, for people not yet identified. Required if there is no `cv_` identifier |
| `ce_` + name | An event property |
| `cs_` + name | A visit property |
| `ip` | The visitor's address |
| `browser`, `os`, `device` | Replace what Woopra reads from the user agent |
| `timestamp` | Unix time in **milliseconds**. It can be in the past, not the future |
| `timeout` | How long the visit stays open. 30 seconds by default, against 5 minutes in the browser[^10] |

Leave out `ip` and Woopra uses your server's, so customers appear to live in your data center's city.[^3]

To set user properties without recording an event, send the same parameters to `/track/identify`.[^7]

## Always send an identifier

With no `cv_id`, `cv_email` or `cookie`, Woopra usually accepts the request and invents a cookie value. The event then sits on a profile you can never connect to anyone.[^2] Another Woopra page says such events are dropped.[^11] Either way the event is lost to you, and no response code is documented for it, so check for this in your own code.

For a logged-in person, send the same ID or email the browser uses. For an anonymous one, read `window.woopra.cookie` in the browser and pass it to your server. Send it as `cookie`, without a `cv_` prefix. There is no callback for when it becomes available, so allow for it being empty early in the page load.[^4]

## Read the response

| Code | Meaning[^2] |
|---|---|
| `200` | Processed |
| `202` | Queued, because processing took over 300 ms |
| `401` | Secure tracking is on and the request has no credentials |
| `402` | Over quota |
| `403` | The project does not exist, or the visitor matches an exclusion |

Woopra advises sending these requests without making your own code wait.[^2] If you do, still log the status code, or a `403` from a mistyped project name will go unnoticed.

## Load past events

Use the Import API for history. It takes one JSON object per visit, per line. Triggers and segment labels are not evaluated for imported events,[^6] so an import will not set off a wave of emails.

## Secure tracking

With **Secure Tracking** on, Woopra accepts only requests that carry a username and password with HTTP Basic authentication. The browser tracker cannot hold a secret, so this switches off browser tracking. Use it only for projects fed entirely by servers.[^5]

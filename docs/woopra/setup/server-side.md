---
title: Server-side tracking
summary: Send events to Woopra's HTTP tracking API with the project name, an event name and an identifier, using ce_, cv_ and cs_ prefixes for event, user and visit properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/intro-http-tracking
  - https://docs.woopra.com/reference/track-ce
  - https://docs.woopra.com/docs/serverside-tracking
  - https://docs.woopra.com/docs/secure-tracking
order: 5
---

Every Woopra SDK uses one HTTP API. Send a GET request to [[fact:woopra#track_endpoint]]:

```sh
curl -G "https://www.woopra.com/track/ce" \
  --data-urlencode "project=mybusiness.com" \
  --data-urlencode "event=subscription_renewed" \
  --data-urlencode "cv_id=user-48213" \
  --data-urlencode "ce_plan=team" \
  --data-urlencode "ce_amount=120"
```

We built this from the documented parameters and have not run it.

| Parameter | Meaning |
|---|---|
| `project` | Your project name. Required; without it the request is dropped |
| `event` | Lowercase event name. Required |
| `cv_` + name | A user property. `cv_id` and `cv_email` are identifiers |
| `cookie` | The browser's Woopra cookie, for visitors not yet identified |
| `ce_` + name | An event property |
| `cs_` + name | A visit (session) property |
| `timestamp` | Unix time in **milliseconds**. Past dates work; future ones behave unpredictably |
| `timeout` | Milliseconds of inactivity before the visit is considered over |
| `referer` | The visit's referring address |

Every request needs at least one identifier. If it has none, Woopra invents a cookie value and the event lands on a profile you can never reach again.

## Joining server events to a browser visitor

For a logged-in person, send the same `id` or email the browser uses. For an anonymous one, read `window.woopra.cookie` in the browser, pass it to your server, and send it as `cookie`. It is not a user property, so do not prefix it with `cv_`.

## Responses

| Code | Meaning |
|---|---|
| `200` | Processed |
| `202` | Queued because processing took over 300 ms; browser triggers may not run |
| `401` | Secure tracking is on and the request is not authenticated |
| `402` | Over quota. Data is logged but triggers do not run and the interface is locked until you upgrade |
| `403` | Project not registered, or the visitor matches an exclusion |

## Secure tracking

Turning on **Secure Tracking** makes Woopra accept only requests carrying a generated username and password with HTTP Basic authentication. The browser tracker cannot hold a secret, so Woopra suggests this only if you track solely from servers.

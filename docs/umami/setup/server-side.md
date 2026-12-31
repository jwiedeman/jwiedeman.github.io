---
title: Server-side and the API
summary: POST to /api/send without a token, but pass on the visitor's IP address and user agent or every hit becomes one visitor. Read data back with a Bearer API key.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/api/sending-stats
    quotes:
      - "For Umami Cloud send a POST to https://gateway.umami.is/api/send."
      - "Note, for /api/send requests you do not need to send an authentication token."
      - "you need to send a proper User-Agent HTTP header or your request won't be registered"
      - "To send multiple events in a single request, POST a JSON array to /api/batch."
      - "\"cache\": \"xxxxxxxxxxxxxxx\", \"sessionId\": \"xxxxxxxx-xxxx"
      - "One of event, identify, performance, or error."
      - "payload.id string Distinct ID used to identify the visitor."
      - "If any items fail, errors is the failure count and details lists each failure"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/detect.ts
    quotes:
      - "const userAgent = payload?.userAgent || request.headers.get('user-agent');"
      - "const ip = payload?.ip || getIpAddress(request.headers);"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/send/route.ts
    quotes:
      - "if (!process.env.DISABLE_BOT_CHECK && isbot(userAgent)) { return json({ beep: 'boop' }); }"
      - "return badRequest({ message: 'Website not found.' });"
      - "if (await hasBlockedIp(ip)) { return forbidden(); }"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/batch/route.ts
    quotes:
      - "const schema = z.array(anyObjectParam).max(500);"
      - "if (!response.ok) { errors.push({ index, response: responseJson }); }"
  - url: https://umami.is/docs/tracker-functions
    quotes:
      - "You can override the event timestamp by adding a Unix timestamp in seconds to the payload"
  - url: https://umami.is/docs/api/authentication
    quotes:
      - "Self-hosted Umami supports two ways to authenticate API requests. API keys are the recommended method."
      - "For Umami Cloud, API keys are the only authentication method."
      - "Click Create key and save the value — it is only shown once."
      - "They don't expire and can be revoked individually."
  - url: https://umami.is/docs/cloud/api-key
    quotes:
      - "Each API key is limited to 50 calls every 15 seconds."
      - "https://api.umami.is/v1"
      - "The following API routes are not made available using your API key."
      - "/me/password /users /users/*"
      - "The region will default to the region of the account that owns the API key."
  - url: https://umami.is/docs/cloud
    quotes:
      - "API access Pro, Business, and Enterprise Included"
  - url: https://umami.is/docs/api
    quotes:
      - "Any operation you can do through the application is available in the API. All data is returned in JSON format."
      - "When self-hosting, the API endpoints are available at http://<your-umami-instance>/api."
  - url: https://umami.is/docs/mcp
    quotes:
      - "v3.4.0 or later"
      - "Read-only. Every tool retrieves data."
      - "No. Set MCP_ENABLED=1"
  - url: https://umami.is/docs/metric-definitions
    quotes:
      - "hashing the website ID, visitor IP address, browser User-Agent, and a rotating salt"
      - "when an IP is supplied in the collection payload, location is looked up from that IP rather than from location headers"
  - url: https://umami.is/docs/api/node-client
    quotes:
      - "The Umami node client allows you to send data to Umami on the server side."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/collection-session.ts
    quotes:
      - "const sessionId = uuid(sourceId, ip, userAgent, sessionSalt, distinctId ?? '');"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/api-key.ts
    quotes:
      - "Routes that manage account credentials or admin state must not be"
      - "'/api/users', '/api/admin',"
  - url: https://github.com/umami-software/umami/releases/tag/v3.4.0
    quotes:
      - "Create and revoke account API keys under Settings → API keys"
order: 6
---

## Send data

To send data to Umami from a server, post to `/api/send` on your own instance, or to `https://gateway.umami.is/api/send` for Cloud. No token is needed.[^1]

```json
{
  "type": "event",
  "payload": {
    "website": "WEBSITE_ID",
    "hostname": "example.com",
    "url": "/signup",
    "title": "Sign up",
    "referrer": "",
    "language": "en-US",
    "screen": "1920x1080",
    "name": "Signup completed",
    "data": { "plan": "pro" },
    "ip": "203.0.113.7",
    "userAgent": "Mozilla/5.0 ..."
  }
}
```

Leave out `name` to record a page view. `id` sets a [Distinct ID](doc:umami/setup/consent#distinct-ids).[^1] `timestamp`, in Unix seconds, records something that happened earlier.[^5] We did not run this request.

## Pass on the visitor, not your server

The session ID is built from the IP address and user agent.[^11] Sent from a backend without them, every hit is your server: one visitor, in your data center's city.

`payload.ip` and `payload.userAgent` fix that. They take priority over the request's own headers in the v3.5.1 code,[^2] but the documented list of fields leaves them out. Umami's metric definitions mention an IP in the payload for Cloud too.[^11] Because they are not in the reference, test them after each upgrade. The alternative is to forward the visitor's `User-Agent` and IP address as request headers.

If the browser script also runs on the site, the same IP address and user agent put server events in the visitor's existing session. If the script tag has `data-distinct-id`, send the same value as `id`, because it is part of the hash too.[^13]

## A 200 response does not mean it was stored

| Response | Meaning |
|---|---|
| `{"beep":"boop"}` with status 200 | The user agent looked like a bot; nothing was saved[^3] |
| `cache`, `sessionId` and `visitId` | Accepted[^1] |
| 400 `Website not found.` | Wrong website ID, or the wrong server[^3] |
| 403 | The IP address or its network is on your ignore list[^3] |

When server events are missing, look for the first reply before anything else. HTTP libraries put their own name in `User-Agent`, and Umami needs a proper one.[^1]

## Send many at once

`/api/batch` takes an array of the same objects,[^1] up to 500.[^4] In the reply, `errors` is the number that failed and `details` says which.[^1] A bot-like user agent does not count as a failure: the code only counts replies with an error status.[^4] There is also a Node.js client, `@umami/node`.[^12]

## Read data

Nearly everything the application can do is available from the API as JSON.[^9] API keys cannot manage users or change passwords, on Cloud[^7] or on your own server.[^14]

| Where | Base address | Access |
|---|---|---|
| Self-hosted | `https://YOUR_UMAMI/api`[^9] | API key (v3.4.0 or later[^15]), or username and password for a temporary token[^6] |
| Cloud | `https://api.umami.is/v1`[^7] | API key only,[^6] from Pro up;[^8] 50 calls per 15 seconds per key[^7] |

Create a key under **Settings → API keys** and send it as `Authorization: Bearer API_KEY`. On a self-hosted server the key is shown once. It does not expire,[^6] so keep a list of where each one is used.

Since v3.4 Umami also has a read-only MCP server for AI assistants. On your own server it is off until you set `MCP_ENABLED=1`.[^10]

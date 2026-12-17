---
title: Server-side and the API
summary: POST hits to /api/send (or /api/batch) with no token but a real User-Agent; read data through the REST API with a Bearer API key, at your instance's /api or at api.umami.is/v1 on Cloud (Pro plan and up).
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/api/sending-stats
  - https://umami.is/docs/api/authentication
  - https://umami.is/docs/api
  - https://umami.is/docs/cloud
  - https://umami.is/docs/environment-variables
order: 6
---

## Send data

`POST /api/send` on your instance, or `https://gateway.umami.is/api/send` on Cloud, records a page view or event. No token is needed. The body is JSON:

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
    "data": { "plan": "pro" }
  }
}
```

Leave out `name` to record a page view. `payload.id` sets a [Distinct ID](doc:umami/setup/consent#distinct-ids). `type` can also be `identify`, `performance` or `error`. `/api/batch` takes an array of the same objects.

Two things decide whether the hit counts and whom it belongs to:

- **User-Agent.** Requests without a proper browser `User-Agent` header are not recorded.
- **IP address.** The session ID is built from the IP the server sees. From your backend, forward the visitor's IP, and on a self-hosted instance tell Umami which header to trust with `CLIENT_IP_HEADER` and `TRUSTED_PROXIES`. Otherwise every server-side hit shares your server's IP and user agent and lands in one session.

This request follows Umami's documented format; we did not run it.

## Read data

Everything the dashboard shows is available from the REST API as JSON.

| Where | Base address | Authentication |
|---|---|---|
| Self-hosted | `https://YOUR_UMAMI/api` | API key (recommended), or a token from `POST /api/auth/login` |
| Cloud | `https://api.umami.is/v1` | API key only; Pro plan and above |

Create a key under **Settings → API keys**. It is shown once, does not expire, and can be revoked. Send it as `Authorization: Bearer API_KEY`. Umami also publishes an API client and a Node client, and a read-only MCP server for AI assistants (disabled by default when self-hosted).

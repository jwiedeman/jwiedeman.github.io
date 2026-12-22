---
title: Server-side tracking
summary: Send events, page views, people and transactions to api.gosquared.com/tracking/v1 with an API key and project token, or use GoSquared's older Node, PHP or Ruby libraries.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/docs/tracking/event/
    quotes:
      - "POST https://api.gosquared.com/tracking/v1/event"
      - "If the identifier used is an email it should be prefixed with email: like this: email:jon@example.com"
      - "The anonymous visitor ID that this action is associated with."
      - "A valid ISO 8601 timestamp"
      - "IP address of the visitor. Used to detect the visitor's location"
      - "Each GoSquared project can track up to 1000 custom events."
      - "?api_key=demo&site_token=GSN-106863-S"
  - url: https://www.gosquared.com/docs/tracking/http/
    quotes:
      - "For server-side apps, use one of our official Node.js, PHP, or Ruby libraries."
  - url: https://www.gosquared.com/docs/tracking/pageview/http/
    quotes:
      - "Pageviews can currently only be tracked via the JavaScript tracker or direct via HTTP, and not with any other libraries."
      - "if we do not receive a successful ping for 30 seconds then they will be timed out"
  - url: https://www.gosquared.com/support/articles/1647628-what-is-the-gosquared-api
    quotes:
      - "head to Settings > Your Account > API Access"
      - "Click \"Add a new API Key\" and enable the relevant API."
      - "API Keys are associated to Users, not to projects."
  - url: https://www.gosquared.com/docs/rate-limits/
    quotes:
      - "The Tracking API is not rate limited, instead it's covered by your Account Limits."
  - url: https://registry.npmjs.org/gosquared
    quotes:
      - '"3.1.0":"2015-07-28T17:07:07.696Z"'
      - '"dist-tags":{"latest":"3.1.0"}'
  - url: https://repo.packagist.org/p2/gosquared/php-sdk.json
    quotes:
      - '"version":"3.0.2"'
      - '"time":"2019-01-04T12:36:14+00:00"'
  - url: https://rubygems.org/api/v1/gems/gosquared.json
    quotes:
      - '"version":"3.1.0"'
      - '"version_created_at":"2020-12-21T17:06:00.794Z"'
  - url: https://www.gosquared.com/docs/tracking/transaction/http/
    quotes:
      - "If a transaction ID is specified, it will be checked for uniqueness to prevent duplicate transactions from being tracked."
order: 5
---

Use the tracking API for things the browser never sees, such as renewals, refunds and failed payments, or that a blocker might hide. Keep the [browser snippet](doc:gosquared/setup/install) for ordinary page views.

## Credentials

Create a key under **Settings → Your Account → API Access**: click **Add a new API Key** and enable the API you need. The key belongs to a person, not a project,[^4] so make it from an account that will stay.

GoSquared's examples put the key in the address of the request.[^1] Addresses end up in proxy and server logs, so call it only from your server and keep it out of logged URLs.

## An event over HTTP

```sh
curl -X POST "https://api.gosquared.com/tracking/v1/event?api_key=YOUR_API_KEY&site_token=GSN-123456-A" \
  -H "Content-Type: application/json" \
  -d '{
    "event": { "name": "Subscription Renewed", "data": { "plan": "pro" } },
    "person_id": "email:jane@example.com",
    "timestamp": "2026-12-16T10:00:00Z"
  }'
```

Built from the documented body; we have not run it. These are the fields you are likely to need.[^1]

| Field | Meaning |
|---|---|
| `event.name` | Required. Counts toward the 1,000 event names per project |
| `event.data` | Extra data, viewable on the profile only |
| `person_id` | The Contacts profile. Prefix an email with `email:` |
| `visitor_id` | The anonymous visitor, if not identified |
| `timestamp` | ISO 8601 time of the event |
| `ip` | The visitor's address, used to find their location. Send the one from the original request |
| `page`, `referrer`, `user_agent`, `language`, `campaign` | Optional browser context |

The `email:` prefix is easy to miss. The browser's `identify` call takes a plain email, and this field does not.

## Page views and transactions

Page views can be sent over HTTP but not with the libraries. A visitor also drops off the live dashboard unless you send a ping at least every 30 seconds,[^3] which makes server-side page views more work than they look.

Transactions go to `/transaction`. If you send an ID, GoSquared rejects duplicates by it,[^9] so a retry after a timeout should not count twice.

## Libraries

GoSquared points to its own Node, PHP and Ruby libraries.[^2] All are old. The newest releases are 3.1.0 for Node from July 2015,[^6] 3.0.2 for PHP from January 2019[^7] and 3.1.0 for Ruby from December 2020.[^8] The HTTP call above is small enough to write yourself rather than depend on a package that has not had a release in years.

## Limits

The tracking API has no rate limit, but what you send counts against your account's limits.[^5] The reporting APIs do have one: see [Limits](doc:gosquared/reference/limits).

---
title: Common problems
summary: Errors from the Directus API and Data Studio, what causes each one, and what version 12 changed.
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/api/errors
    quotes:
      - "all actions for non-existing items return a FORBIDDEN error rather than 404"
      - "The collection is inactive and can't be read or written."
      - "The access token is valid but has expired - refresh it."
  - url: https://directus.com/docs/configuration/security-limits
    quotes:
      - "Whether or not to enable the CORS headers. false"
      - "and error with a 503 early when the system is overloaded"
      - "Whether or not to enable pressure-based rate limiting on the API. true"
      - "This means sessions won't persist across system restarts or horizontally scaled deployments."
      - "The default query limit used when not defined in the API request. 100"
      - "also how long users stay logged-in to the App"
  - url: https://directus.com/docs/releases/breaking-changes/version-12
    quotes:
      - "Unauthenticated requests to /server/health now fail with a 403 FORBIDDEN error."
      - "switch to /server/ping"
      - "ACCESS_TOKEN_TTL=900 is 900 milliseconds, not 15 minutes"
      - "The IP_TRUST_PROXY default has been changed from true to false."
      - "Users who authenticate through SSO will be unable to log in"
      - "published items can no longer be edited directly"
      - "custom rules on access policies will be ignored"
      - "now require Node.js 26 or newer"
      - "The official Docker images already run Node.js 26"
      - "To use one again, set its status back to Active in the collection settings."
      - "make sure CORS_ORIGIN includes your clients' origins, or those connections will now be rejected"
      - "It does not check the database, Redis, storage, or email."
  - url: https://directus.com/docs/licensing/overview
    quotes:
      - "Prevents common API operations (e.g. /items endpoints)"
      - "/login is blocked for non-admin users."
      - "the instance enters a 30-day grace period during which it continues to function normally"
      - "your data is never removed"
      - "Deactivate the license while PUBLIC_URL still holds its old value."
      - "Changing PUBLIC_URL without re-applying your license eventually downgrades the instance to the core tier."
  - url: https://directus.com/docs/configuration/auth-sso
    quotes:
      - "confirm the provider is set to session mode and that your license includes SSO"
  - url: https://directus.com/docs/configuration/realtime
    quotes:
      - "Whether or not to enable all WebSocket functionality. false"
  - url: https://directus.com/docs/guides/connect/relations
    quotes:
      - "nested one-to-many lists return up to 100 items by default"
      - "By default, Directus returns only the primary key of a related item"
  - url: https://directus.com/docs/community/reporting-and-support/troubleshooting-steps
    quotes:
      - "Disable any data-caching within your project."
  - url: https://directus.com/docs/cloud/projects/version-upgrades
    quotes:
      - "Cloud projects are automatically updated in rolling releases"
  - url: https://directus.com/docs/self-hosting/upgrading
    quotes:
      - "All database migrations are handled automatically."
order: 1
---

Start with the response body. Directus puts a code in `errors[0].extensions.code`, and that says more than the HTTP status.

## The API refuses or returns too little

| Symptom | Cause | Fix |
|---|---|---|
| `FORBIDDEN` (403) for an item you expect | No permission, or the item does not exist. Directus gives the same answer for both[^1] | Repeat the request with an admin token. If it still fails, the ID or collection name is wrong |
| `FORBIDDEN` only for rules with a filter or a field list | The project is on the Core tier, which ignores custom rules[^3] | [Get a license or change the design](doc:directus/admin/roles#custom-rules-need-a-license) |
| `COLLECTION_INACTIVE` (403) | The collection was switched off, often to fit a license limit[^1] | If the project is at its limit, first add a license or switch off another collection. Then set this one to **Active** in its settings[^3] |
| `TOKEN_EXPIRED` (401) | Normal for short-lived tokens[^1] | Refresh the token. Use a static token for a server |
| A list stops at 100 items | The default limit, which also applies to nested lists[^2][^7] | Send `limit`, or `_limit` inside `deep` |
| A relation comes back as a bare ID | Directus returns only the key unless you ask for more[^7] | Request `fields=title,author.name` |
| The browser reports a CORS error | CORS headers are off by default[^2] | Set `CORS_ENABLED=true` and list your site in `CORS_ORIGIN` |
| 503 under load | The pressure limiter, on by default, turns requests away when the server is busy[^2] | Give the server more CPU, or [cache more](doc:directus/troubleshoot/slow-loading) |
| WebSocket connections fail | They are off by default.[^6] From 12.1, sites missing from `CORS_ORIGIN` are also refused[^3] | Set `WEBSOCKETS_ENABLED=true` and list your site in `CORS_ORIGIN` |

If old data keeps appearing, turn the data cache off while you test.[^8]

## Everyone is logged out

If it happens at each restart, `SECRET` is not set. Directus then makes up a new one every time it starts, and old sessions stop working.[^2]

If sessions last only a moment after an upgrade, look at the duration settings. From 12.7, a plain number means milliseconds, so `ACCESS_TOKEN_TTL=900` is under one second. Write `15m`.[^3] Check `SESSION_COOKIE_TTL` too, which sets how long people stay logged in to the Data Studio.[^2]

## After upgrading to version 12

Version 12 enforces the license. An instance over the Core limits works normally for 30 days. After that it is locked: `/items` requests fail and only admins can log in.[^4] A site that reads the API live loses its content at that moment, although nothing is deleted.[^4] Add a key at **[[fact:directus#license_path]]** before the period ends.

Other changes that surprise people:

- **Health checks fail.** `/server/health` now returns 403 without a token. Point load balancers at `/server/ping`, which shows only that the server is running, not that the database is.[^3]
- **SSO stops.** Single sign-on needs a license that includes it.[^3] If only the button is missing, check that the provider uses `session` mode.[^5]
- **IP rules misbehave behind a proxy.** `IP_TRUST_PROXY` is now `false` by default.[^3]
- **Editors cannot change a published item.** In collections with versioning, edits now go through a draft.[^3]
- **An npm install needs a newer Node.js.** From 12.6 the minimum is version 26. The Docker image already includes it.[^3]

To change `PUBLIC_URL`, deactivate the license first, change the address, and apply the key again. If you do not apply it again, the project later drops to Core.[^4]

Read the [version 12 list](https://directus.com/docs/releases/breaking-changes/version-12) before each upgrade, minor versions included. Self-hosted upgrades change the database automatically,[^10] so take a backup first. Cloud projects are upgraded for you.[^9]

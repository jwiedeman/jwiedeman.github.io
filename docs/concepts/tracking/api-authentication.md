---
title: "API authentication"
group: "Pipelines and APIs"
order: 6
summary: "Why a connection to an analytics or ad API stops working: what 401 and 403 mean, how long each platform's tokens last, and how refresh goes wrong."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.rfc-editor.org/rfc/rfc9110.html
    quotes:
      - "it lacks valid authentication credentials for the target resource"
      - "The client SHOULD NOT automatically repeat the request with the same credentials."
      - "a request might be forbidden for reasons unrelated to the credentials"
  - url: https://www.rfc-editor.org/rfc/rfc6750.html
    quotes:
      - "The access token provided is expired, revoked, malformed, or invalid for other reasons."
      - "The request requires higher privileges than provided by the access token."
      - "including the high likelihood that the URL containing the access token will be logged"
  - url: https://developers.google.com/identity/protocols/oauth2
    quotes:
      - "The refresh token has not been used for six months."
      - "a publishing status of \"Testing\" is issued a refresh token expiring in 7 days"
      - "There is currently a limit of 100 refresh tokens per Google Account per OAuth 2.0 client ID."
      - "automatically invalidates the oldest refresh token without warning"
      - "This limit does not apply to service accounts."
  - url: https://developers.google.com/identity/protocols/oauth2/service-account
    quotes:
      - "Token must be a short-lived token (60 minutes) and in a reasonable timeframe."
      - "Usually, it means that the local system time is not correct."
  - url: https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived
    quotes:
      - "A long-lived token generally lasts about 60 days."
      - "You can not use an expired token to request a long-lived token."
  - url: https://developers.facebook.com/docs/marketing-api/system-users/install-apps-and-generate-tokens
    quotes:
      - "An expiring system user token is valid for 60 days from generated or refreshed date."
      - "the developer should refresh the access token within 60 days"
      - "Some businesses must use expiring tokens."
      - "Never expires"
  - url: https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens
    quotes:
      - "LinkedIn supports programmatic refresh tokens for all approved Marketing Developer Platform (MDP) partners."
      - "By default, access tokens are valid for 60 days and programmatic refresh tokens are valid for a year."
      - "the lifespan or Time To Live (TTL) of the refresh token remains the same as specified in the initial OAuth flow"
  - url: https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/offline-access-tokens
    quotes:
      - "All apps created on or after December 1, 2026 must use expiring offline access tokens."
      - "For public apps, the requirement began on April 1, 2026."
      - "1 hour (expires_in is 3600)"
      - "90 days (refresh_token_expires_in is 7776000) when issued"
      - "Every refresh returns a new access token and a new refresh token."
  - url: https://www.rfc-editor.org/rfc/rfc6749.html
    quotes:
      - "the client MUST discard the old refresh token and replace it with the new refresh token"
      - "The authorization server MAY revoke the old refresh token after issuing a new refresh token to the client."
      - "refresh token is invalid, expired, revoked"
---

Most failed connections are not caused by a wrong password. A token expired, someone who approved the connection left, or the account behind it lost a role. The error usually says which.

## Read the error first

| Response | Meaning | What to do |
|---|---|---|
| `401` | The credentials are missing, expired, revoked or malformed[^1] [^2] | Get a new access token and try once more |
| `403` | The server understood you and refuses[^1] | Do not retry. Check the token's scopes and the account's role |
| `403` with `insufficient_scope` | The token was issued with too few permissions[^2] | Ask the person to approve the connection again with the added scope |
| `invalid_grant` when refreshing | The refresh token itself is invalid, expired or revoked[^9] | Someone has to sign in again. No retry will fix it |

A `403` can also have nothing to do with credentials,[^1] so read the message in the body. Some vendors use other codes, so check their list before you write the handling.

## How long tokens last

| Platform | Lifetime |
|---|---|
| Google, refresh token | Stops after six months without use. Lasts only 7 days if the consent screen is external and still in "Testing"[^3] |
| Meta, long-lived user token | About 60 days. Cannot be renewed after it expires[^5] |
| Meta, system user token | Never expires, or 60 days and can be refreshed before then, depending on how it was made. Some businesses must use the expiring kind[^6] |
| LinkedIn | Access token 60 days, refresh token one year. Refreshing does not extend the year. Only approved marketing partners get refresh tokens this way[^7] |
| Shopify, expiring offline token | Access token 1 hour, refresh token 90 days. Required for all apps created since 1 December 2026, and for public apps since 1 April 2026[^8] |

Two patterns explain many mysterious failures. A Google integration that dies every week is a project left in "Testing". One that worked for a year and then stopped, as LinkedIn's does, reached a limit that refreshing never moved. Put the date someone must sign in again in a calendar on the day you connect it.

## Refresh without locking yourself out

**Save the new refresh token.** A server may return a new one with each refresh, and the client must then throw the old one away.[^9] Shopify always does this.[^8] Code that keeps using the first one works in testing and fails later.

**Refresh in one place.** Two jobs that refresh the same connection at once can invalidate each other's token, because a server may revoke the old one as soon as it issues a new one.[^9] Keep the token in one store, with a lock around the refresh.

**Do not ask for new approvals in a loop.** Google allows 100 refresh tokens per account and client ID. The next one silently disables the oldest,[^3] which may belong to a production system.

## Use an identity that will not leave

A connection approved by an employee depends on that person's access. Where the platform offers one, use a machine identity: a service account at Google, a system user at Meta. Google's 100-token limit does not apply to service accounts.[^3] Give it the lowest role that works, and add it to each property or ad account it reads.

Service accounts have a fault of their own. They sign each token request with the current time, so a server with a wrong clock gets `invalid_grant` and the message `Invalid JWT`. Google's advice is to sync the clock.[^4]

## Keep credentials out of URLs and pages

Send tokens in the `Authorization` header. A token in a web address is likely to end up in a log.[^2] Never put a secret in browser code, where anyone can read it: [exposed API keys](doc:concepts/security/api-exposure) covers how to find and replace one. An error that appears only in the browser and mentions `Access-Control-Allow-Origin` is a [CORS](doc:concepts/security/cors-issues) problem, not a bad token, and often a sign that the call belongs on your server.

`429` is not an authentication error either. See [rate limits](doc:concepts/tracking/rate-limiting).

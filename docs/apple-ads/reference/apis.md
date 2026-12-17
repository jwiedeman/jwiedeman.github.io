---
title: APIs
summary: Apple Ads has two APIs, the AdServices attribution API for install records and the Apple Ads Platform API for campaigns and reports; the older Campaign Management API shuts down on January 26, 2027.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.apple.com/documentation/apple-ads-platform-api
  - https://developer.apple.com/documentation/apple-ads-platform-api/access-overview
  - https://developer.apple.com/documentation/apple-ads-platform-api/calling-apple-ads-platform-api
  - https://developer.apple.com/documentation/apple-ads-platform-api/rate-limits
  - https://developer.apple.com/documentation/apple_ads/apple-search-ads-campaign-management-api-5
  - https://developer.apple.com/documentation/apple_ads/implementing-oauth-for-the-apple-search-ads-api
  - https://ads.apple.com/app-store/help/campaigns/0022-use-the-apple-ads-platform-api
order: 2
---

| API | Does | Auth |
|---|---|---|
| AdServices attribution API | Turns an in-app token into the campaign record for one install | The token itself. See [install](doc:apple-ads/setup/install) |
| Apple Ads Platform API | Campaigns, ad groups, keywords, creatives, reports, account and access data, for App Store and Apple Maps ads | OAuth 2 |
| Campaign Management API 5 | The same for App Store ads only | OAuth 2. Deprecated; ends [[fact:apple-ads#cm_api_sunset]] |

Apple Ads Basic accounts get only the AdServices API.

## Move to the Platform API

The Platform API lives at `https://api.ads.apple.com/v1/`. It differs from Campaign Management API 5 in ways that break old code:

- Every call that touches an ad account needs an `X-AP-Context: adAccountId=<id>` header. `GET /v1/me` and `GET /v1/acls` tell you which accounts and roles your token has.
- An ad account is either App Store or Apple Maps, never both.
- Most objects are top-level resources queried with filters, such as `POST /v1/keywords/query` with an `adGroupId` filter.
- Bulk endpoints take an `items` list; set `allowPartialSuccess` or one bad item rejects the batch.
- `PUT` changes only the fields you send, except arrays, which are replaced whole.

Apple publishes client libraries for it.

## Get credentials

1. An Account Admin gives the user an API role. See [roles](doc:apple-ads/admin/roles).
2. That user generates an EC key pair (`prime256v1`) and pastes the public key in [[fact:apple-ads#api_path]]. Apple shows a client ID, team ID and key ID.
3. The user signs a JWT client secret with the private key.
4. Exchange it at `https://appleid.apple.com/auth/oauth2/token` with `grant_type=client_credentials` and `scope=searchadsorg`. The access token lasts an hour.

```bash
curl "https://api.ads.apple.com/v1/me" \
  -H "Authorization: Bearer <access token>"
```

Not run. If the user's role changes to a non-API role, their API access is revoked.

## Rate limits

Each response carries `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`. A `429` adds `Retry-After`; wait that long, and back off further on repeated `429`s. Apple does not publish fixed quotas.

## Third-party tools

Campaign tools and MMPs connect with "Sign in with Apple" from their own site, choosing Read and Write, Read Only or Limited Access. Each Account Admin or Campaign Group Manager can authorize only one third-party provider per account at a time. Review and revoke them in [[fact:apple-ads#api_path]].

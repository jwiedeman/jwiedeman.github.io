---
title: APIs
summary: Apple Ads has the AdServices attribution API for install records and the Apple Ads Platform API for campaigns and reports; the older Campaign Management API shuts down on January 26, 2027.
status: proven
checked: 2026-12-22
recheck: 2027-01-26
sources:
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api.json
    quotes:
      - 'Programmatically manage App Store and Apple Maps advertising campaigns through a single RESTful API.'
  - url: https://developer.apple.com/tutorials/data/documentation/apple_ads/apple-search-ads-campaign-management-api-5.json
    quotes:
      - 'The Apple Ads Campaign Management API is deprecated and will be sunset on January 26, 2027.'
  - url: https://ads.apple.com/app-store/help/apple-ads-basic/0001-compare-apple-ads-solutions
    quotes:
      - 'No keyword data or access to the Apple Ads Platform API.'
  - url: https://developer.apple.com/tutorials/data/documentation/apple_ads/calling-the-apple-search-ads-api.json
    quotes:
      - 'Implementing OAuth for the Apple Ads API'
      - 'https://api.searchads.apple.com/api/v5/campaigns'
      - 'X-AP-Context: orgId={orgId}'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/access-overview.json
    quotes:
      - 'X-AP-Context: adAccountId=<id>'
      - 'returns a list of ad accounts and roles accessible to the authenticated caller.'
      - "An account authorized for App Store can't run campaigns on Apple Maps, and vice versa."
      - 'https://api.ads.apple.com/v1/me'
      - 'https://appleid.apple.com/auth/oauth2/token'
      - 'scope=searchadsorg'
      - 'grant_type=client_credentials'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/calling-apple-ads-platform-api.json
    quotes:
      - 'The Apple Ads Platform API has a hierarchy with most entities as top-level resources.'
      - 'POST /v1/keywords/query'
      - 'any single item failure rejects the entire batch'
      - 'When you include an array in a PUT request, it replaces the existing values entirely.'
      - 'The API supports partial updates for most PUT calls.'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/client-libraries.json
    quotes:
      - 'The libraries also handle the OAuth token lifecycle'
      - 'apple-ads-platform-api-swift'
      - 'apple-ads-platform-api-python'
      - 'apple-ads-platform-api-java'
      - 'apple-ads-platform-api-node'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api.json
    quotes:
      - 'The Apple Ads Platform API supports the OAuth2 framework.'
      - 'Account administrators invite users with API permissions'
      - 'openssl ecparam -genkey -name prime256v1 -noout -out private-key.pem'
      - 'choose Account Settings > API. Paste the key you created in Extract a Public Key into the Public Key field.'
      - 'a group of credentials displays as a code block above the public key field'
      - 'The value must be greater than the current date and time, and less than 180 days from the'
      - 'The token lifetime (TTL) of one hour (3600 seconds).'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/rate-limits.json
    quotes:
      - 'The total request quota the API allots to the caller for the current rate-limit window'
      - 'The number of requests remaining in the current window'
      - 'giving the number of seconds to wait before the server accepts the next request'
      - 'up to a maximum backoff, such as 16 seconds'
      - 'as a delta in seconds, not a timestamp'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/bulk-operations-endpoints.json
    quotes:
      - 'A bulk request counts as a single call against your rate limit regardless of how many items it includes'
      - 'Create, update, and delete keywords and negative keywords in bulk through these endpoints.'
  - url: https://ads.apple.com/app-store/help/campaigns/0022-use-the-apple-ads-platform-api
    quotes:
      - 'can grant access to only one third-party service provider per Apple Ads account at a time'
      - 'click the Sign in with Apple button'
      - 'Read reports and either manage or view campaigns only for specific campaign groups.'
      - 'Third-party approvals may be revoked at any time'
  - url: https://developer.apple.com/tutorials/data/documentation/adservices/aaattribution/attributiontoken().json
    quotes:
      - 'API call to fetch attribution records within the 24-hour TTL window'
      - 'Use a single token in the request body'
order: 2
---

| API | Does | Auth |
|---|---|---|
| AdServices attribution API | Turns an in-app token into the campaign record for one install | The token itself.[^12] See [install](doc:apple-ads/setup/install) |
| Apple Ads Platform API | Manages campaigns and reports for App Store and Apple Maps ads[^1] | OAuth 2[^8] |
| Campaign Management API 5 | The predecessor. Deprecated; ends [[fact:apple-ads#cm_api_sunset]][^2] | OAuth 2[^4] |

Apple Ads Basic accounts get only the AdServices API.[^3]

## Move to the Platform API

These differences break code written for Campaign Management API 5:

- **Address.** Calls went to `api.searchads.apple.com/api/v5/`.[^4] They now go to `api.ads.apple.com/v1/`.[^5]
- **Context header.** `X-AP-Context` used to carry `orgId=<id>`.[^4] It now carries `adAccountId=<id>`. `GET /v1/acls` lists the ad accounts and roles your token has, and does not need the header.[^5]
- **App Store and Maps are separate.** An ad account is authorized for one or the other, never both.[^5]
- **Flat resources.** Most objects are top-level and found with a filter. To list the keywords in an ad group, send `POST /v1/keywords/query` with an `adGroupId` filter.[^6]
- **Bulk calls are all or nothing by default.** One bad item rejects the batch unless you set `allowPartialSuccess` to `true`.[^6]
- **Arrays are replaced whole.** Most `PUT` calls change only the fields you send, but an array you send overwrites the old one. Read it first, then send the full list.[^6]

Apple maintains client libraries for Swift, Python, Java and Node.js. They also request and refresh tokens for you.[^7]

## Get credentials

1. An Account Admin gives the user an API [role](doc:apple-ads/admin/roles).[^8]
2. That user generates a `prime256v1` key pair and pastes the public key into [[fact:apple-ads#api_path]]. Apple then shows a client ID, team ID and key ID.[^8]
3. Sign a JWT with the private key. This is the client secret, and it must expire less than 180 days after it is issued, so schedule its renewal.[^8]
4. Exchange it at `https://appleid.apple.com/auth/oauth2/token` with `grant_type=client_credentials` and `scope=searchadsorg`.[^5] The access token lasts an hour.[^8]

```bash
curl "https://api.ads.apple.com/v1/me" \
  -H "Authorization: Bearer <access token>"
```

Not run. This call needs no context header, so it is a good first test of a token.[^5]

## Rate limits

Read your quota from the response, which carries three headers: `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset` (seconds left, not a timestamp). A `429` adds `Retry-After`. Wait that long, and double the wait on each further `429`, up to about 16 seconds.[^9]

A bulk request counts as one call however many items it holds. Bulk endpoints exist for keywords and negative keywords.[^10]

## Third-party tools

Campaign tools and measurement providers connect with **Sign in with Apple** from their own site. An Account Admin or Campaign Group Manager signs in and chooses Read and Write, Read Only or Limited Access, which covers only chosen campaign groups. Each of those people can authorize only one provider per account at a time, so a second tool needs a second admin. Review and revoke them in [[fact:apple-ads#api_path]].[^11]

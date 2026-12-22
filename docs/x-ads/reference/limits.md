---
title: Limits
summary: Published numbers for X campaigns, conversion tracking, reporting and API access, with what X does not publish.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.x.com/x-ads-api/fundamentals/hierarchy-and-terminology
    quotes:
      - "limited to a max of 200 active Campaigns"
      - "A paused campaign is still considered an active campaign for the purposes of campaign limits."
      - "Up to 100 line items are allowed per campaign, and an ads account is limited to 4,000 active line items in total across all campaigns."
  - url: https://docs.x.com/x-ads-api/campaign-management
    quotes:
      - "This limit can be raised to 4,000 active campaigns manually by the advertiser’s X Account Manager upon request."
      - "You can use up to 1000 keywords for targeting (per line item)."
      - "8,000 active line items per ads account"
      - "Paused campaigns are considered active until their designated end times."
  - url: https://docs.x.com/x-ads-api/audiences
    quotes:
      - "An audience can only be targeted if it matches at least 100 users active within the past 90 days"
      - "If an audience with less than 500 users is matched, it will not be available for targeting in the X Ads UI."
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "The rate limit will be 60,000 events per account, per 15 minute interval."
      - "We currently need at least one identifier to be passed such as Click ID (twclid), email address, or phone number."
  - url: https://docs.x.com/x-ads-api/measurement/app-conversions
    quotes:
      - "Send up to 500 conversions in one request."
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 'COOKIE_TTL=33696e3'
  - url: https://docs.x.com/x-ads-api/analytics
    quotes:
      - "90 days (non-segmented)"
      - "45 days (segmented)"
      - "A maximum time range (end_time - start_time) of 7 days is allowed."
  - url: https://docs.x.com/x-ads-api/fundamentals/rate-limiting
    quotes:
      - "We generally cannot raise rate limits"
  - url: https://docs.x.com/x-ads-api/getting-started/increasing-access
    quotes:
      - "Developers who requested Ads API access prior to July 2023 may have a limit of 5 user OAuth tokens on their application."
  - url: https://docs.x.com/fundamentals/authentication/oauth-2-0/oauth-1-0a-token-exchange
    quotes:
      - "Access token: 2 hours. Refresh token: about 6 months, single-use"
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "This limit can be raised to 8,000 active campaigns."
order: 2
---

X's own pages disagree on three of the campaign limits. Where they do, both numbers are shown.

## Campaigns

| Limit | Value |
|---|---|
| Active campaigns per ads account | 200.[^1] Your X account manager can raise it, to 4,000 on one X page[^2] and 8,000 on another[^11] |
| Ad groups per campaign | 100[^1] |
| Active ad groups per ads account | 4,000 on one X page,[^1] 8,000 on another[^2] |
| Keywords per ad group | 1,000[^2] |
| Smallest audience you can target | 100 matched users active in the past 90 days, but 500 to appear in Ads Manager[^3] |

Paused campaigns count as active until their end date.[^2] An account that keeps old campaigns paused can reach 200 with little running.

## Conversion tracking

| Limit | Value |
|---|---|
| Conversion API for web | [[fact:x-ads#capi_rate_limit]][^4] |
| Conversion API for app events | 500 events per request[^5] |
| Identifiers per web event | At least one: click ID, hashed email or hashed phone[^4] |
| Pixel cookies `_twclid`, `_twpid`, `_twsid` | 390 days[^6] |

## Reporting and API access

| Limit | Value |
|---|---|
| Date range per synchronous stats request | 7 days[^7] |
| Date range per asynchronous job | 90 days, or 45 with a breakdown[^7] |
| OAuth 2.0 tokens | Access token 2 hours; refresh token about 6 months, single use[^10] |
| User tokens for apps that requested access before July 2023 | May be capped at 5[^9] |

X says it generally cannot raise API rate limits.[^8]

## Not published

We found nothing in X's developer documentation on a minimum budget, how long X keeps pixel data, or how old a web conversion may be when it reaches the Conversion API. Send server events promptly and keep your own records.

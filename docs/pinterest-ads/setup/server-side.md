---
title: Conversions API
summary: Send events from your server with a POST to api.pinterest.com/v5/ad_accounts/{id}/events, using a conversion token from Ads Manager, with the same event_id the tag sends.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'You can use the Conversions API to track events on websites, apps, or offline sources'
      - 'Select Conversion access token, and click Generate new token.'
      - 'Conversion token if you only want to access the Conversions API endpoint'
      - 'OAuth token with at least ads:write scopes if you want to access other API endpoints'
      - "--url 'https://api.pinterest.com/v5/ad_accounts/549768257474/events'"
      - 'The response indicates that one event was not sent because it was incorrectly named.'
      - 'which must include at least one of the following: em hashed_maids Pairing of client_ip_address and client_user_agent'
      - 'Do not send "Other" or null .'
      - 'Do not send user agents produced by bot.'
      - 'Batching event data up to the limit of 1000 per request'
      - 'Send event data in real time or with a maximum lag time of one hour'
      - 'Test event data is sent to a sandbox environment.'
      - 'We only process the first 20 events in a batch.'
      - 'Use pre-tax, pre-shipping total.'
      - 'Only digits with country code, area code, and number.'
      - 'SHA-256 hash of YYYYMMDD.'
  - url: https://help.pinterest.com/en/business/article/getting-started-with-the-conversions-api
    quotes:
      - 'We recommend you set up a dual integration- pass the same events through Conversions API that you do through your Tag or MMP.'
      - 'Select Set Up API page from the left hand navigation.'
      - 'Copy the new access token as well as your account ID'
      - 'we do not recommend sharing tokens unless you or the account owner has a secure way to do so'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'required: - action_source - event_id - event_name - event_time - user_data'
      - 'This endpoint has a rate limit of 5,000 calls per minute per ad account.'
      - 'Sha256 hashes of user''s first name, in lowercase.'
      - 'be certain that it is off (set to false or deleted) before sending a legitimate (non-testing) request'
      - 'Admin, Analyst, Audience, Campaign. (Note that the token can be used across multiple ad accounts under an user ID.)'
  - url: https://developers.pinterest.com/docs/reference/rate-limits/
    quotes:
      - 'It is recommended that you use the conversion access token, which enables you to send unlimited conversion-tracking events.'
      - '1,000 requests per day per ad account per app'
  - url: https://help.pinterest.com/en/business/article/validating-your-set-up-with-event-testing
    quotes:
      - 'We surface warnings based on missing recommended identifiers.'
  - url: https://help.pinterest.com/en/business/article/eqs
    quotes:
      - 'Event Quality Score shows an advertiser’s event health as a score of either Good, Fair or Needs Improvement.'
      - 'Provides 3 important customer information (user identifiers)'
      - 'Has overlap score >90% for all events'
      - 'Provides 2 of 3 customer information (user identifiers)'
      - 'Has overlap score >90% for lower funnel events'
      - 'Provides 1 important event actions'
      - 'Any advertiser not meeting the “fair” criteria'
      - 'this includes parameters like IP Address, Email and External ID'
      - 'Scores should be based on the previous 14 days average. You can toggle back 1 day'
      - 'click the Download button to download a sample list of your events with the corresponding issue'
  - url: https://help.pinterest.com/en/business/article/third-party-partner-integration-set-up-options
    quotes:
      - 'Commerce Platforms Shopify WooCommerce'
      - 'Google Tag Manager Stape'
order: 3
---

The Conversions API takes web, app and offline events from your server.[^1] Pinterest recommends sending the same events through it and the tag,[^2] then [deduplicating](doc:pinterest-ads/setup/deduplication). Partners such as Shopify, WooCommerce and Google Tag Manager offer ready-made integrations.[^7] The steps below are for a direct one.

## 1. Get a token

1. Open [[fact:pinterest-ads#conversions_path]] and choose **Set up API**.[^2]
2. Choose **Conversion access token → Generate new token**.[^1]
3. Copy the token and the ad account ID shown with it.[^2]

This token works only for the Conversions API. An OAuth token with the `ads:write` scope works too, and can call other endpoints,[^1] but it is held to a request limit: 1,000 a day per ad account while your app has trial access. The conversion token has no such limit on that page.[^4]

The token acts for the person who made it. They must own the ad account or have Admin, Analyst, Audience or Campaign on it.[^3] To send events for an account you do not own, get access through [Business Manager](doc:pinterest-ads/admin/add-users#agencies-and-partners); Pinterest advises against passing tokens around.[^2]

## 2. Send an event

```bash
curl -X POST "https://api.pinterest.com/v5/ad_accounts/AD_ACCOUNT_ID/events" \
  -H "Authorization: Bearer CONVERSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "checkout",
      "action_source": "web",
      "event_time": 1797940800,
      "event_id": "ORDER-1001",
      "event_source_url": "https://www.example.com/checkout/complete",
      "opt_out": false,
      "user_data": {
        "em": ["SHA256_OF_LOWERCASED_EMAIL"],
        "client_ip_address": "203.0.113.10",
        "client_user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
        "click_id": "VALUE_OF_THE_EPIK_COOKIE"
      },
      "custom_data": {"currency": "USD", "value": "66.95", "order_id": "ORDER-1001", "num_items": 2}
    }]
  }'
```

This follows Pinterest's documented request[^1] and was not run against a live account. The response gives `num_events_received`, `num_events_processed` and a status for each event.[^1] A batch can partly fail, so compare the two numbers and log the errors.

## Required fields

| Field | Notes[^1][^3] |
|---|---|
| `event_name` | Lower case with underscores, such as `add_to_cart`. See [events](doc:pinterest-ads/reference/events) |
| `action_source` | `web`, `app_android`, `app_ios` or `offline` |
| `event_time` | Unix time in seconds |
| `event_id` | Unique per event; the same value the tag sends |
| `user_data` | At least one of: hashed `em`, `hashed_maids`, or both `client_ip_address` and `client_user_agent` |

Hash `em`, `ph`, `fn`, `ln`, `ge`, `db`, `ct`, `st`, `zp`, `country` and `external_id` with SHA-256. Put emails, names and places in lower case first. Phone numbers are digits only, with the country code and no leading zeros; birth dates are `YYYYMMDD`. Do not hash the IP address, user agent or [`click_id`](doc:pinterest-ads/setup/click-ids).[^1][^3] The IP address and user agent must be the visitor's, not your server's. Do not send `Other`, `null` or a bot's user agent.[^1]

`value` is the order total before tax and shipping.[^1]

## Volume and timing

Batch up to [[fact:pinterest-ads#capi_batch_limit]]. Send events in real time, or within an hour.[^1] Pinterest's API specification gives a limit of 5,000 calls a minute per ad account,[^3] while its rate limit page calls the conversion token unlimited.[^4] Batching keeps you clear of the lower figure.

## Test

Add `?test=true` to the URL. Test events go to a sandbox and are not used for reporting, and only the first 20 in a batch are processed.[^1] Check them in Ads Manager under **Conversions → Test events**, which also warns about missing identifiers.[^5] Remove the parameter before you go live: with it on, the API still answers normally but records nothing.[^3]

## Event Quality

The **Event quality** tab under **Conversions** grades each source on three things: customer information (IP address, email, external ID), product details (product ID, value, currency), and overlap between tag and server events.[^6]

Pinterest describes the usual profile of each grade:

| Grade | Customer information | Product details | Overlap[^6] |
|---|---|---|---|
| Good | 3 kinds | The important ones that apply | Over 90 percent on all events |
| Fair | 2 of 3 | 1 important one | Over 90 percent on events near the sale |
| Needs improvement | Anything that does not meet Fair | | |

The score is an average of the previous 14 days, so a fix shows slowly. Switch the view to one day to see whether it worked. Click a parameter to see what is wrong and download sample events that have the problem.[^6]

---
title: Conversions API
summary: Send events from your server with a POST to api.pinterest.com/v5/ad_accounts/{id}/events, using a conversion token from Ads Manager, with the same event_id the tag sends.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://help.pinterest.com/en/business/article/getting-started-with-the-conversions-api
  - https://help.pinterest.com/en/business/article/validating-your-set-up-with-event-testing
  - https://help.pinterest.com/en/business/article/eqs
  - https://newsroom.pinterest.com/news/pinterest-rolls-out-new-tools-to-help-advertisers-discover-emerging-trends-and-measure-success
order: 3
---

The Conversions API takes web, app and offline events from your server. Pinterest recommends sending the same events through it and the tag, then [deduplicating](doc:pinterest-ads/setup/deduplication). Shop platforms and tag managers offer partner integrations that do this without code; the steps below are for a direct integration. Pinterest launched it in 2021 as the API for Conversions.

## 1. Get a token

Open [[fact:pinterest-ads#conversions_path]], choose **Set up API**, then **Conversion access token → Generate new token**. Copy the token and the ad account ID shown with it. This token works only for the Conversions API; an OAuth token with the `ads:write` scope works too, and can call other endpoints.

To send events for an account you do not own, get access through Business Manager rather than sharing tokens.

## 2. Send an event

```bash
curl -X POST "https://api.pinterest.com/v5/ad_accounts/AD_ACCOUNT_ID/events" \
  -H "Authorization: Bearer CONVERSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "checkout",
      "action_source": "web",
      "event_time": 1765900000,
      "event_id": "ORDER-1001",
      "event_source_url": "https://www.example.com/checkout/complete",
      "opt_out": false,
      "user_data": {
        "em": ["<sha256 of lowercased email>"],
        "client_ip_address": "203.0.113.10",
        "client_user_agent": "Mozilla/5.0 ...",
        "click_id": "<value of the _epik cookie>"
      },
      "custom_data": {"currency": "USD", "value": "66.95", "order_id": "ORDER-1001", "num_items": 2}
    }]
  }'
```

This follows Pinterest's documented request and was not run against a live account. The response reports `num_events_received`, `num_events_processed` and a status for each event, so one bad event does not hide the others.

## Required fields

| Field | Notes |
|---|---|
| `event_name` | Lower case with underscores, such as `checkout` or `add_to_cart`. See [events](doc:pinterest-ads/reference/events) |
| `action_source` | `web`, `app_android`, `app_ios` or `offline` |
| `event_time` | Unix time in seconds |
| `event_id` | Unique per event; the same value the tag sends |
| `user_data` | At least one of: hashed `em`, `hashed_maids`, or both `client_ip_address` and `client_user_agent` |

Hash `em`, `ph`, `fn`, `ln`, `ge`, `db`, `ct`, `st`, `zp`, `country` and `external_id` with SHA-256 after normalizing. Do not hash IP, user agent or `click_id`. Pinterest asks for real user agents, not `Other`, empty or bot strings.

## Volume and timing

Batch up to [[fact:pinterest-ads#capi_batch_limit]]. Send events in real time, or within an hour.

## Test

Add `?test=true` to the URL. Test events go to a sandbox and are not used for reporting; only the first 20 in a batch are processed. Check them in Ads Manager under **Conversions → Test events**, which also warns about missing identifiers.

## Event Quality

Ads Manager's **Event quality** tab grades the tag, the Conversions API and other sources as Good, Fair or Needs improvement, over the previous 14 days. It scores three things: customer information (IP, email, external ID), product details (product ID, value, currency), and overlap between tag and server events. Good needs three identifiers and more than 90 percent overlap on all events.

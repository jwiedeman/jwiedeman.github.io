---
title: Conversions and Events API
summary: AdRoll's server-to-server API, in open beta, accepts the five standard events with an adct click ID or first-party cookie; access is by request and it must not repeat what the pixel already sends.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/48086278746893-AdRoll-Conversions-and-Events-API
  - https://help.adroll.com/hc/en-us/articles/360045120371-User-Event-Audience
  - https://help.adroll.com/hc/en-us/articles/230162907-AdRoll-API-Overview
  - https://help.adroll.com/hc/en-us/articles/4413646006797-Personal-Access-Tokens
order: 5
---

The Conversions and Events API sends events from your server instead of the visitor's browser. Use it for what the pixel cannot see: purchases in a logged-in portal, signed contracts, qualified leads in a CRM, phone orders. For most sites it adds to the pixel rather than replacing it, because the pixel also does the cookie matching with ad exchanges that retargeting needs.

## Before you start

- It is in **open beta** and free with an account during the beta.
- Ask your account manager or AdRoll support for a **Server Access Token**. This is not the Personal Access Token used by AdRoll's other APIs.
- Endpoints, authentication and payload fields are in AdRoll's developer documentation at developers.adroll.com, which we could not read without a browser. We have not called the API, so this page gives no request sample.

## What each event needs

| Field | Rule |
|---|---|
| `event_name` | One of `homeView`, `productSearch`, `pageView`, `addToCart`, `purchase`. No custom names |
| Identifier | At least one of: the AdRoll click ID (`adct`) or a first-party cookie value |
| Other identifiers | Accepted but, according to AdRoll, not yet used for matching |

## Capture the click ID

When someone clicks an AdRoll ad, the landing URL gains `?adct=...`. Read it on arrival, store it with the user or order, and send it with the later event. A click ID can be matched for [[fact:adroll#click_id_window]] after the click; later events are still accepted but may not be credited to the ad. For longer sales cycles, store a first-party cookie value as well. See [click ID and cookies](doc:adroll/reference/click-id-and-cookies).

## Make the events count

1. Create a **User Event** audience for each event, under **Audiences → Website Audiences**, and tick **This is a conversion audience** for purchases. Without one, AdRoll says the event may not feed bidding.
2. Test with `dry_run=true`. The request is validated and logged without touching audiences or reports.
3. Then switch to live events and check that they appear in reporting.

## Do not send an event twice

AdRoll does not describe any deduplication between pixel and API. If the pixel already records a page view or purchase, do not send it from the server too. Split by event: browser events by pixel, back-office events by API.

You remain responsible for consent. The API does not check whether the person agreed to advertising tracking; your server must.

## Other APIs

AdRoll's REST APIs automate campaign, audience and creative management and reporting. Authenticate with OAuth or with a Personal Access Token created in your settings.

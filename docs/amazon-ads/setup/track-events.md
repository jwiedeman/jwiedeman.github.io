---
title: Track events and conversions
summary: Send events with amzn("trackEvent"), then create a conversion definition for each one, because an event with no definition is counted but never attributed to a campaign.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/01-overview
  - https://advertising.amazon.com/API/docs/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/01-send-first-event
order: 2
---

Two steps make a conversion. The page sends an event with a name you choose. In Ads data manager you then map that name to one of Amazon's twelve conversion types. Until the second step, the event shows as **Empty conversion type** and does nothing for attribution or reporting.

## Send an event

```javascript
amzn("trackEvent", "Off-AmazonPurchases", {
  value: 149.99,
  currencyCode: "USD",
  unitsSold: 2,
  productId: "SKU-12345",
  clientDedupeId: "ORDER-12345"
});
```

Not run. It needs the [base code](doc:amazon-ads/setup/install) above it on the page. The values are placeholders for your order data.

Names are free-form. Amazon suggests names such as `PageView`, `AddToShoppingCart`, `Checkout`, `Off-AmazonPurchases`, `Lead`, `Signup`, `Subscribe`, `Contact`, `Search` and `Application`, and its GTM template offers the same list, but none of them is reserved. A name gets meaning only from the definition you map it to. The [events reference](doc:amazon-ads/reference/events) lists the conversion types, attributes and limits.

Fire each event only on pages where the action can happen. A `Lead` event on a page without a form inflates the lead count.

### Three ways to call it

| Where the data is | Call it |
|---|---|
| On a confirmation page at load | In a script after the base code |
| On a simple link | In an `onclick` attribute |
| On a button or dynamic element | From an event listener, once the values exist |

If attributes arrive empty, the values were not set when the call ran.

## Turn events into conversions

1. Open the ad tag's dataset in Ads data manager and go to the **Events** tab.
2. Choose the event and **create a conversion definition**.
3. Pick the **conversion type**. Source is Amazon Ad Tag.
4. Set the **value**. For an off-Amazon purchase this is money with a currency, and it drives off-Amazon sales and ROAS. For other types it is an optional number on your own scale.
5. Choose the **counting method**: every event, or the first event only (one per ad click or view within 24 hours). Use first-only for sign-ups and leads that people may repeat.

A definition must also be attached to a campaign before it reports anything. The Events API creates definitions by itself, but it does not attach them.

## Who can be counted

An event is attributed only if Amazon can link it to a person who saw or clicked an ad. Amazon uses its cookies, the [click token](doc:amazon-ads/reference/cookies) from the landing page, and any hashed email or phone you add with `setUserData`. Events without any of these are recorded and never attributed.

```javascript
amzn("setUserData", {
  email: "person@example.com",
  phonenumber: "15555550100",
  gdpr: { enabled: false, consent: "" },
  ttl: 9600
});
```

Not run. The library hashes the values with SHA-256 in the browser before sending, and stores the token in an `aatToken` cookie. Lowercase and trim emails; give phone numbers with country code and digits only. From the EU or UK, the `gdpr` object must be enabled and carry a TCF string. The token's `ttl` cannot exceed 604,800 seconds (seven days).

If you cannot send email or phone, a **Match ID** (a stable ID of your own, such as a loyalty number, with no personal data in it) can be sent as `match_id` on events and reused in the [Events API](doc:amazon-ads/setup/server-side).

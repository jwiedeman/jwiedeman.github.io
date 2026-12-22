---
title: Track events and conversions
summary: Send events with amzn("trackEvent"), then create a conversion definition for each one, because an event with no definition is counted but never attributed to a campaign.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes.md
    quotes:
      - "There are no reserved or standard event names, and naming an event a particular way does not create a conversion definition for it."
      - "as an alternative ad-identifier to the standard browser cookie"
      - "The names below are a recommendation, not a requirement."
      - "The AAT library hashes all identifiers client-side (SHA-256) before transmitting to Amazon."
      - "When sending from an EU or UK region, GDPR information is mandatory."
      - "Token TTL must not exceed 7 days (604800 seconds)."
      - "Phone numbers: include country code, no text, symbols, spaces, or leading/trailing spaces."
      - "Email addresses: lowercase, no leading or trailing spaces."
      - "Use a stable, unique identifier, for example a loyalty ID, a CRM ID, or an internal user ID"
      - "Do not use PII. No names, emails or phone numbers in the value."
      - "Amazon maps the match_id to an Amazon user, using third-party cookies or hashed PII where it has been shared."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "Adding the Lead event code to a page with no lead form will make the lead count inaccurate."
      - "searchable and filterable by date, and where you create a conversion definition for an event"
      - "For the Off-Amazon purchase type, a monetary value with its currency."
      - "For every other type, an optional unit-less value"
      - "Count first event only counts one conversion per ad click or view within 24 hours"
      - "There are 12 conversion types."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "no conversion definition classifies it yet, so it is not interpreted for attribution or reporting"
      - "Values undefined at call time"
      - "This token enables deterministic click-to-conversion attribution without relying on third-party cookies."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "First, create a Conversion Definition. Second, associate that definition with a campaign."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/01-send-first-event.md
    quotes:
      - "An unattached definition reports zero conversions while every send succeeds."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "without an identifier that resolves to an Amazon user, conversions cannot be attributed back to ad activity"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/destinations-and-data-sharing.md
    quotes:
      - "Share the dataset with destination accounts to make the Conversion Definition available for attribution and campaign optimization."
      - "Without a destination, your data stays in Ads data manager"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/account-setup-and-data-sharing.md
    quotes:
      - "Select a destination: Attribute off-Amazon conversions"
order: 2
---

A conversion takes four steps. The page sends an event with a name you choose. You map that name to one of Amazon's twelve conversion types. You share the dataset for attribution. Then the mapping, called a conversion definition, is attached to a campaign. Before the second step the event shows as **Empty conversion type** and does nothing for attribution or reporting.[^3]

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

Not run. It needs the [base code](doc:amazon-ads/setup/install) above it on the page, and the values are placeholders for your order data.

No event name is reserved.[^1] Amazon recommends `PageView`, `AddToShoppingCart`, `Checkout`, `Off-AmazonPurchases`, `Lead`, `Signup`, `Subscribe`, `Contact`, `Search` and `Application`, and using them saves explaining your own list to the next person. But even `Off-AmazonPurchases` is not a purchase until you map it.[^1] The [events reference](doc:amazon-ads/reference/events) has the types, attributes and limits.

Put an event only on pages where the action can happen. A `Lead` call on a page without a form inflates the count.[^2] If attributes arrive empty, the values did not exist yet when the call ran,[^3] so call it from an event listener or after the order data has loaded.

## Turn events into conversions

1. Open the tag's dataset in Ads data manager and go to the **Events** tab.[^2]
2. Create a conversion definition for the event and choose its **conversion type**.
3. Set the **value**. For an off-Amazon purchase it is money with a currency. For any other type it is an optional number on a scale of your own.[^2]
4. Choose the **counting method**: every event, or only the first per ad click or view within 24 hours.[^2] First-only suits sign-ups and leads that people may submit twice.
5. On the dataset's **Destinations** tab, choose **Attribute off-Amazon conversions** and the account that runs the campaigns.[^8] Until the dataset has a destination, it cannot be used for measurement.[^7]
6. Attach the definition to the campaign.[^4] This step is easy to miss. An unattached definition reports zero while every event arrives correctly.[^5]

## Give Amazon something to match

An event is credited to an ad only if Amazon can tie it to a person who saw or clicked one.[^6] Third-party cookies and the [click token](doc:amazon-ads/reference/cookies) do part of that.[^3] A hashed email or phone is an alternative that does not depend on cookies:[^1]

```javascript
amzn("setUserData", {
  email: "person@example.com",
  phonenumber: "15555550100",
  gdpr: { enabled: false, consent: "" },
  ttl: 9600
});
```

Not run. You pass plain values and the library hashes them in the browser.[^1] Four rules apply:[^1]

- Email in lowercase with no spaces around it.
- Phone as digits only, with the country code.
- From the EU or UK, set `gdpr.enabled` to `true` and pass a TCF string in `consent`.
- `ttl` is in seconds and at most 604,800, which is seven days.

### Match ID

If you may not send email or phone, send `match_id` with each event: a stable ID of your own, such as a loyalty number, with no personal data in it.[^1] Use the same value in the [Events API](doc:amazon-ads/setup/server-side), and an in-store sale can be tied to an earlier visit. It is not a complete substitute. Amazon first has to link the ID to a person, through a third-party cookie or a hashed email or phone that you shared at some point.[^1]

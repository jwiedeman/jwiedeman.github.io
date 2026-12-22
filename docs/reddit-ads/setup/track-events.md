---
title: Track events
summary: Send conversions with rdt('track'), using one of eight standard names or Custom, with value, currency, item count, products and a conversionId, and pass email or phone in the init call for matching.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
    quotes:
      - "For easy point-and-click conversion event setup, we recommend using the event setup tool."
      - "itemCount (integer) itemCount: 2 value (float) value: 19.99 currency (string) currency: 'USD' conversionId (string)"
      - "don’t set up multiples of the same conversion event for the Reddit Pixel. This means you should include all the metadata you need in one event."
      - "We recommend keeping the base PageVisit event and passing metadata values in a separate event on the same page."
      - "We recommend adding these parameters to the init call. If this information isn't known at page load, you can add them to the track call."
      - "This free-form and case-sensitive value may use any UTF-8 character and can have up to 64 characters including spaces."
      - "such as when a user clicks your ad in one browser but completes conversion in a different one"
      - "All parameters can be shared unhashed or pre-hashed."
      - "You can create a custom conversion event by setting EventName to Custom and assigning customEventName"
      - "quantity: 1, itemPrice: 15.99"
  - url: https://raw.githubusercontent.com/reddit/reddit-gtm-template/master/template.tpl
    quotes:
      - "Currency should follow the ISO 4217 standard"
      - "The value of the transaction as a decimal value of currency."
      - "Conversion ID is used for deduplication and prevents the same conversion event from being processed more than once if it is sent multiple times."
  - url: https://business.reddithelp.com/articles/Knowledge/advanced-matching-for-developers
    quotes:
      - "Lowercase the address: Convert the email to lowercase."
      - "Remove the first plus sign (+) and all characters after it in the local part, leaving the @ and domain unchanged."
      - "Strip periods (.) from the username."
      - "A user's phone number in E.164 format."
      - "You can choose to hash and normalize email addresses with redditNormalizeEmail for the Reddit Pixel."
      - "will still be accepted, but a warning will appear in the Events Manager"
  - url: https://business.reddithelp.com/articles/Knowledge/automated-advanced-matching
    quotes:
      - "By default, this feature is turned off."
      - "You may enable automated advanced matching for specific match keys in Events Manager > Pixel Configuration > Settings."
      - "this data will be normalized and hashed with SHA-256 before the Pixel receives it"
      - "iFrames, like those used for Shopify sites, aren’t supported."
      - "Advertisers in certain sensitive categories may not enable this feature."
      - "it may take up to four hours for data to start ingesting"
  - url: https://business.reddithelp.com/articles/Knowledge/event-deduplication
    quotes:
      - "Events must be sent within two days for proper deduplication."
  - url: https://business.reddithelp.com/articles/Knowledge/Events-Manager
    quotes:
      - "The percentage of events matched and deduplicated based on a shared conversion ID, across sources or within the same source."
order: 2
---

The quickest route is the **event setup tool** in Events Manager, which creates events by pointing and clicking.[^1] Use code when you need the real order value or a conversion ID.

## The call

Reddit's documented shape; not run by us. Put it after the base code.

```js
rdt('track', 'Purchase', {
  value: 25.00,              // decimal amount in the currency
  currency: 'USD',
  itemCount: 2,
  conversionId: 'ORDER-10001',
  products: [{ id: 'SKU-123', name: 'Tee shirt', category: 'Apparel', quantity: 2, itemPrice: 12.50 }]
});
```

| Parameter | Use |
|---|---|
| `value`, `currency` | Order value as a decimal (10.99, not 1099) and its ISO 4217 code[^2] |
| `itemCount` | Number of items, as an integer[^1] |
| `products` | `id`, `name`, `category`, `quantity`, `itemPrice`.[^1] Use the IDs from your catalog if you run dynamic product ads |
| `conversionId` | Unique per conversion. Stops Reddit from processing the same one twice[^2] |
| `customEventName` | With `'Custom'` only. Up to 64 characters, case-sensitive[^1] |

Fire each conversion once, with all its metadata in that single call; Reddit warns that several calls for the same conversion upset deduplication. Leave the `PageVisit` in the base code as it is and send metadata in a separate event on the same page.[^1]

An order confirmation page that is reloaded fires `Purchase` again. Using the order number as `conversionId` covers that, because Reddit also matches IDs within one source,[^6] but only for repeats within [[fact:reddit-ads#dedup_send_within]].[^5] To stop later ones, have your page fire the event once per order. The order number is also the ID your server knows for [deduplication](doc:reddit-ads/setup/server-side#deduplication).

## Match keys

Match keys help Reddit tie a conversion to a person who saw or clicked an ad, for example when they click in one browser and buy in another. Pass them in the init call if you know them at page load, otherwise in the track call:[^1]

```js
rdt('init', 'a2_XXXXXXXXXXXX', {
  email: 'person@example.com',
  phoneNumber: '+15554441234',
  externalId: 'customer12345'
});
```

Add them to the `init` line you already have. Values may be sent plain or pre-hashed with SHA-256.[^1] If you hash an email, normalize it Reddit's way first: lowercase it, then remove anything from a `+` to the `@`, then remove the dots before the `@`. This applies to every address, not only Gmail. The pixel provides `redditNormalizeEmail()` for it. Phone numbers use E.164, such as `+15554441234`. Badly formatted values are accepted, with a warning in Events Manager.[^3]

## Automated advanced matching

If you cannot edit the code, the pixel can collect emails and phone numbers from the page and its forms, and hash them. This is off by default. Turn it on for each match key in **Events Manager → Pixel Configuration → Settings**, and allow four hours for data to start. It does not work when the pixel runs inside an iframe, as on Shopify, and advertisers in some sensitive categories may not use it.[^4] Read the [consent rule](doc:reddit-ads/setup/consent#automated-advanced-matching) before you turn it on.

## Event list

The eight standard names, and which of them campaigns can optimize for, are on [standard events](doc:reddit-ads/reference/events).

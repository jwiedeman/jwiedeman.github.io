---
title: Track events
summary: Send conversions with rdt('track'), using one of eight standard names or Custom, with value, currency, item count, products and a conversionId, and pass email or phone in the init call for matching.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/supported-conversion-events
  - https://business.reddithelp.com/articles/Knowledge/advanced-matching-for-developers
  - https://business.reddithelp.com/articles/Knowledge/event-deduplication
  - https://github.com/reddit/reddit-gtm-template
  - https://business.reddithelp.com/articles/Knowledge/automated-advanced-matching
order: 2
---

The quickest route is the **event setup tool** in Events Manager, which creates events by pointing and clicking. Use code when you need the real order value or a conversion ID.

## The call

Reddit's documented shape; not run by us.

```js
rdt('track', 'Purchase', {
  value: 25.00,              // decimal amount in the currency
  currency: 'USD',
  itemCount: 2,
  conversionId: 'ORDER-10001',
  products: [{ id: 'SKU-123', name: 'Tee shirt', category: 'Apparel' }]
});
```

| Parameter | Use |
|---|---|
| `value`, `currency` | Order value as a decimal (10.99, not 1099) and its ISO 4217 code |
| `itemCount` | Number of items. Reddit's GTM template leaves it off `Lead` and `SignUp` |
| `products` | `id`, `name`, `category`. Product IDs must match your catalog for dynamic product ads |
| `conversionId` | Unique per occurrence. Needed if CAPI sends the same event |
| `customEventName` | With `'Custom'` only. Up to 64 characters, case-sensitive |

Fire each conversion once, with all its metadata in that single call. Reddit warns that duplicate calls for the same conversion make deduplication less reliable. Keep the `PageVisit` from the base code and send metadata in a separate event on the same page.

## Who converted

Match keys help Reddit tie a conversion to a person who saw or clicked an ad, including across devices. Pass them in the init call if you know them at page load, otherwise in the track call:

```js
rdt('init', 'a2_XXXXXXXXXXXX', {
  email: 'person@example.com',
  phoneNumber: '+15554441234',
  externalId: 'customer12345'
});
```

Values may be sent plain or pre-hashed with SHA-256. If you hash, normalize first: Reddit lowercases emails, removes anything after a `+` in the local part and removes dots from the local part before hashing. The pixel provides `redditNormalizeEmail()` to do this. Phone numbers use E.164 (`+15554441234`). **Automated advanced matching**, off by default, makes the pixel collect emails and phone numbers shown on the page or typed into forms, hashing them before sending. Turn it on per match key in **Events Manager → Pixel Configuration → Settings**. Reddit says the pixel must then not run on pages where such data appears before consent or notice, and some sensitive categories may not use it.

## Event list

The eight standard names and which can be optimized are on [standard events](doc:reddit-ads/reference/events).

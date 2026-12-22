---
title: Track events
summary: Create the event in Events Manager, then call twq('event') with its ID when the conversion happens, with value, currency, products and a conversion_id for deduplication.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/nextjs-store/README.md
    quotes:
      - "The purchase sets `conversion_id` to the order ID"
      - "The pixel hashes the email and phone number before sending them."
      - "Then create four events in Events Manager (content view, add to cart, checkout initiated, and purchase)"
      - "Event IDs look like `tw-abc12-def34`."
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/nextjs-store/app/order/%5Bid%5D/page.tsx
    quotes:
      - "conversion_id: saved.id,"
      - "email_address: saved.email,"
      - "phone_number: saved.phone,"
      - "claimPurchaseTracking(saved.id)"
  - url: https://docs.tealium.com/client-side-tags/x-pixel-tag/
    quotes:
      - "Currency denoted using the ISO 4217 code."
      - "Text that was searched for on your website"
      - "X click ID that can be included with any request"
      - "Status of a sign up or subscription"
      - "ID associated with a group of product variants."
  - url: https://docs.x.com/x-ads-api/measurement/gtm-server-side
    quotes:
      - "Event ID in Events Manager is the conversion type (for example a Purchase event). It is not the per-occurrence deduplication key."
      - "Plain values are trimmed, lowercased, and hashed"
      - "You do not need deduplication if Pixel and Conversion API send different events."
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 'o={first_name:s,last_name:s}'
      - 't.hashParameter=function(e){return"string"==typeof e&&l(e)?e.toLowerCase():r.default(e).toString()}'
      - 't.logError=function(e){}'
  - url: https://docs.x.com/x-ads-api/analytics
    quotes:
      - "Number of conversions of type ADD TO WISHLIST"
      - "Number of conversions of type LANDING PAGE VIEWS"
      - "Number of conversions of type SUBSCRIPTIONS"
      - "Number of conversions of type DOWNLOAD"
      - "Number of conversions of type CUSTOM"
  - url: https://docs.tealium.com/server-side-connectors/x-conversions-connector/
    quotes:
      - "X provides a 30 minute window for deduplication. Other event types, such as Purchase and Lead, are not deduplicated."
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "Inside the X pixel event source, select Add events on the right side"
      - "ensure to use the deduplication key in both Pixel code snippet and Conversion API request (as conversion_id)"
      - "The phone number should be passed in using E164 Standard"
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/nextjs-store/lib/pixel-contents.ts
    quotes:
      - "content_price: product.price,"
      - "content_type: PRODUCT_CATEGORY,"
      - "num_items: quantity,"
order: 2
---

X's event call carries an ID, not a name such as "purchase". You create each conversion in Events Manager first, and it gets an ID such as `tw-abc12-def34`.[^1] The page sends that ID.

1. Open [[fact:x-ads#events_manager_path]] and select your X Pixel.
2. Click **Add events** and create the event.[^8]
3. Copy its ID into the call below. A store needs a separate event, with its own ID, for each step it wants to count.

## The call

The parameters follow X's sample store.[^2] [^9] We did not run this against a live account.

```js
twq('event', 'tw-abc12-def34', {
  value: 25.00,
  currency: 'USD',
  conversion_id: 'ORDER-10001',
  email_address: 'person@example.com',
  phone_number: '+15551234567',
  contents: [
    { content_id: 'SKU-123', content_name: 'Tee shirt', content_type: 'Shirts', content_price: 12.5, num_items: 2 }
  ]
});
```

Tealium's guide to the pixel lists these further parameters: `search_string` for a search term, `status` for a sign-up or subscription, `content_group_id` for a set of product variants, `twclid` for a click ID you stored yourself, `external_id` and `description`. It says `currency` is an ISO 4217 code.[^3]

## Normalize email and phone first

The pixel hashes email and phone before sending them.[^1] It trims and lowercases names, but it hashes the email exactly as you pass it.[^5] ` Person@Example.com` and `person@example.com` therefore give different hashes. X's own server tag does trim and lowercase,[^4] so the same buyer can end up with two hashes. Trim and lowercase the email yourself, and pass the phone number in E.164 form, such as `+15551234567`, which is what the Conversion API expects.[^8]

## Event ID and conversion ID

- The **event ID** names the kind of conversion. Every purchase has the same one.
- The **conversion ID** names one occurrence, such as order 10001.[^4]

If the pixel and the [Conversion API](doc:x-ads/setup/server-side#deduplication) both report a purchase, both must send the same pair.[^8] If they report different events, you need no conversion ID for this.[^4]

## Do not count a reload as a sale

Tealium says X ignores repeat page views within 30 minutes but does not do this for other types, such as purchases and leads.[^7] A buyer who reloads the thank-you page can then be counted again. X's sample store guards against it by marking the order as tracked before it sends the event.[^2] Do the same, and send the order number as `conversion_id`.

## Event types

X's reporting API counts web conversions under these types: purchase, sign up, site visit, download, custom, add to cart, checkout initiated, content view, payment info addition, add to wishlist, search, landing page view and subscription.[^6] Events Manager shows what you can choose for your account.

## Mistakes are silent

The pixel discards its own errors: the function that should log them is empty.[^5] A malformed call leaves nothing in the browser console, so check with X Pixel Helper or the network panel. See [events do not fire](doc:x-ads/troubleshoot/common-problems#events-do-not-fire).

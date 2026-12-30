---
title: Meta Ads on Shopify
summary: Connect the Meta pixel through the Facebook & Instagram channel, choose a data sharing level that includes the Conversions API, and remove every other copy of the pixel.
status: proven
checked: 2026-12-22
sources:
  - url: https://apps.shopify.com/facebook
    quotes:
      - "Free to install"
      - "Help drive better ad performance by setting up a conversion pixel"
  - url: https://stape.io/blog/facebook-conversion-api-and-shopify
    quotes:
      - "In your Shopify admin, go to Settings → Sales Channels, and get the Facebook & Instagram app from the Shopify App Store"
      - "set Share Preference to Standard, Enhanced, or Maximum, depending on your needs and privacy policy requirements"
      - "it relies on fixed data flows with no control over event parameters or data structure"
      - "Start by checking server-side Purchase delivery; do not assume that every browser event also has a server counterpart"
      - "server events appear there only if the integration sends a test event code"
      - "Install Meta Ads Data Advisor, formerly Meta Pixel Helper"
      - "Start checkout: InitiateCheckout"
  - url: https://analyzify.com/hub/discrepancy-between-facebook-ads-and-shopify
    quotes:
      - "This basic implementation relies solely on Meta pixel for tracking customer browsing behavior"
      - "This implementation uses both Meta pixel and Facebook’s Conversions API"
      - "This highest tier combines Meta pixel, Conversions API, and Facebook’s latest tracking technology"
  - url: https://firstpier.com/resources/shopify-facebook-pixel-integration
    quotes:
      - "CAPI setup happens automatically when you choose Improved or Maximum data sharing"
      - "Maximum level shares the most customer data with Meta"
  - url: https://community.shopify.com/t/meta-pixel-pos/568323
    quotes:
      - "which is designed to send data from all your channels, including POS"
      - "while excluding offline channels like Shopify POS"
  - url: https://analyzify.com/hub/track-meta-facebook-ads-on-shopify
    quotes:
      - "You’re limited to a single Meta Pixel"
      - "It’s quick to install and covers essential events like:"
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "Does not deduplicate events when only using one event source, that is browser-only or server-only"
      - "If you send us two consecutive browser events with the same information, we do not discard either"
      - "sent to the same Pixel ID within 48 hours, we discard the subsequent events"
  - url: https://docs.getelevar.com/docs/how-to-disable-native-facebook-pixel-tracking-in-shopify.md
    quotes:
      - "locate your current pixel and click on the \"Disconnect\" button"
      - "will not deduplicate events sent from Shopify native pixel"
  - url: https://docs.getelevar.com/docs/help-shopify-is-still-loading-my-facebook-pixel-even-though-ive-removed-it-from-the-native-app.md
    quotes:
      - "it indicates that Shopify has cached the Meta (Facebook) Pixel in its Trekkie Load, causing duplicate event firing"
      - "Enable the Meta (Facebook) Pixel Tracking in App and then Disable it again"
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/guides/dynamic-product-audiences
    quotes:
      - "events should use content_type=product because people buy specific products"
      - "Do not use product_group with AddToCart or Purchase"
      - "matches the type of ID(s) included in the content_ids or contents parameter"
      - "Either content_ids or contents is required"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "The sum of all the prices of all the items in the checkout, including duties, taxes, and discounts"
      - "The price at checkout before duties, shipping, and taxes"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "these include any features that rely on scraping the DOM for information or attempting to write to the DOM"
  - url: https://developers.facebook.com/documentation/meta-pixel/advanced/advanced-matching
    quotes:
      - "as a third parameter"
      - "Values will be hashed automatically by the pixel using SHA-256"
  - url: https://changelog.shopify.com/posts/new-default-setting-for-pixel-data-sharing
    quotes:
      - "When we see zero signals coming from a pixel over days or weeks, we will pause data sharing until we see new signals"
      - "adjust pixel settings in Settings > Customer events, and set pixels to 'always on'"
  - url: https://shopify.dev/docs/api/customer-privacy
    quotes:
      - "This API is used to apply consent decisions to Shopify-managed surfaces, like pixels, audiences, and checkout"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://powerdigitalmarketing.com/blog/how-to-configure-the-facebook-conversions-api-with-shopify/
    quotes:
      - "May 17, 2021"
      - "Enhanced uses Advanced Matching, which shares personal information about your customers, including name, location, and email"
      - "Maximum combines all data-sharing options to reach the highest amount of customers. It uses Conversions API"
---

Use the **Facebook & Instagram** sales channel. It is Meta's own app, free to install, and it sets up the pixel for you.[^1] Pasting the [pixel](doc:meta-ads/setup/install) into the theme misses the purchase, because checkout does not use the theme.[^16]

What you give up is control. The app sends a fixed set of data with no say over event details,[^2] and connects a single pixel.[^6]

## Connect it

1. In **Settings → Sales channels**, install **Facebook & Instagram**, then open it and connect your Meta accounts.[^2]
2. Choose a data sharing level.[^2]
3. Connect your pixel, which Meta also calls a data set.
4. [Remove every other copy](#events-counted-twice).

The level decides whether purchases can get past ad blockers. The table follows two outside guides, from the app maker Analyzify[^3] and the agency FirstPier (which calls the middle level "Improved").[^4]

| Level | Browser pixel | Conversions API, from Shopify's servers |
|---|---|---|
| Standard | Yes | No |
| Enhanced | Yes | Yes |
| Maximum | Yes | Yes, and the most customer data |

An older guide, from the agency Power Digital in May 2021, says that only Maximum uses the Conversions API.[^17] Check your own store in Meta's Events Manager, which shows whether purchases arrive from the browser, the server or both.

Do you also sell in person? A reply on Shopify's community forum says that Maximum sends Shopify POS sales to Meta as well, and that Enhanced leaves them out.[^5]

## What it sends

Analyzify lists page views, product views, adds to cart and purchases as the main events.[^6] Stape's test steps add the start of checkout.[^2] Neither claims to be the full list, so look at your own pixel's events before you plan a campaign around one.

Look at the purchase first. Stape warns not to assume that every browser event has a server copy.[^2] An event that comes only from the browser is lost whenever the pixel is blocked.

## Events counted twice

Meta removes a duplicate when a browser event and a server event share a name and an event ID and arrive within 48 hours. It does not remove two **browser** events, even if they are identical.[^7] So the channel's own server events are not the problem, but a second pixel doubles your purchases. Look in:

1. **Theme code.** Search `layout/theme.liquid` for `fbevents.js` and `fbq(`.
2. **[[fact:shopify#customer_events_path]] → Custom pixels.** Open any you do not recognise.
3. **Google Tag Manager** and other marketing apps. Elevar, a tracking vendor, warns that Meta does not match the channel's events with those from a GTM setup.[^8]

If you would rather keep another setup, open the channel's **Settings → Data sharing** and click **Disconnect** next to the pixel.[^8]

**Still there after you disconnect it?** View the page source and search for your pixel ID. Elevar has seen Shopify keep a cached copy. Its first fix is to connect the pixel in the channel again and then disconnect it again.[^9]

## Values that do not match

If you write your own pixel, Shopify gives you two amounts. `totalPrice` includes duties and taxes, and `subtotalPrice` is the price before duties, shipping and taxes.[^11] Pick one and use it in every tool, or return on ad spend cannot be compared between them. We found no published statement of which amount the channel sends. Compare a taxed test order with the value in Events Manager. For Google's app the answer [is documented](doc:shopify/with/google-analytics#values-that-do-not-match).

## Product IDs and catalog ads

Shopify gives a product one ID and each of its variants another. Meta matches events to your catalog by ID, so the two have to agree:

- Purchases and adds to cart should use `content_type: 'product'` with the ID of the exact item bought. Meta says not to use `product_group` for them.[^10]
- The `content_type` has to match the kind of ID you send.[^10]

We found no published statement of which ID the channel sends. Open one event, and compare its `content_ids` with an item in Commerce Manager.

If you write your own pixel, include the IDs. Meta requires either `content_ids` or `contents` for catalog ads.[^10]

```js
analytics.subscribe('checkout_completed', (event) => {
  const c = event.data.checkout;
  const ids = c.lineItems
    .map(line => line.variant?.id)
    .filter(id => id != null && String(id).trim() !== '')
    .map(String);
  const catalog = ids.length ? { content_type: 'product', content_ids: ids } : {};
  fbq('track', 'Purchase', {
    ...catalog,
    value: c.totalPrice?.amount,
    currency: c.currencyCode,
  }, { eventID: event.id });
});
```

This goes in a [custom pixel](doc:shopify/setup/add-scripts#custom-pixel) that has already loaded Meta's library, and it assumes that your catalog uses variant IDs. We wrote it from both companies' references and have not run it on a live store. The `eventID` only helps if your own server sends the same ID.

### Check an order with a missing variant

Suppose the first line has variant ID `123` and the second has no variant. Converting both values directly to strings would send `["123", "undefined"]`. The example sends only `["123"]`. If no valid IDs remain, it still calls `Purchase` but leaves out the catalog fields. That event lacks the item IDs needed for catalog matching.[^10]

Check the count of usable IDs against the original order lines. The purchase amount still covers the whole order, so a correct total does not guarantee every product was matched. If the catalog uses prefixed IDs, compare the exact strings before adopting the example.

## What the sandbox stops

Custom pixels run in a sandbox, where features that read the page do not work.[^12] Meta's library therefore cannot pick up an email address from a form on your store. Pass customer details yourself, in the third argument of `fbq('init', ...)`.[^13] See [the sandbox](doc:shopify/setup/add-scripts#what-the-sandbox-breaks).

## When events stop for no reason

Shopify pauses data to a marketing pixel when it sees no signals from it for days or weeks. A store that has paused its ads may meet this. To prevent it, set the pixel to **Always on** in **[[fact:shopify#customer_events_path]]**.[^14]

## Test it

Meta's browser extension, now called Meta Ads Data Advisor, shows what the pixel sends. Server events appear under **Test Events** only if the integration sends a test code, so their absence there proves nothing.[^2]

## Consent

[Shopify's privacy settings](doc:shopify/setup/consent) apply to pixels.[^15] The Conversions API gets around ad blockers; it is not a way around a refusal. Whichever level you choose, your privacy policy has to cover the customer details you share.

---
title: Google Tag Manager on Spree
summary: "The Next.js storefront sends ecommerce events as soon as you set GTM_ID, but its item IDs do not match between events and its purchase value includes tax and shipping."
status: proven
checked: 2026-12-30
sources:
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/environment-variables
    quotes:
      - 'Google Tag Manager container ID (e.g. GTM-XXXXXXX). Leave empty to disable'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/gtm/provider.ts
    quotes:
      - 'pushEcommerceEvent("view_item_list", {'
      - 'pushEcommerceEvent("select_item", {'
      - 'pushEcommerceEvent("remove_from_cart", {'
      - 'pushEcommerceEvent("begin_checkout", buildOrderEcommercePayload(cart));'
      - 'item_id: variant?.id || product.default_variant_id || product.id,'
      - 'item.item_id = variant.sku;'
      - 'item_id: lineItem.id,'
      - 'sendGTMEvent({ ecommerce: null });'
      - 'value: safeParseFloat(order.total),'
      - 'tax: safeParseFloat(order.tax_total),'
      - 'const key = `gtm_purchase_${order.number}`;'
      - 'of several orders: report it once'
      - '"quick-search": "Quick Search",'
      - '"search-results": "Search Results",'
      - 'listId: source,'
  - url: https://github.com/spree/spree_google_analytics
    quotes:
      - 'For users using our default headless storefront, you don''t need to install this extension'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - 'Don''t include shipping or tax.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/app/%5Bcountry%5D/%5Blocale%5D/(storefront)/products/%5Bslug%5D/ProductDetails.tsx
    quotes:
      - 'A failed add keeps what the shopper typed and reports nothing.'
      - 'type: "product_added_to_cart",'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/app/%5Bcountry%5D/%5Blocale%5D/(checkout)/checkout/%5Bid%5D/CheckoutPageContent.tsx
    quotes:
      - 'Handle payment completion (called by PaymentSection after payment is confirmed)'
      - 'track({ type: "payment_chosen", cart: currentOrder });'
  - url: https://spreecommerce.org/docs/developer/upgrades/spree-6-vs-older-versions
    quotes:
      - 'An order completes even if the customer closes the tab during payment.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/gtm/GtmScript.tsx
    quotes:
      - 'return gtmId ? <GoogleTagManager gtmId={gtmId} /> : null;'
  - url: https://spreecommerce.org/docs/developer/core-concepts/data-privacy
    quotes:
      - 'Cookie consent belongs to your storefront, not to Spree.'
  - url: https://spreecommerce.org/docs/integrations/analytics/google-tag-manager
    quotes:
      - 'Select Google Tag Manager in the Client Type dropdown field'
      - 'you must set up GA4 inside of your GTM workspace manually'
      - 'spree add --gem spree_google_analytics'
      - 'navigate to the Integrations tab'
  - url: https://raw.githubusercontent.com/spree/spree_google_analytics/main/spree_google_analytics.gemspec
    quotes:
      - 's.add_dependency ''spree_storefront'', spree_opts'
      - 's.add_dependency ''spree_admin'', spree_opts'
  - url: https://spreecommerce.org/docs/developer/upgrades/5.6-to-6.0
    quotes:
      - 'are not part of Spree 6.0. Remove both and add'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/app/%5Bcountry%5D/%5Blocale%5D/(checkout)/order-placed/%5Bid%5D/OrderPlacedContent.tsx
    quotes:
      - 'track({ type: "order_completed", order: result });'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/search/SearchBar.tsx
    quotes:
      - 'source: "quick-search",'
      - 'const DEBOUNCE_MS = 150;'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/components/layout/ThirdPartyScripts.tsx
    quotes:
      - 'checkout link, a company invitation and an email confirmation open: their'
      - 'address carries a token, which any script on the page could read.'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/types.ts
    quotes:
      - 'What the shopper would consent to. Nothing reads it yet.'
---

## Next.js storefront (Spree 6)

Set one environment variable and redeploy:[^1]

```bash
GTM_ID=GTM-XXXXXXX
```

Leave it empty to turn tracking off. Do not install the `spree_google_analytics` gem, although Spree's integration page tells you to: its README says the headless storefront does not need it.[^3] It also depends on the Rails admin and storefront,[^11] which Spree 6 does not include.[^12]

The storefront then pushes these events in the Google Analytics ecommerce format, and clears the previous `ecommerce` object before each one:[^2] `view_item_list`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` and `view_search_results`. You still create the tags and triggers. There is no refund event.

## Consent is yours to add

The container loads for every visitor once `GTM_ID` is set.[^8] The only exceptions are a few pages whose address carries a secret token, such as company invitations and email confirmations.[^15] The code labels the integration as "analytics" for consent purposes, but nothing reads that label yet.[^16] Spree says cookie consent belongs to your storefront.[^9] If you need it, set [consent defaults](doc:google-tag-manager/setup/consent) before the container starts.

## Known faults in the events

We found these by reading the storefront's code in December 2026. They are in your copy of the code too, so you can fix them there.

**Item IDs do not match.** The same product goes out under three different IDs:[^2]

| Event | `item_id` |
|---|---|
| Lists, search, and a normal product view | The default variant's ID |
| `add_to_cart` | The chosen variant's SKU, if it has one |
| Cart, checkout and `purchase` | The ID of the cart line, which is different in every order |

Reports by item ID therefore cannot connect views to sales, and ad platforms cannot match purchases to a product feed. Use `item_name` in reports until it is fixed. To fix it in `src/lib/analytics/gtm/provider.ts`, send the variant ID everywhere: use `lineItem.variant_id` in `mapLineItemToGA4Item`, and remove the lines in `mapProductToGA4Item` that replace the ID with the SKU. We have not run that change against a store.

**Purchase value includes tax and shipping.** `value` is the order total, and tax and shipping are also sent separately.[^2] Google asks for a `value` without them.[^4] Expect Analytics revenue to be higher than your net sales.

**`add_to_cart` counts failures in older copies.** The code we read on 2026-12-22 sent it whether or not the item was added. The current code sends it only after the add succeeds.[^5] If your copy is older, merge the update.

**`add_payment_info` is late.** It fires after the payment is confirmed and just before the order completes, not when the shopper picks a method,[^6] so a funnel shows almost nobody dropping out between it and `purchase`.

**One search counts several times.** `view_search_results` fires each time the header shows new suggestions while the shopper types,[^14] and again on the results page. Tell them apart by the items' list ID, `quick-search` or `search-results`.[^2]

## When purchases are missing

`purchase` fires in the browser, on the confirmation page.[^13] Spree completes an order even if the shopper closes the tab during payment,[^7] so those orders never reach Analytics.

It is sent once per order number and remembered in the browser's `localStorage`, so reloading the page does not repeat it. When you test, place a new order each time. A marketplace order split between sellers is reported as one purchase.[^2]

## Rails storefront (Spree 5)

1. Run `bundle add spree_google_analytics && bin/rails g spree_google_analytics:install`, then restart the server.
2. In the admin, open **Integrations** and click **Connect Google Analytics**.
3. Set **Client Type** to **Google Tag Manager**, enter the container ID and leave the Measurement ID blank.

The integration runs Tag Manager or Analytics, not both. To use both, add Analytics inside the container.[^10]

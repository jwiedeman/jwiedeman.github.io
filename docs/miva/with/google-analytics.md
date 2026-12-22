---
title: Google Analytics on Miva
summary: Miva's GA4 support is a Tag Manager container plus a data layer that you import. The currency is fixed in the file, and some events fire early.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/release-notes/miva10/miva-10-07-00-feature-list/
    quotes:
      - 'Existing Google Analytics module has been deprecated and now replaced with Google Analytics 4 integration via template code.'
      - 'Shadows now natively supports Google Analytics 4 via Google Tag Manager.'
  - url: https://github.com/mivaecommerce/google-analytics
    quotes:
      - 'This repo provides Miva XML provisioning and Google Tag Manager JSON import files'
  - url: https://github.com/mivaecommerce/google-analytics/blob/main/install/GTM-import.json
    quotes:
      - '"name": "GA4 - Tag - GA4 Configuration"'
      - '"name": "GA4 - Tag - Track Event"'
      - '"name": "GA4 - Variable - Measurement ID"'
      - '"value": "staging.example.com"'
      - '(add_payment_info|add_shipping_info|add_to_cart|add_to_wishlist|begin_checkout|generate_lead|login|purchase|remove_from_cart|search|select_item|select_promotion|sign_up|view_cart|view_item|view_item_list|view_promotion)'
      - '"value": "{{Miva - Data Layer - Canonical URL}}"'
  - url: https://raw.githubusercontent.com/mivaecommerce/google-analytics/main/install/miva-import.xml
    quotes:
      - '<mvt:assign name="l.settings:currency" value="''USD''" />'
      - '<JavaScriptResource_Delete code="GTM-dataLayer"/>'
      - '<mvt:elseif expr="''OSEL'' IN l.settings:page:code">'
      - '<mvt:assign name="l.data_layer_item:ecommerce:value" value="l.settings:basket_or_order:total" />'
      - 'adprButtonSelector: ''[data-hook="add-to-cart"], #js-add-to-cart'''
      - 'const eventsWithBasketItems = [''mm_global_minibasket'', ''view_cart'', ''begin_checkout'', ''add_shipping_info'', ''add_payment_info''];'
      - 'input.addEventListener(''input'', debouncedSearch)'
      - 'Version: 1.3.1'
      - '''GTM-XXXXXX'''
  - url: https://docs.miva.com/developer/developer-resources/xml-provisioning/
    quotes:
      - 'under Import Data select Import Data and Settings in XML Provisioning Format'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - 'Don''t include shipping or tax.'
      - 'This event signifies a user has submitted their payment information in an'
      - 'This event signifies a user has submitted their shipping information in an'
  - url: https://docs.miva.com/release-notes/miva26/miva-26-03-00-feature-list/
    quotes:
      - 'Connect your Google Analytics account with Miva to pull Google Analytics reports into the Miva dashboard'
      - 'Update Shadows to Google Analytics 1.4.0'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/mmt/js/GTM-dataLayer.mvt
    quotes:
      - 'Version: 1.4.0'
      - '<mvt:assign name="l.settings:currency" value="''USD''" />'
      - '<mvt:assign name="l.data_layer_item:ecommerce:value" value="l.settings:basket_or_order:total" />'
      - 'category: undefined, showcase: undefined, search_term: undefined'
---

Miva's GA4 support runs through [Google Tag Manager](doc:miva/with/google-tag-manager). The older Google Analytics module is deprecated.[^1] Miva publishes two files to import, one for the container and one for the store.[^2] You always need the first. If your theme already has the resources, edit those instead of importing the second: Shadows 26.03 carries version 1.4.0 of the data layer, and the import file is still 1.3.1.[^8]

## Set it up

1. Create a GA4 web data stream and copy its measurement ID.
2. In Tag Manager, import Miva's `GTM-import.json`. It adds a GA4 configuration tag and one event tag that handles every event.
3. Open the variable `GA4 - Variable - Measurement ID`. It is a table that picks an ID by hostname. Replace the example hostnames and IDs, and the default value, which is used for any host not listed. Give test sites their own ID.[^3]
4. In `miva-import.xml`, or in the two resources you already have, replace `GTM-XXXXXX` with your container ID. If you do not sell in US dollars, change `'USD'` too. It is written into the script, not read from your store.[^4]
5. In Miva, open **Settings → Data Management**, then **Import/Export**, and choose **Import Data and Settings in XML Provisioning Format**.[^5] If you edited existing resources, turn both on instead.
6. Test, then publish the container.

The import deletes and recreates two scripts and two preconnect links,[^4] so on a store that already has them, compare first.

## What it records

These events are in the container's trigger.[^3]

| Stage | Events |
|---|---|
| Browsing | `search`, `view_item_list`, `select_item`, `view_item`, `view_promotion`, `select_promotion` |
| Basket | `add_to_cart`, `remove_from_cart`, `view_cart`, `add_to_wishlist` |
| Checkout | `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` |
| Account | `login`, `sign_up`, `generate_lead` |

Checkout events depend on the page: `OCST` sends `begin_checkout`, `OSEL` sends `add_shipping_info`, `OPAY` `add_payment_info` and `INVC` the purchase.[^4] A one-page checkout that skips these pages loses those steps.

## Why the numbers look odd

We read version 1.3.1 of the import file[^4] and version 1.4.0 in Shadows,[^8] and ran neither on a store. The points about the script hold for both. Version 1.4.0 also records the category, showcase or search term behind a product click.

- **Shipping and payment steps are high.** Both fire when the page opens.[^4] Google defines them as sent after the shopper submits the details.[^6] Read them as "reached this step".
- **Revenue is higher than product sales.** The script sends the order total as `value`. Google says to leave shipping and tax out.[^6]
- **Search terms are cut short.** `search` fires while someone types, after a short pause, so half-typed words are recorded.
- **Add to cart arrives a page late.** The click is found by matching button names from Miva's themes. If a custom theme does not match, the script compares the basket with the last page and sends the event then. That needs the basket contents on the page.
- **Wishlist and product clicks are missing.** On a custom theme these also depend on matching names, and have no second check.
- **Campaign parameters may be missing.** The configuration tag replaces the page address with the store's own canonical one.[^3] Visit with a test `utm_source` and confirm it reaches GA4 before you spend on ads.

The browser sends the purchase, so a blocked tag means a lost sale in GA4. Use Miva's orders as the true total. [Revenue discrepancies](doc:concepts/ecommerce-tracking/revenue-discrepancies) covers how to compare them.

## Reports inside Miva

Since release 26.03, Miva can show Google Analytics reports in its own dashboard through a connected account.[^7] Reading reports is not the same as sending data, so you still need the setup above.

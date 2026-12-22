---
title: Google Analytics on Volusion
summary: GA4 needs three separate pieces, and which three depends on whether the store uses a classic theme or Site Designer. The classic script records no checkout steps.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/settingupgoogleanalytics
    quotes:
      - 'This script will go above the header closing tag.'
      - 'This script will go above the body closing tag.'
      - 'Make sure to replace the G-Id within the Script in both places.'
      - 'volusionGA4(''G-XXXXXX'',''Volusion Shopping Cart'',''USD'')'
  - url: https://help.volusion.com/s/setting-up-google-analytics-in-site-designer
    quotes:
      - 'The first block that should appear in your theme is labeled ''the block loads your external CSS and Script files''.'
      - 'You will notice an option for ''google analytics''.'
      - 'Click the option on the left labeled ''Misc''.'
      - 'Select the block labeled ''Enhanced Ecommerce Analytics''.'
      - 'Input your Google Tracking ID in the tracking Id field'
      - 'You will want to ensure the following blocks are on the most recent version available: Tags and Services Enhanced Ecommerce Products Product Accessories Related Products Reviews. Category Page (theme page) blocks Push Cart'
      - 'After about 24-48 hours you should be able to view the data'
  - url: https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
    quotes:
      - 'This will be the Script that will be used if you are not using Site Designer'
      - 'gtag(''event'', ''purchase'', {'
      - 'Site Designer GA4 Article 130: *Remember to update the GA4 ID within the script'
      - 'catch(e) {} window.dataLayer.push({ ''event'': ''purchase'','
      - '''GA4_ID'': ''G-???????'''
      - 'the example script above contains the currency field for USD'
      - 'navigate to your domain''s Admin > View > Ecommerce Tracking section'
      - 'it will populate throughout your store'
  - url: https://storage.googleapis.com/volusion-element/legacy-v1/js/volusion-GA4.js
    quotes:
      - 'console.warn(''volGA4 detected Volusion Element''); return; // do nothing else'
      - 'console.warn(''volGA4: Non-responsive category views not supported'');'
      - 'console.warn(''volGA4 loaded successfully!'');'
      - 'gtag("event","view_item_list",{'
      - 'gtag("event","view_item", {'
      - 'gtag("event", "add_to_cart", {'
      - 'gtag("event","view_cart",{'
      - 'measurementID, affiliation, currency = ''USD'', volDebug = false'
      - 'add_to_cart", { items: [{ item_id: productCode, quantity: productQuantity }], send_to: measurementID'
---

The Google tag alone records page views. Shopping events need a second piece and purchases a third:

| | Classic theme | Site Designer |
|---|---|---|
| Page views | Google tag above `</head>` in the template[^1] | **google analytics** in the first block on the page, which loads external CSS and script files[^2] |
| Shopping events | Volusion's `volusion-GA4.js` script above `</body>`[^1] | **Enhanced Ecommerce Analytics** block, from **Misc**[^2] |
| Purchases | The `gtag('event', 'purchase', …)` script in Article 130[^3] | The `dataLayer.push` script in Article 130[^3] |

Volusion publishes both Article 130 scripts [on one help page](https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite). Take the one for your kind of store. The article is at **[[fact:volusion#order_script_article]]**.

## What the classic script records

The script is readable, so this comes from its code:[^4]

| Event | When |
|---|---|
| `view_item_list` | Category and search pages, responsive product grids only |
| `view_item` | Product pages and quick view |
| `add_to_cart` | Products added through the pop-up or slide-out cart |
| `view_cart` | The cart page, or when the pop-up or slide-out cart opens |

It sends nothing for `begin_checkout`, `add_payment_info` or `remove_from_cart`, so on this setup a checkout funnel in GA4 stays empty between cart and purchase. Volusion does not list the events of the Site Designer block, so check those yourself. `add_to_cart` carries the product code and quantity but no price or value. Old themes without a responsive grid get no `view_item_list` at all.

After an upgrade to Site Designer the script switches itself off.[^4] Replace all three pieces when you upgrade.

## Details that go wrong

- **The measurement ID is entered in several places**: twice in the Google tag and once in the event script on a classic store,[^1] or in both blocks[^2] and in Article 130[^3] with Site Designer. A mismatch sends purchases to another property.
- **The currency is fixed as `USD`** in the samples.[^3] Change it in the event script as well as in Article 130.
- **The classic purchase script hides its errors** in an empty `catch`.[^3] It needs to, because the article loads on every page and there is no order on most of them. While testing, put `console.error(e)` inside.
- **The Site Designer script does not hide them.** Its `dataLayer.push` comes after the `catch`,[^3] so on pages without an order the console can show an error that `Order` is not defined. Wrap the whole script in `if (typeof Order !== 'undefined' && Order[0]) { … }`.
- **Old blocks miss events.** With Site Designer, bring the tags, ecommerce, product, accessories, related products, reviews, category and cart blocks up to date first.[^2]
- **Ignore Admin → View → Ecommerce Tracking.** Volusion still tells you to turn it on.[^3] It was a Universal Analytics setting, and [GA4 has no views](doc:google-analytics/admin/account-structure).

If the store also loads Google Tag Manager, do not send the same events to the same property from both. [Google Tag Manager on Volusion](doc:volusion/with/google-tag-manager#purchases) covers the overlap.

## Test it

On a classic store, open the browser console on a product page and look for `volGA4 loaded successfully!`.[^4] To see the events without sending them, add `true` as a fourth argument to the `volusionGA4(…)` call for a moment. The script then writes each event's name to the console instead.[^4]

Volusion says to allow 24 to 48 hours for reports.[^2] Use GA4's DebugView or Realtime report rather than wait.

---
title: Google Analytics on Volusion
summary: GA4 ecommerce needs two separate pieces, and which two depends on whether the store uses a classic theme or Site Designer.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.volusion.com/s/settingupgoogleanalytics
  - https://help.volusion.com/s/setting-up-google-analytics-in-site-designer
  - https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
---

The Google tag alone records page views only. Store events need a second piece, and purchases a third.

| | Classic theme | Site Designer theme |
|---|---|---|
| Page views | Google tag above `</head>` in the template | Google Analytics setting in the tags block at the top of the page |
| Store events | Volusion's `volusion-GA4.js` script above `</body>` | **Enhanced Ecommerce Analytics** block, from **Misc** |
| Purchases | `gtag('event', 'purchase', …)` in Article 130 | `dataLayer.push` with a `GA4_ID` value in Article 130 |

Volusion publishes both Article 130 scripts. They are not interchangeable. Using the classic one on a Site Designer store, or the reverse, is a likely cause of missing purchases.

Article 130 is at **[[fact:volusion#order_script_article]]**.

## Details that go wrong

- **The measurement ID is entered in several places**: twice in the Google tag, once in the event script and, with Site Designer, again in Article 130. A mismatch sends purchases to another property.
- **Currency is fixed as `USD`** in Volusion's samples. Change it in every script if you sell in another currency.
- **Both samples hide errors** with an empty `catch`. If purchases are missing, add `console.error(e)` inside it and place a test order.
- **Old blocks miss events.** With Site Designer, update the product, category, related products, reviews and cart blocks before you turn tracking on.
- Volusion's article tells you to enable ecommerce tracking under **Admin → View**. That was Universal Analytics; GA4 has no such setting.

If the store uses Premium Checkout, also read [Google Tag Manager](doc:volusion/with/google-tag-manager), which is the only tag integration Volusion lists for that checkout. Do not load the same GA4 ID from both.

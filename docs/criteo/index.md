---
title: Criteo
summary: A French ad-tech company whose best-known product shows shoppers ads for the products they viewed on your site; it depends on the Criteo OneTag on every page and a product catalog.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
  - https://help.criteo.com/kb/guide/en/about-attribution-models-for-custom-reports-Vt7gYo86wi.md
  - https://help.criteo.com/kb/guide/en/overview-of-conversion-events-CdSmb32hgX.md
  - https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
  - https://help.criteo.com/kb/guide/en/understanding-first-party-data-k2tUNqdhkV.md
  - https://en.wikipedia.org/wiki/Criteo
  - https://help.criteo.com/kb/guide/en/new-conversion-events-P8his1OiOc.md
---

Criteo buys display and video ad space and fills it with ads built from your product catalog; it also runs social ads. Someone who looked at a pair of shoes on your site can later see those shoes, or similar ones, on a news site or in an app. Advertisers run this in Criteo's web platform, Commerce Growth. Criteo also runs a separate retail media business for retailers selling ads on their own sites; this book covers the advertiser side.

## How it works

1. You upload a **product catalog**: IDs, names, prices, images, stock.
2. You install the **Criteo OneTag** on your site. It tells Criteo which products each visitor viewed, carted and bought.
3. Criteo matches the product IDs in the tag to the catalog, builds audiences, bids for ad space and renders ads with the right products.
4. The sales tag on the order confirmation page measures results. Criteo credits a sale by default if it follows a click within 30 days.

The tag and the catalog have to agree. If the product IDs in the tag do not match the catalog, Criteo cannot show those products, and campaign performance drops.

## Who it suits

- Online shops with a product catalog and enough traffic to retarget.
- Travel sites, classifieds and other catalog businesses.
- Since February 2026, advertisers who want to optimize toward leads, sign-ups or other non-sale actions through Conversion Events.

## When to use something else

- **No catalog, or few products.** Criteo's ads are built from catalog data.
- **Very low traffic.** There are too few visitors to retarget.
- **You cannot get consent where it is required.** Criteo's terms put consent collection on you; plugins do not collect it for you.
- **You want click-only measurement.** Criteo offers view-through models alongside click-based ones; agree which you will use before comparing it with other channels.

Criteo does not publish a price list or minimum spend that we could find; budgets and bids are set per campaign and ad set in Commerce Growth.

## Ways to measure

| Method | Use it for |
|---|---|
| [OneTag](doc:criteo/setup/install) in the browser | Every page view, product view, basket and sale |
| E-commerce plugins | Shopify, WooCommerce, PrestaShop, Magento and many regional platforms, without code |
| [Server-side](doc:criteo/setup/server-side) through Google Tag Manager | Forwarding events from a server container |
| Offline sales feed or API | In-store and CRM sales |

Start with [installing the OneTag](doc:criteo/setup/install).

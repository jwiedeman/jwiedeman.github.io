---
title: Ecwid
summary: A hosted store that embeds into a website you already have or runs on its own Instant Site, owned by Lightspeed.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ecwid.com/storefronts/ecwid-storefronts-overview.md
    quotes:
      - "is a fully functional store that can be used on any website"
      - "It allows customers to browse available products and buy them online through checkout."
  - url: https://www.ecwid.com/pricing
    quotes:
      - "Adding an Ecwid store to several sites and managing all products and orders from a single account"
      - "A code-free website builder to set up your ecommerce site from scratch"
      - "we don’t charge any setup or transaction fees on any of our plans"
      - "Up to 10 products"
      - "Up to 100 products + e-goods"
      - "Up to 2,500 products"
      - "Unlimited products"
      - "Add staff (2 accounts)"
      - "Unlimited Staff accounts"
      - "Live chat support"
      - "Access to App Market"
      - "Phone support"
      - "Abandoned carts recovery"
      - "Syncing your Ecwid catalog with Lightspeed Retail POS to accept orders online and in-store"
      - "POS: Square, Clover (Available in limited countries)"
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/optimize-custom-website-seo-with-better-urls.md
    quotes:
      - "it creates dynamic pages for the catalog, allowing customers to browse products without needing to reload the page"
      - "https://example.com/store/#!/product-name/p/123456"
      - "Removes the hashbang"
  - url: https://docs.ecwid.com/get-started/set-up-your-dev-environment-in-ecwid.md
    quotes:
      - "Only stores on paid plans can access API."
  - url: https://lightspeedhq.com/news/lightspeed-announces-closing-of-ecwid-acquisition
    quotes:
      - "today announced the closing of the previously reported acquisition of Ecwid"
      - "Lightspeed Announces Closing of Ecwid Acquisition 2021-10-01"
  - url: https://retail-support.lightspeedhq.com/hc/en-us/articles/8807400827803-About-Lightspeed-eCom-E-Series
    quotes:
      - "Lightspeed eCom (E-Series), formerly Ecwid, integrates with Retail POS (R-Series)"
      - "functionality may differ between the standalone product featured in the learning materials and the eCom integration with Retail POS"
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/optimize-custom-website-seo-with-better-urls/enable-clean-store-urls-on-a-custom-website.md
    quotes:
      - "Access to its server rewrite rules"
  - url: https://app.ecwid.com/script.js?1003
    quotes:
      - "document.head.appendChild(script);"
---

Ecwid is a store you add to a website you already have. Shoppers browse and pay inside your page,[^1] where a script builds the store.[^8] If you have no website, Ecwid's own builder, Instant Site, provides one.[^2]

One account can sell on several sites at once, with the products and orders kept in one place.[^2]

## What the embed costs you

The store is an application inside someone else's page. Shoppers move between products without a page load.[^3] A tag that counts page loads therefore misses most of the visit, which is why [events go missing](doc:ecwid/troubleshoot/events-not-firing) more often than on a normal store.

On a custom website, product addresses contain a hashbang by default, such as `/store/#!/product-name/p/123456`. The Clean Store URLs setting removes it,[^3] but it needs access to your server's rewrite rules.[^7] Decide this before launch: it changes every product address, and it also changes [how Google Analytics counts pages](doc:ecwid/with/google-analytics#page-views-depend-on-your-urls).

## Plans

| | Starter | Venture | Business | Unlimited |
|---|---|---|---|---|
| Products[^2] | 10 | 100 | 2,500 | Unlimited |
| Staff accounts | None listed | None listed | 2 | Unlimited |
| First plan with | | App Market, live chat | Phone support, abandoned cart recovery, Lightspeed Retail POS sync | Square and Clover POS sync, in some countries |

Ecwid charges no transaction fee of its own on any plan.[^2] Its REST API is open only to stores on paid plans.[^4]

## Two names

Lightspeed closed its purchase of Ecwid on October 1, 2021.[^5] To customers of its Retail POS, it is Lightspeed eCom (E-Series), formerly Ecwid. Lightspeed warns that features may differ between that version and standalone Ecwid,[^6] so check which one a help article is about.

## When not to use it

Choose something else if the store is the whole site and you want full control of its templates and server. It fits best when the website exists first and the store is an addition.

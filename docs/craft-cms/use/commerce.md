---
title: Sell with Craft Commerce or Shopify
summary: "Craft CMS has no shop of its own. Craft Commerce ($1,199 per project) adds one inside Craft; the free Shopify plugin shows Shopify products on a Craft site and leaves the cart to Shopify."
status: proven
checked: 2026-12-30
sources:
  - url: https://craftcms.com/commerce
    quotes:
      - "$1,199* per project"
      - "$299/year for updates after that."
      - "*Does not include Craft CMS license."
      - "Up to 5 distinct stores"
      - "Up to 5 inventory locations"
      - "Craft Commerce license has no restrictions on the number of products you can make."
      - "First-party SAML SSO"
  - url: https://craftcms.com/docs/commerce/5.x/requirements.html
    quotes:
      - "Craft Commerce requires Craft Pro, and therefore shares its requirements."
      - "Your environment must also support PHP’s SOAP extension"
  - url: https://craftcms.com/docs/commerce/5.x/system/gateways.html
    quotes:
      - "To capture live payments, you must install a payment gateway plugin."
      - "Commerce comes with two built-in gateways, but they are intended primarily for testing."
      - "navigate to Commerce → Settings → Gateways, and click + New gateway"
      - "only first-party gateway to support subscriptions"
  - url: https://craftcms.com/docs/commerce/5.x/system/subscriptions.html
    quotes:
      - "Subscriptions are being removed in an upcoming release of Commerce."
      - "We recommend migrating to subscriptions managed by the Stripe plugin"
  - url: https://plugins.craftcms.com/shopify
    quotes:
      - "The free Shopify plugin synchronizes products into Craft as elements"
      - "Let your customers add products directly to their cart on Shopify"
      - "This plugin requires a Shopify account"
      - "Craft 3, Craft 4, Craft 5"
  - url: https://raw.githubusercontent.com/craftcms/shopify/HEAD/README.md
    quotes:
      - "Shopify requires Craft CMS 5.10.7+."
      - "your products are automatically kept in sync via"
      - "You must add webhooks for every environment you deploy the plugin to"
      - "there is no official way to “publish” products to the Craft integration"
      - "Once you choose a hostname, the app is permanently locked to that store."
      - "or data from third-party apps"
      - "php craft shopify/sync/products"
      - "are no longer viable"
      - "checkout will always happen on Shopify’s platform"
      - "conditionally synchronizing products after they’re queried"
      - "the _JS Buy SDK_ and _Buy Button JS_"
      - "from the control panel (via **Utilities** &rarr; **Shopify Sync**)"
  - url: https://craftcms.com/pricing
    quotes:
      - "$399 per project"
      - "$99/year for updates after that."
  - url: https://plugins.craftcms.com/commerce
    quotes:
      - "Craft 3, Craft 4, Craft 5"
      - "Your front-end is completely up to you, as well as the entire checkout workflow thanks to Commerce’s flexible cart and payment APIs."
  - url: https://plugins.craftcms.com/stripe
    quotes:
      - "Sync your products, subscriptions, customers, invoices, and payment methods from Stripe into Craft"
      - "Craft 5, Craft 6"
  - url: https://craftcms.com/demo
    quotes:
      - "An ecommerce website built with Craft Commerce."
      - "Fill out the form below to access to your selected demo site."
---

To sell from a Craft CMS site, use one of two plugins from Craft's own makers. Install Craft Commerce, which keeps products, orders and checkout inside Craft, or connect a Shopify store with the free Shopify plugin. Craft Commerce costs $1,199 per project, on top of the Craft license.[^1] With the plugin, products appear in Craft but the cart is on Shopify.[^5]

## Which one to choose

| | Craft Commerce | Shopify plugin |
|---|---|---|
| Software price | $1,199, with one year of updates, then $299 a year[^1] | Free, but you need a Shopify account[^5] |
| Craft it needs | Pro[^2] | Craft 5.10.7 or later[^6] |
| Cart | In Craft[^8] | On Shopify[^5] |
| Checkout pages | You design and build them[^8] | Always on Shopify[^6] |
| Payments | A gateway plugin you install[^3] | Taken in Shopify's checkout[^6] |

Choose Commerce when the buying process itself is unusual, or when products and editorial content must be one system. Choose Shopify when the shop is ordinary and you would rather not maintain a checkout. If nobody needs Craft for the content, [Shopify](doc:shopify) alone is simpler than either.

## What Craft Commerce costs

A self-hosted store needs a Craft Pro license at $399[^7] and Commerce at $1,199,[^1] so $1,598 before any development. Keeping both updated after the first year costs $99[^7] plus $299,[^1] or $398 a year. Hosting and the payment provider's fees come on top.

The license puts no limit on products. The Pro edition stops at five stores and five inventory locations. More than that, or SAML single sign-on, needs Enterprise, which is priced on request.[^1]

## Before you build on Commerce

- **The server needs PHP's SOAP extension**, in addition to what Craft Pro needs.[^2] Check it before you choose a host.
- **You cannot take real payments out of the box.** The two built-in gateways are mainly for testing. Install a gateway plugin, then add it under **Commerce → Settings → Gateways**.[^3]
- **Do not start a subscription business on Commerce's own subscriptions.** The documentation says they will be removed in a coming release and points to the separate Stripe plugin.[^4] That plugin brings products, subscriptions and invoices from Stripe into Craft.[^9]
- **Do not plan it on Craft 6 yet.** On December 30, 2026, the Plugin Store listed Commerce[^8] and the Shopify plugin[^5] for Craft 3, 4 and 5 only. The Stripe plugin was listed for 5 and 6.[^9]

You can try a working store first. Craft's demo page offers one built with Commerce, after you fill in a form.[^10]

## What goes wrong with the Shopify plugin

- **Products are missing in one environment.** Webhooks keep products in sync, and each environment needs its own.[^6] Create them on staging and on the live site. For a full import, open **Utilities → Shopify Sync** or run `php craft shopify/sync/products`.[^6]
- **Unwanted products appear.** Shopify removed sales channels for custom apps, so there is no official way to publish only some products to Craft.[^6] The plugin's README suggests marking products in Shopify, then having a developer make the sync skip the ones you do not want.[^6]
- **Data from other Shopify apps is absent.** The plugin cannot discover it by itself.[^6]
- **The app will not install in the store.** A custom Shopify app is locked for good to the store address you enter. If it was wrong, delete the app and start again.[^6]
- **An old cart stopped working.** The plugin's makers say that carts built on Shopify's JS Buy SDK or Buy Button JS are no longer viable.[^6]

If the shop works but purchases are missing from analytics, see [Craft Commerce purchases](doc:craft-cms/troubleshoot/events-not-firing#craft-commerce-purchases).

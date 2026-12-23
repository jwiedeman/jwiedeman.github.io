---
title: Snipcart
summary: A cart and checkout you add to a site you already have. Products live in your HTML, and Snipcart hosts the dashboard and takes 2% of sales.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.snipcart.com/v3/
    quotes:
      - "Snipcart lives on your site, in its HTML client-side code"
      - "You create products by adding simple HTML attributes"
      - "this dashboard doesn't live on your site"
  - url: https://snipcart.com/faq
    quotes:
      - "Snipcart is not a fully-hosted e-commerce solution like Shopify."
      - "Nor is it a CMS (Content Management System) that allows you to create a website from scratch."
      - "you can integrate it to any content management system (CMS) available out there"
      - "it’ll be more suitable for developers who want to offer simple shopping carts to their customers"
      - "It’ll cost you 2% on total monthly sales, with a minimal monthly fee of $20."
      - "While the merchant dashboard will stay in English, your shopping cart can be translated into any language"
  - url: https://snipcart.com/pricing
    quotes:
      - "For clients with monthly sales under $1000 USD, the 2% will be replaced by a $20 USD monthly fee."
      - "+ Payment gateway fees"
      - "Forever free Test development"
      - "Unlimited products (physical, digital, subscriptions)"
  - url: https://docs.snipcart.com/v3/security
    quotes:
      - "First, we crawl the URL specified in your data-item-url property."
      - "If these don't match, we block the transaction."
  - url: https://docs.snipcart.com/v3/subscriptions
    quotes:
      - "The Beta access for subscriptions is now closed."
      - "No more access to this feature will be granted."
      - "this feature is only available for merchants using Stripe as a payment gateway"
  - url: https://betakit.com/duda-acquires-quebec-based-e-commerce-startup-snipcart/
    quotes:
      - "has acquired e-commerce tech company Snipcart as the former company’s first deal"
      - "has been operating since 2013"
  - url: https://www.kmworld.com/Articles/News/News/Duda-acquires-Snipcart-to-grow-its-ecommerce-solutions-148802.aspx
    quotes:
      - "September 7, 2021"
      - "Duda will continue to offer its existing ecommerce solution, alongside Snipcart."
  - url: https://docs.snipcart.com/v3/release-notes
    quotes:
      - "December 17, 2026"
      - "December 15, 2026"
      - "Breaking: custom field options that lower the price must be declared in the crawled product definition"
      - "New: Snipcart MCP Server"
      - "Fixed a one-time discount carrying over to the first subscription renewal"
  - url: https://support.snipcart.com/t/whats-happening-with-snipcart/2373
    quotes:
      - "there is a disturbing lack of information, communication, and responsiveness from the company in recent weeks"
  - url: https://support.snipcart.com/t/using-one-snipcart-account-on-multiple-stores/49
    quotes:
      - "all these sites will share the same settings"
      - "it won’t be possible to get orders from a specific store"
  - url: https://support.snipcart.com/t/how-to-pause-cancel-my-snipcart-account/134
    quotes:
      - "you can invalidate your Live API key"
      - "The monthly charges will stop, but the API key you have on your website won’t work anymore."
      - "Under the Account section, click on Profile."
      - "this will remove all settings associated with your account"
      - "Make sure you toggle the Live mode at the top of the screen."
  - url: https://support.snipcart.com/t/checkout-always-fails/3568
    quotes:
      - "I emailed support 8 days ago and they still haven’t responded so I’m trying here."
---

Snipcart puts a cart and checkout on a site you already have. You add a script and describe each product with HTML attributes on its buy button. Orders are handled in a dashboard that Snipcart hosts.[^1] It works with any CMS, but you need to be able to edit the site's HTML.[^2]

## When it fits, and when it does not

It suits a developer adding a simple shop to a finished site, which is also how Snipcart describes it.[^2] Choose something else if:

- **You need a site builder or a hosted store.** Snipcart says it is neither.[^2]
- **You sell subscriptions.** The pricing page lists them,[^3] but the documentation for the current version says the beta is closed, no new access is being given, and it works only with Stripe.[^5] The release notes were still fixing subscription renewals in July 2026,[^8] so the feature still runs for stores that have it. Get an answer in writing first.
- **You run several shops and need separate books.** One account can serve many sites, but they share settings, taxes and payment gateways, and Snipcart staff said in 2021 that you cannot pull orders for one store.[^10] Open an account for each.
- **The merchant does not read English.** The cart can be translated. The dashboard cannot.[^2]

## How an order works

1. The shopper clicks a button carrying `data-item-*` attributes, and the cart opens over your page.
2. At payment, Snipcart's server fetches the product's address on your site and compares it with the cart. If they do not match, it blocks the order.[^4]
3. The order appears in the dashboard, and a [webhook](doc:snipcart/setup/add-scripts#recording-orders-reliably) can tell your own server.

Step 2 is what makes prices in HTML safe, and it is a common reason for [failed checkouts](doc:snipcart/troubleshoot/common-problems#checkout-refuses-the-order). The product page has to be public and has to show the same price the shopper saw.

## Cost

[[fact:snipcart#price]], in US dollars, on top of what your payment gateway charges.[^3] A shop that sells nothing in a month still pays $20.[^2] Test mode is free.[^3]

To pause billing, invalidate the Live API key. The cart stops working, but your settings stay. Canceling the account under **Account → Profile**, with the dashboard in Live mode, deletes them.[^11]

## Is it still maintained?

Yes. Duda bought the company, which had been running since 2013,[^6] in September 2021 and said it would keep offering its own store product alongside it.[^7] In late 2023 customers on the forum complained of unanswered requests,[^9] and in September 2025 another was still waiting after eight days.[^12] Releases have continued: 2026 brought an MCP server for AI assistants, and several breaking changes in the week before this page was checked.[^8] Read the release notes when a working store stops working.

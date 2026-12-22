---
title: Voog
summary: A hosted site builder with multilingual sites and a built-in store, and template access on higher plans.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/pricing
    quotes:
      - 'Pages (up to 30) Online store (up to 3 products) Multilingual (up to 3) Contributors (up to 3)'
      - 'Pages (unlimited) SEO tools Online store (unlimited) Multilingual (unlimited) Contributors Redirect tool API access & developer tools Fully customizable design'
      - 'Contributors up to 1 up to 3 Unlimited Unlimited'
      - 'Mobile-Optimized Websites Website analytics Pages (up to 2)'
      - 'Fees start at just 2% + €0.30 per transaction.'
  - url: https://www.voog.com/developers/markup
    quotes:
      - 'Layouts - the page designs user can pick when creating a new page.'
      - 'Components - parts of reusable code that can be included in layouts.'
      - 'Output elements are surrounded by {{ two curly brackets }}'
      - 'Tag elements are surrounded by {% a curly bracket and a percent sign %}.'
      - 'Auto-generated product - for displaying an automatically generated product page, which is available for every product in the store.'
  - url: https://www.voog.com/support/your-subscriptions/store-transaction-fees
    quotes:
      - 'For both Standard and Plus plans, the transaction fee is 3% of the total sale.'
      - 'There is no transaction fee in the Premium plan and with Voog Pay payments.'
  - url: https://www.voog.com/integrations
    quotes:
      - 'Analytics Google Analytics Provides a detailed overview'
      - 'Marketing Voog Email Marketing Tool'
      - 'Accept payments from various Baltic bank accounts and through a card payment solution.'
      - 'Meta Pixel Measures the performance of Facebook and Instagram ads'
      - 'Connects Voog with thousands of apps and automates workflows without writing code.'
  - url: https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
    quotes:
      - 'The default Facebook Pixel and Google Analytics code, that you can add to your website, can only track page views.'
      - "document.addEventListener('voog:shoppingcart:addproduct', function () {"
      - "document.addEventListener('voog:checkout:show', function (event) {"
  - url: https://www.voog.com/support/all-about-languages/building-your-website-in-multiple-languages
    quotes:
      - 'Translated pages are bound to each other.'
      - "where you'll have to give the page a title, manage its URL and select a layout."
  - url: https://www.voog.com/support/online-store/add-online-store
    quotes:
      - 'When you add a new product to your store, a product page is automatically generated in all site languages.'
      - 'All Voog subscriptions (including the 30-day Trial) support e-commerce on your site'
  - url: https://www.voog.com/support/stats-and-maintenance/can-voog-be-used-on-a-personal-server
    quotes:
      - 'You can download your website and move it to any server you want.'
      - 'you are not able to edit your website like in Voog and it will stay static.'
  - url: https://www.voog.com/support/stats-and-maintenance/overview-of-voog-s-statistics
    quotes:
      - 'Voog has a built-in statistics module that shows general information about your website visitors.'
      - 'Click on the Stats button from the lower menu bar'
---

Voog suits small businesses that need one site in several languages, with a shop if required. The integrations lean toward Baltic payments and parcel delivery. For analytics there are three (Google Analytics, Google Tag Manager and Meta Pixel), for email marketing two, and Zapier connects other services.[^4] Check that list for the tools you need before choosing Voog.

## What the plan decides

From Voog's pricing page:[^1]

| Plan | Pages | Contributors | Languages | Store | Template code and API |
|---|---|---|---|---|---|
| Starter | 2 | 1 | Not listed | Not listed | No |
| Standard | 30 | 3 | 3 | 3 products | No |
| Plus | Unlimited | Unlimited | Unlimited | Unlimited | Yes |
| Premium | Unlimited | Unlimited | Unlimited | Unlimited | Yes |

On Standard and Plus, Voog also takes 3% of each store sale. Premium, and orders paid through Voog Pay, are exempt.[^3] Voog Pay has its own fee, from 2% plus €0.30 per payment.[^1]

One help page says every subscription supports a store,[^7] but the pricing page lists none on Starter. Try it in the free trial before you pay for Starter.

## How pages are built

- **Layouts** are the page templates. Pages, blog lists, blog articles and products can each have their own.[^2]
- **Components** are pieces shared between layouts.[^2]
- Both use **Liquid**: `{{ }}` prints a value and `{% %}` runs a tag.[^2]

[Add scripts and tags](doc:voog/setup/add-scripts) covers how your own code gets into these layouts.

## Store events

The store announces its steps as browser events, such as `voog:shoppingcart:addproduct` and `voog:checkout:show`. Voog's Google Analytics and Meta Pixel code does not report them, so purchases need a short script.[^5] See [Google Analytics](doc:voog/with/google-analytics), [Google Tag Manager](doc:voog/with/google-tag-manager) and [Meta Ads](doc:voog/with/meta-ads). Voog also has basic visitor statistics of its own, under **Stats**.[^9]

## Several languages

A translation is a separate page with its own title and address, tied to the original.[^6] Voog creates a page for each product in every site language.[^7] The same article or product therefore appears as several rows in a report. To compare languages, add the page language to your analytics as a dimension.

## Leaving

You can download the site and host it elsewhere, but the copy is static: you lose Voog's editor.[^8] Plan on rebuilding rather than moving.

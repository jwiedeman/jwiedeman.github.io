---
title: Adobe Commerce (Magento)
summary: "A PHP store platform you run and maintain, free as Magento Open Source or paid as Adobe Commerce. You can change anything, and you do the upkeep."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/magento/magento2/blob/2.4.9/README.md
    quotes:
      - 'software delivers basic eCommerce capabilities to build a unique online store from the ground up.'
      - 'which includes our optimized cloud architecture and hosting'
      - 'licensed under OSL 3.0 or the terms and conditions of the applicable ordering document'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/action-logs/action-log-report
    quotes:
      - 'This is an exclusive feature that is available only in Adobe Commerce and is not available in Magento Open Source.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-tag-manager
    quotes:
      - 'This is an exclusive feature that is available only in Adobe Commerce and is not available in Magento Open Source.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/release/planning/lifecycle-policy
    quotes:
      - 'Adobe offers one year of additional support at no additional cost for Adobe Commerce customers on versions 2.4.6 and 2.4.7.'
      - 'Adobe offers a three-year standard support window from the General Availability (GA) date for each version'
  - url: https://experienceleague.adobe.com/en/docs/commerce/cloud-service/overview
    quotes:
      - 'Adobe Commerce as a Cloud Service does not support Luma storefronts.'
      - 'The continuous delivery of new features and updates eliminates the need for manual patching'
  - url: https://en.wikipedia.org/wiki/Magento
    quotes:
      - 'The first general-availability release of Magento was published on March 31, 2008.'
      - 'originally developed by Varien'
  - url: https://www.sec.gov/Archives/edgar/data/0000796343/000079634318000160/adbe10qq318.htm
    quotes:
      - 'On June 18, 2018, we completed our acquisition of Magento Commerce'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/release/versions
    quotes:
      - 'Regular support for the 2.4.9 release line ends on May 31, 2029.'
      - 'Regular support for the 2.4.8 release line ends on May 31, 2028.'
      - 'Regular support for the 2.4.7 release line ends on May 31, 2027.'
      - 'Regular support for the 2.4.6 release line ended on August 11, 2026.'
      - 'Extended support for the 2.4.7 release line ends on May 31, 2028.'
      - 'Extended support for the 2.4.6 release line ends on August 31, 2027.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements
    quotes:
      - 'Adobe supports only the system requirement combinations listed in the following tables.'
  - url: https://docs.hyva.io/welcome/technical-vision.html
    quotes:
      - 'we use Tailwind CSS and Alpine.js to build beautiful, fast, and flexible frontend themes for Magento.'
      - 'got rid of the parts we would gladly live without (Knockout, RequireJS, and jQuery)'
  - url: https://docs.hyva.io/hyva-themes/compatibility-modules/index.html
    quotes:
      - 'Modules based on the Magento luma or blank themes require a Compatibility Module to work with Hyvä.'
  - url: https://developer.adobe.com/commerce/php/development/cache/page/public-content
    quotes:
      - 'By default, all pages in Adobe Commerce and Magento Open Source are cacheable'
  - url: https://developer.adobe.com/commerce/php/development/cache/page/private-content
    quotes:
      - 'Use our customer-data JS library to store private data in local storage'
      - 'The application invalidates the cache on a POST or PUT request.'
  - url: https://developer.adobe.com/commerce/php/development/security/content-security-policies
    quotes:
      - 'CSP is configured in restrict-mode by default for payment pages in the storefront and admin areas'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/configure-cron-jobs
    quotes:
      - 'Commerce depends on proper cron job configuration for many important system functions, including indexing.'
---

Magento is a PHP ecommerce platform whose source code you can change. You run it on your own servers, or on Adobe's cloud hosting with the paid edition.[^1] It suits stores with unusual catalogs, prices or checkout rules, and a developer to look after them. If nobody on the team can apply patches and run cron jobs, choose a hosted platform instead.

## Which edition you have

| Edition | What it is |
|---|---|
| Magento Open Source | The free core, under the OSL 3.0 license[^1] |
| Adobe Commerce | The paid edition: the same core plus features such as [admin action logs](doc:magento/admin/roles#who-changed-what)[^2] and a [Tag Manager setting](doc:magento/with/google-tag-manager)[^3] |
| Adobe Commerce as a Cloud Service | Adobe's newer hosted service. Adobe ships the updates, and the Luma storefront is not supported[^5] |

This book covers the first two. The Cloud Service has another storefront, so the script, theme and checkout advice here does not apply to it.

## Versions and support

Adobe's policy is three years of standard support from a version's release. For 2.4.6 and 2.4.7 it adds a year of extended support, for Adobe Commerce customers.[^4] These are the published dates.[^8]

| Version | Regular support ends | Extended support ends |
|---|---|---|
| 2.4.9 | May 31, 2029 | Not announced |
| 2.4.8 | May 31, 2028 | Not announced |
| 2.4.7 | May 31, 2027 | May 31, 2028 |
| 2.4.6 | Ended August 11, 2026 | August 31, 2027 |

Adobe supports only listed combinations of PHP, database, search engine and cache for each version.[^9] Check that table with your host before you plan an upgrade.

## What makes it different

**The theme decides what your scripts can use.** The standard themes, Blank and Luma, rely on RequireJS, Knockout and jQuery. Hyvä, a replacement theme, removes all three and uses Alpine.js and Tailwind CSS.[^10] An extension built for Luma or Blank needs a compatibility module to work on Hyvä.[^11] Ask which theme a store runs before you buy an extension or write code.

**Pages are cached whole.** Pages are cacheable by default,[^12] so names and cart contents are not in the HTML. The browser keeps them in local storage, and Magento marks them out of date when the visitor submits something, such as an add to cart.[^13] Tracking code must read them [from there](doc:magento/setup/add-scripts#caching-and-checkout).

**Checkout is stricter than the rest of the store.** From 2.4.7, payment pages block scripts that are not on an [allowed list](doc:magento/setup/add-scripts#content-security-policy).[^14]

**Background work needs cron.** Indexing and many other functions stop without it,[^15] often [with no visible error](doc:magento/troubleshoot/common-problems#cron-is-not-running).

## Where it came from

Varien released the first general version on March 31, 2008, according to Wikipedia.[^6] Adobe completed its purchase of Magento on June 18, 2018.[^7]

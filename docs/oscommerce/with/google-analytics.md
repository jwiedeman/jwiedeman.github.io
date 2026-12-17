---
title: Google Analytics on osCommerce
summary: The built-in osCommerce 4 module counts GA4 page views only. Its separate ecommerce module was made for Universal Analytics, so sales need the Tag Manager module.
applies_to: osCommerce 4
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/analytics.php
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/ecommerce.php
  - https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleTagmanger.php
---

osCommerce 4 has three Google modules, on the Google Analytics page in the SEO part of the admin. Two of them look right for GA4, and only one sends sales.

| Module | What it does today |
|---|---|
| **Google Analytics** | Adds the Google tag for a `G-` ID. Page views and enhanced measurement only. No products, carts or orders. |
| **ECommerce Tracking** | Takes a `UA-` ID and sends orders to Universal Analytics, which no longer collects data. Leave it off. |
| **Google Tag Manager** | Puts GA4 ecommerce events in the data layer |

## Recommended setup

1. Leave **Google Analytics** and **ECommerce Tracking** off.
2. Set up the [Tag Manager module](doc:oscommerce/with/google-tag-manager) with GA4 format on.
3. In the container, add a Google tag with your `G-` ID, and GA4 event tags for the ecommerce events.

Do not run the Google Analytics module next to a container that has a Google tag for the same property. Each page view would be counted twice.

## If you only need page views

Enter the ID in the second field of the Google Analytics module, labeled for gtag.js. Leave the `UA-` field as it is. With an ID in it, the shop loads a script that no longer does anything.

The module loads the tag for everyone and has no consent setting. The consent banner belongs to the Tag Manager module.

## Older versions

osCommerce 2 and its forks have no GA4 support of their own. Anything present in an old shop is an add-on, often made for Universal Analytics, and needs replacing.

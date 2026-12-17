---
title: Google Analytics on Squarespace
summary: The built-in connection sends page views and orders and follows the cookie banner; it documents no cart or checkout-step events.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
  - https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
  - https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
---

Use the built-in field unless you need Tag Manager or your own events. It is the only route that Squarespace's cookie banner controls for you.

1. Open **Developer Tools → External API Keys**.
2. Paste the measurement ID into the Google Analytics field and click **Save**.

Squarespace says data can take up to 24 hours to appear.

## What arrives

For each order Squarespace sends the order ID, product name, SKU, purchase total, store name, and the customer's city, region and country. **The total includes shipping**, so revenue in GA4 will be higher than product sales.

Squarespace does not document any event for product views, adding to cart or the steps of checkout. Code cannot fill the checkout gap, because [checkout pages accept none](doc:squarespace/setup/add-scripts).

## Consent

Turn on **Cookie banner** and **Manage cookies button** in the Cookies & Data Privacy panel. The built-in connection then uses Google's consent mode and waits for the visitor's choice. Do not add consent code for it. A pasted Google tag ignores the banner unless you connect the two.

## Double counting

A measurement ID in the External API Keys field and again in Code Injection, or inside a Tag Manager container, counts every page view twice. Keep one.

## Why the numbers differ from Squarespace Analytics

- Visitors who decline cookies are counted again on every page by Squarespace. One person reading ten pages becomes ten visitors.
- Squarespace ignores you while you are logged in. Google Analytics does not, so filter your own IP address.
- Traffic to addresses ending `?sqsscreenshot=true` is Squarespace taking a thumbnail of your site.
- On version 7.0 templates with Ajax loading, Google Analytics records only the first page of a visit. [Turn Ajax off](doc:squarespace/setup/add-scripts#page-loads).

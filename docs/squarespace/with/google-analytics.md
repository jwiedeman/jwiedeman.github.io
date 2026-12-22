---
title: Google Analytics on Squarespace
summary: The built-in connection sends page views and orders and can follow the cookie banner; Squarespace documents no cart or checkout-step events.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
    quotes:
      - "Open the Developer tools panel."
      - "Click External API keys."
      - "Statistics can take up to 24 hours to appear in Google Analytics."
      - "If you track ecommerce conversions in Google Analytics, we send this data for every order"
      - "Purchase total (includes shipping)"
      - "Customer's city, region, and country"
      - "non-essential cookies like Google Analytics will not be placed on site visitor devices unless the visitor consents"
      - "Squarespace analytics counts one visitor who views ten pages as ten separate visitors"
      - "We don't count internal traffic while you're logged in, and Google Analytics does."
      - "That traffic comes from the tool that creates your site's screenshot in your Account Dashboard."
      - "Google Analytics only logs the first page a visitor lands on"
      - "you can share your visitors' cookie consent choices with Google"
      - "Google Analytics fills these gaps with behavioral modeling"
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "If you use built-in Google Analytics, don't add code here."
      - "You can’t add custom code to checkout pages."
  - url: https://support.squarespace.com/hc/en-us/articles/360001264507-The-cookies-Squarespace-uses
    quotes:
      - "Google Ads or Google analytics added via code - review the required steps in Using code injection."
      - "Google Analytics added via our official integration - after saving your measurement ID, enable your cookie banner."
---

Use the built-in field unless you need Tag Manager or your own events. It is the only route that Squarespace's cookie banner controls without extra code.[^3]

1. Open the **Developer tools** panel and click **External API keys**.
2. Paste the measurement ID (it starts with `G-`) into the Google Analytics field and click **Save**.

Data can take up to 24 hours to appear.[^1]

## What arrives

For each order Squarespace sends the order ID, product name, SKU, purchase total, store name, and the customer's city, region and country. **The total includes shipping**, so revenue in GA4 will be higher than product sales wherever you charge for shipping.[^1]

That order data is all Squarespace documents. It mentions no event for product views, adding to cart or the steps of checkout. Your own code cannot fill the checkout gap, because checkout pages accept none.[^2]

## Consent

In the **Cookies & Data Privacy** panel, turn on **Cookie banner** and **Manage cookies button**. Google Analytics cookies are then set only if the visitor agrees, and the choice is passed on through Google's consent mode.[^1] Do not add consent code for the built-in connection.[^2] A Google tag you pasted yourself needs extra code to follow the banner.[^3]

## Double counting

A measurement ID in the External API keys field and again in Code Injection, or inside a Tag Manager container, can count every page view twice. Keep one.

## Why the numbers differ from Squarespace Analytics

Squarespace lists these causes itself.[^1]

- Visitors who decline cookies are counted again on every page by Squarespace. One person reading ten pages becomes ten visitors. Google Analytics estimates untracked visitors with modeling instead.
- Squarespace ignores you while you are logged in. Google Analytics does not, so filter your own IP address.
- Traffic to addresses ending `/?sqsscreenshot=true` is Squarespace taking a picture of your site for the dashboard.
- On version 7.0 with Ajax loading, Google Analytics records only the first page of a visit, unless the visitor refreshes. [Turn Ajax off](doc:squarespace/setup/add-scripts#page-loads).

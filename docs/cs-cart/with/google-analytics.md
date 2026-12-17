---
title: Google Analytics on CS-Cart
summary: The built-in add-on takes a GA4 Measurement ID and has one ecommerce switch, for orders.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.cs-cart.com/latest/user_guide/addons/google_analytics/set_google_analytics.html
  - https://docs.cs-cart.com/4.14.x/user_guide/addons/google_analytics/set_google_analytics.html
  - https://docs.cs-cart.com/marketplace-addons/addons/google_analytics_enhanced_ecommerce/index.html
---

CS-Cart includes a Google Analytics add-on. GA4 support was added in version 4.12.2; earlier versions work only with Universal Analytics, which no longer collects data.

1. In the admin panel, go to **Add-ons → Downloaded add-ons** and set **Google Analytics** to Active.
2. Open its **Settings** tab and enter the GA4 Measurement ID in **Google Analytics account number**.
3. Tick **Track e-commerce transactions** to send orders.
4. Save.

## Gaps

The documentation lists one ecommerce option, for orders. It does not mention product views, cart additions or checkout steps, so do not expect a full funnel. Those need a paid add-on from the marketplace or your own code.

## Conflicts

- **Paid GA add-ons.** GA Pro, a common replacement, states that it is not compatible with the built-in add-on. Disable the built-in one first. Check that any replacement supports GA4: GA Pro's documentation still describes Enhanced Ecommerce and a tracking ID, which are Universal Analytics terms.
- **Tag Manager.** A GA4 tag in a container and this add-on both record page views and orders. Keep GA4 in one of them.

Place a test order after any upgrade or theme change, and compare a week of orders with GA4.

---
title: Google Analytics on CS-Cart
summary: The built-in add-on sends page views and orders to GA4. It does not send cart additions, and an order counts only if the shopper reaches the order page.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/addons/google_analytics/set_google_analytics.html
    quotes:
      - "go to Add-ons → Downloaded add-ons and enable the Google Analytics add-on"
      - "enter your stream Measurement ID into the Google Analytics account number field"
      - "If you would like to track your CS-Cart orders, enable the Track e-commerce transactions."
  - url: https://forum.cs-cart.com/t/google-analytics-add-on-is-not-sending-standard-ecommerce-events/96839
    quotes:
      - "Add to cart event tracking does not exist in the default Google Analytics add-on."
      - "is triggered when a customer visits the Order landing page of your store"
      - "most ADblockers also block tracking scripts and events"
  - url: https://docs.cs-cart.com/latest/history/4122.html
    quotes:
      - "Add-ons: Google Analytics: The support of Google Analytics 4 was added."
  - url: https://docs.cs-cart.com/latest/history/4182.html
    quotes:
      - "GDPR Compliance (EU): Google Analytics: Added support for Google Consent Mode v2."
  - url: https://forum.cs-cart.com/t/consent-mode-v2/104694
    quotes:
      - "add-ons are installed and enabled, then Google Consent Mode v2 should be enabled and working"
      - "its called MEASUREMENT ID and starts with G-"
  - url: https://docs.cs-cart.com/latest/history/4152.html
    quotes:
      - "The statistics of visits were not tracked when the GDPR add-on was enabled. Fixed."
  - url: https://docs.cs-cart.com/latest/history/4161.html
    quotes:
      - "Sales were not tracked when the GDPR add-on was enabled. Fixed."
  - url: https://docs.cs-cart.com/marketplace-addons/addons/google_analytics_enhanced_ecommerce/index.html
    quotes:
      - "The GA Pro add-on is not compatible with the default Google Analytics add-on"
      - "The latest version of the add-on supports Google Analytics 4."
      - "Measurement Protocol API secrets"
      - "Move the customers order to Complete status (in the add-on settings)"
  - url: https://docs.cs-cart.com/latest/user_guide/users/vendors/workflow.html
    quotes:
      - "The order is then automatically split into multiple orders"
  - url: https://forum.cs-cart.com/t/cart-power-add-on-google-tag-manager-gtm/59870
    quotes:
      - "analytics received as many transactions as there were orders"
      - "The add-on could already report a purchase from the server on an order status change"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/gdpr/index.html
    quotes:
      - "Starting with CS-Cart and Multi-Vendor 4.22.1, GDPR Compliance (EU) is called Personal data management."
---

1. Go to **[[fact:cs-cart#addons_path]]** and set **Google Analytics** to Active.
2. Click its name and open **Settings**.
3. Enter the Measurement ID, which starts with `G-`,[^5] in **Google Analytics account number**.
4. Tick **Track e-commerce transactions** to send orders, and save.[^1]

GA4 works from version 4.12.2.[^3]

## What it leaves out

CS-Cart's own team says that the add-on has no add-to-cart event. An order is sent when the customer opens the order landing page.[^2] The settings guide offers no other ecommerce option.[^1] So:

- You cannot build a funnel from product view to purchase with this add-on.
- A shopper who pays on the bank's page and never comes back is not counted as a purchase.
- Most ad blockers stop the order event along with everything else.[^2]

To fill the gap, use a marketplace add-on, or send the [cart event](doc:cs-cart/troubleshoot/events-not-firing#cart-additions-never-arrive) yourself.

## Consent

From version 4.18.2 the add-on supports Google consent mode v2,[^4] together with the cookie consent add-on. Both must be installed and enabled.[^5] That second add-on is called **Personal data management** since 4.22.1, and **GDPR Compliance (EU)** before.[^11]

Older versions had two faults when both were on. Visits were not tracked until the fix in 4.15.2,[^6] and sales were not tracked until the fix in 4.16.1.[^7] A gap in your history that ends with an upgrade may be one of these.

## Replacing the add-on

**GA Pro**, a paid add-on, cannot run beside the built-in one,[^8] so switch the built-in one off first. Its GA4 setup asks for the Measurement ID and a Measurement Protocol secret, and its instructions have you move an order to Complete to see the purchase arrive.[^8] That suggests that the purchase follows the order status, not the thank-you page. Much of the rest of its guide still describes Universal Analytics screens.

The same rule holds for [Tag Manager](doc:google-tag-manager). A GA4 tag in a container and the built-in add-on both count page views, and orders too if the container sends them. Keep one.

## Multi-Vendor: one checkout, several orders

Multi-Vendor splits a cart with several vendors into one order each.[^9] Cart-Power, which sells a Tag Manager add-on, says that analytics then received one transaction per order, and its version 2.3 added a setting to send one per checkout.[^10] CS-Cart does not document what the built-in add-on does. Place a test order with two vendors and count the `purchase` events before you trust the average order value.

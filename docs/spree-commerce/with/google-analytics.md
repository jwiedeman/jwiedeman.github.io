---
title: Google Analytics on Spree
summary: "The native integration is for the older Rails storefront; the Next.js storefront sends Analytics data through Tag Manager."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/spree/spree_google_analytics
  - https://spreecommerce.org/docs/integrations/analytics/google-analytics
  - https://github.com/spree/storefront
  - https://rubygems.org/gems/spree_analytics_trackers
---

| Storefront | How to connect |
|---|---|
| Next.js (Spree 6) | Through a Tag Manager container. The storefront has no setting for a Measurement ID |
| Rails | The `spree_google_analytics` gem and a Measurement ID in the admin |

## Next.js storefront

Set `GTM_ID` as described in [Google Tag Manager on Spree](doc:spree-commerce/with/google-tag-manager), then create a Google tag and event tags in the container. The events already use Analytics names and item fields, so one event tag that takes its ecommerce data from the data layer can handle them all.

## Rails storefront

1. Run `bundle add spree_google_analytics && bin/rails g spree_google_analytics:install` and restart the server.
2. In the admin, open **Integrations** and click **Connect Google Analytics**.
3. Enter the Measurement ID and create the integration. Leave the Tag Manager field empty; only one may be set.

It sends searches, product and cart views, cart changes, wishlist additions, checkout steps and purchases.

For signed-in customers it also sets `user_id` to the customer's Spree ID, along with user properties. Cover that in your privacy notice, or override the partial if you do not want it.

The older `spree_analytics_trackers` gem had its last release in February 2021. Do not use it for a new store.

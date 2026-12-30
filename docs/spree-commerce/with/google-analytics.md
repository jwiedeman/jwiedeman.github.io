---
title: Google Analytics on Spree
summary: "The native integration is for the older Rails storefront only. The Next.js storefront sends Analytics data through Tag Manager."
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/spree/spree_google_analytics
    quotes:
      - 'For users using our default headless storefront, you don''t need to install this extension'
      - 'This is a Google Analytics 4 extension for Spree Rails Storefront.'
      - 'add_to_wishlist'
  - url: https://spreecommerce.org/docs/developer/storefront/nextjs/environment-variables
    quotes:
      - 'Google Tag Manager container ID (e.g. GTM-XXXXXXX). Leave empty to disable'
  - url: https://nextjs.org/docs/app/guides/third-party-libraries
    quotes:
      - 'Google Analytics automatically tracks pageviews when the browser history state changes.'
      - 'Page changes based on browser history events'
  - url: https://spreecommerce.org/docs/integrations/analytics/google-analytics
    quotes:
      - 'bundle add spree_google_analytics && bin/rails g spree_google_analytics:install'
      - 'navigate to the Integrations tab'
      - 'click Connect Google Analytics'
      - 'enter the Measurement ID from your Google Analytics account into the field and click Create'
  - url: https://raw.githubusercontent.com/spree/spree_google_analytics/main/app/helpers/spree_google_analytics/base_helper.rb
    quotes:
      - 'sign_in_count: user.sign_in_count,'
      - 'completed_orders_total: user.orders.complete.sum(:total).to_f'
  - url: https://raw.githubusercontent.com/spree/spree_google_analytics/main/app/views/spree_google_analytics/_head.html.erb
    quotes:
      - 'user_properties: <%= google_analytics_user_properties_json(try_spree_current_user) %>'
      - 'gtag(''set'', ''user_id'', "<%= try_spree_current_user.id %>");'
  - url: https://raw.githubusercontent.com/spree/spree_google_analytics/main/app/views/spree_google_analytics/_checkout_complete.html.erb
    quotes:
      - 'gtag(''event'', ''add_payment_info'', <%= google_analytics_payment_json %>);'
      - 'gtag(''event'', ''purchase'', <%= google_analytics_purchase_json %>);'
  - url: https://raw.githubusercontent.com/spree/spree_google_analytics/main/app/presenters/spree_google_analytics/order_presenter.rb
    quotes:
      - 'value: @order.analytics_subtotal,'
      - 'shipping: @order.shipment_total.to_f,'
      - 'tax: @order.additional_tax_total.to_f,'
  - url: https://raw.githubusercontent.com/spree/spree/5-6-stable/spree/core/app/models/spree/order.rb
    quotes:
      - '(item_total + line_items.sum(:promo_total)).to_f'
  - url: https://rubygems.org/gems/spree_analytics_trackers
    quotes:
      - 'February 16, 2021'
  - url: https://raw.githubusercontent.com/spree/storefront/main/src/lib/analytics/gtm/provider.ts
    quotes:
      - 'value: safeParseFloat(order.total),'
---

| Storefront | How to connect |
|---|---|
| Next.js (Spree 6) | Through a Tag Manager container. The storefront has a setting for a container ID[^2] and none for a Measurement ID |
| Rails (Spree 5) | The `spree_google_analytics` gem and a Measurement ID in the admin[^1] |

## Next.js storefront

Set `GTM_ID` as described in [Google Tag Manager on Spree](doc:spree-commerce/with/google-tag-manager), then create a Google tag and event tags in the container. The events already use Analytics names and item fields, so one event tag that takes its ecommerce data from the data layer can handle them all. Read the known faults on that page before you trust item reports or revenue.

Links in this storefront do not reload the page. Analytics still counts the page views, as long as **Page changes based on browser history events** is on in enhanced measurement.[^3]

## Rails storefront

1. Run `bundle add spree_google_analytics && bin/rails g spree_google_analytics:install` and restart the server.
2. In the admin, open **Integrations** and click **Connect Google Analytics**.
3. Enter the Measurement ID and click **Create**.[^4]

It sends searches, product and cart views, cart changes, wishlist additions, checkout steps and purchases.[^1]

**It sends customer details.** For signed-in customers it sets `user_id` to the customer's Spree ID.[^6] It also sends user properties: when the account was created, how often they signed in, and the number and total value of their orders.[^5] Cover that in your privacy notice, or override the partial. Tag Manager mode puts the same details in the data layer.[^6]

**`add_payment_info` is not a funnel step.** It is sent on the confirmation page, right before `purchase`, so the two counts match.[^7]

The older `spree_analytics_trackers` gem had its last release in February 2021.[^10] Do not use it for a new store.

## Revenue changes when you upgrade

The two storefronts define purchase `value` differently. The Rails gem sends the item subtotal after line discounts,[^8] without shipping or the tax added on top of prices.[^9] The Next.js storefront sends the order total, which includes both.[^11] A store that charges either will see Analytics revenue rise when it moves from Spree 5 to 6, with no change in sales. Note the date, or change the value in the new storefront's code.

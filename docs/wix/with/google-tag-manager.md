---
title: Google Tag Manager on Wix
summary: Connect the container by ID, then map the older ecommerce format Wix pushes into GA4 events yourself.
status: imported
sources:
  - https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
  - https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
  - https://support.wix.com/en/article/setting-up-business-events-with-google-tag-manager
---

Enter the container ID under Marketing Integrations in the site dashboard. Wix's developer documentation says the container snippet does not work when pasted into Custom Code. The site needs a Premium plan and a connected domain, and changing the domain stops the container until you reconnect it.

## Wix's ecommerce events are not in GA4 format

Wix pushes business events from Stores and its other apps into the data layer for you. According to its help center they follow Enhanced Ecommerce, the structure used by Universal Analytics, and mapping them to GA4 is left to you. Do not assume a GA4 event tag can read them as they are.

1. Open Tag Manager's preview on the published site and add a product to the cart.
2. Read the event name and payload that appear.
3. Create data layer variables for the fields you need, and build the GA4 `items` array from them in a custom JavaScript variable.
4. Repeat for checkout and purchase.

## Page views

Wix changes pages without reloading, so a trigger that fires on container load runs once per visit. For tags that need every page, use a History Change trigger or an event you can see Wix push on navigation.

## Do not also connect Google Analytics

If the container sends GA4 page views, leave the Google Analytics integration disconnected. Both together record each page twice.

---
title: Meta Ads on Shift4Shop
summary: The Facebook Commerce module connects the pixel and the product catalog. It replaced the older Facebook Ads module.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1047
    quotes:
      - 'use the search at the top to search for "Facebook Commerce"'
      - 'Click on the "Initiate Onboard Process"'
      - 'creating/selecting your Business Manager account on Facebook for managing your assets like the Facebook pixel and catalog'
      - 'Place a mark in this checkbox to enable to pixel tracking on your ads.'
      - 'This module is available on all plans and is considered a replacement for the previous Facebook Ads module'
      - 'this module will not be available to you'
      - 'disconnecting the old module in favor of the new one will effectively reset the integration and clear your settings'
      - 'you will need to use the Enhanced Catalog for Feeds function on each product'
      - 'For products with options, you will need to also use Advanced Options'
      - 'Typically the CSV fetch will occur once a day'
      - 'Removing these from your Facebook Settings will prevent the module from working correctly'
      - 'Mark this checkbox to enable the product feed synchronization.'
  - url: https://www.shift4shop.com/plans.html
    quotes:
      - 'Facebook Ads – Advanced Matching'
---

1. In the Online Store Manager, open **Modules** and search for **Facebook Commerce**. If Modules is not in the menu, [switch to the full version](doc:shift4shop/troubleshoot/common-problems#a-menu-is-missing).
2. Click **Settings**, then **Initiate Onboard Process**, and sign in with the Facebook account that manages the business.
3. Choose or create the business account, pixel and catalog.
4. Back in the module settings, tick **Enable Module** and **Enable Pixel Tracking**. Tick **Sync Products** for the catalog.[^1]

The module is available on all plans.[^1]

## If you used the older module

Facebook Commerce replaced a module called Facebook Ads, and it is not offered while the old one is connected. Disconnecting the old one clears its settings, and you go through onboarding again.[^1] Write down the pixel ID and category choices first.

## The catalog

Products are not included automatically. Choose the categories in the module, then use **Enhanced Catalog for Feeds** on each product. Products with options also need **Advanced Options**.[^1]

Meta fetches the catalog about once a day. Click **Fetch Now** after a price or stock change that cannot wait.[^1]

## Events are not documented

The article does not say which events the pixel sends, or whether any go through the Conversions API.[^1] The plans page lists "Facebook Ads – Advanced Matching" with no detail.[^2] Place a test order with Events Manager open before you add code of your own. A second pixel snippet repeats whatever the module already sends.

## Do not remove the connection in Meta

Onboarding creates entries under **Partners** and **System Users** in Meta's business settings. They look like leftovers in an access review, but deleting them breaks the module.[^1] To disconnect, use the **Disconnect** button in the module.

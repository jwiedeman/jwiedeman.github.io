---
title: Google Tag Manager on Shift4Shop
summary: There is a dedicated container field and a separate one for an order data layer that you have to write yourself.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.3dcart.com/Knowledgebase/Article/View/1021/16/how-do-i-add-google-tag-manager-gtm-scripts-to-my-shift4shop-store
  - https://support.3dcart.com/Knowledgebase/Article/View/351
---

Shift4Shop has fields for the container, so you do not need to edit the theme.

1. In the Online Store Manager, go to **Marketing → SEO Tools** and open the **Google Tools** tab.
2. Tick **Enable Google Tag Manager** and paste the container script.
3. To pass order details, tick **Enable Transaction Data Layer** and paste your own data layer script.
4. Save.

If the Tag Manager section is missing, Shift4Shop support has to turn it on for your store.

## The data layer is not supplied

Shift4Shop's GA4 events come from its [Google Analytics field](doc:shift4shop/with/google-analytics). Its Tag Manager article describes no data layer for products, carts or orders. The transaction field holds whatever script you write, using the order variables on the [scripts page](doc:shift4shop/setup/add-scripts). Product and cart events need your own code.

## Choosing between the two

- For GA4 alone, the Google Analytics field covers more with less work.
- If the container carries only other tags, keep the Google Analytics field and leave GA4 out of the container.
- If GA4 must run through the container, clear the Google Analytics field first. Otherwise page views and purchases are counted twice.

For Google Ads enhanced conversions through Tag Manager, Shift4Shop recommends Google's automatic collection method.

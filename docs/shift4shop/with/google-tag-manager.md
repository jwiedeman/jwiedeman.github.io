---
title: Google Tag Manager on Shift4Shop
summary: There is a dedicated container field and a separate one for an order data layer that you have to write yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1021
    quotes:
      - 'click on the "Google Tools" tab found along the top'
      - 'Use this section for the regular GTM script'
      - 'If you also have Transaction Data Layer scripts created for your Google Tag Manager service, enter it in this field.'
      - 'If you do not see this section in your Online Store Manager, please contact support so we may enable the section for your store.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/351
    quotes:
      - 'we recommend making use of the Automatic Collection method'
      - 'Shift4Shop will automatically add the required coding to your site'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1000
    quotes:
      - 'it merely prevents the added script from running during checkout'
      - 'you will need to have the script whitelisted by Shift4Shop'
---

Shift4Shop has fields for the container, so you do not need to edit the theme.

1. In the Online Store Manager, go to **[[fact:shift4shop#google_tools_path]]**.
2. Tick **Enable Google Tag Manager** and paste the container script.
3. To pass order details, tick **Enable Transaction Data Layer** and paste your own data layer script.
4. Click **Save**.[^1]

If the Tag Manager section is missing, support has to turn it on for your store.[^1]

## The data layer is not supplied

The transaction field holds a script that you bring.[^1] Shift4Shop's article gives no example and mentions no data layer for products or carts, so those events need your own code.

It also does not say which variables work in that field. Try the [order variables](doc:shift4shop/setup/add-scripts#order-conversions) and place a test order. If they arrive as text in brackets, put the data layer script in the footer of Checkout #4 instead. The container may have loaded by then, so push a named event and use it as the trigger.

## Tags that stop at checkout

Checkout only runs approved scripts,[^3] and that applies to what your tags load as well as to scripts you paste in. Go through checkout in preview mode with the console open. For each `Refused to load the script` line, [ask support to whitelist it](doc:shift4shop/setup/add-scripts#scripts-blocked-in-checkout). The article on whitelisting does not say which services are already allowed.[^3]

## Choosing between the two Google fields

- For GA4 alone, the [Google Analytics field](doc:shift4shop/with/google-analytics) sends the ecommerce events without any code.[^2]
- If the container carries only other tags, keep that field and leave GA4 out of the container.
- If GA4 must run through the container, clear the Google Analytics field first. Otherwise page views and purchases are counted twice.

For Google Ads enhanced conversions through Tag Manager, Shift4Shop recommends Google's automatic collection method.[^2]

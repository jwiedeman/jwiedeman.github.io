---
title: Shift4Shop
summary: Hosted ecommerce platform owned by the payment company Shift4, known as 3dcart until 2020.
status: proven
checked: 2026-12-22
sources:
  - url: https://en.wikipedia.org/wiki/Shift4Shop
    quotes:
      - 'development started in Tamarac, Florida in 1997. 3dcart was released to the public in 2001'
  - url: https://www.sec.gov/Archives/edgar/data/1794669/000156459021011368/four-10k_20201231.htm
    quotes:
      - 'On November 5, 2020, we completed the purchase of all the outstanding equity interest of Infomart2000 Corp., doing business as 3dcart'
      - 'Since the acquisition, 3dcart has been rebranded as Shift4Shop'
  - url: https://www.shift4shop.com/plans.html
    quotes:
      - 'An unlimited, enterprise-grade plan for $41/month.'
      - 'A monthly SaaS fee may be charged depending on your plan and monthly processing amount.'
      - 'Unlimited Staff Users'
      - 'Abandoned Cart Saver'
      - 'Return Merchandise Authorization'
      - 'offer refunds on our service'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1080
    quotes:
      - 'Shift4 Payments onboarding is available for Enterprise merchants only.'
      - 'you need to connect to a payment processor by the date listed to avoid your store being deleted'
      - 'Please note that Shift4 Payments only available for stores on our CORE templates.'
      - 'You will see two options here: Shift4 and PayPal'
  - url: https://core.3dcart.com/template-pages
    quotes:
      - 'Your Shift4Shop store’s design is composed of a global frame file (HTML) and a cascading style sheet (CSS)'
      - 'There are two main building blocks to design a Shift4Shop website/store: Code blocks and Variables.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1002
    quotes:
      - 'any new features introduced to Shift4Shop will not be added'
      - 'On 12/31/2020, we will be ending support for the following Legacy Functions.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/28
    quotes:
      - 'Checkout 4 is also known as the order''s "Thank You for your Purchase" page.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/279
    quotes:
      - 'the Shift4Shop service will not support the installation or use of PHP scripts'
      - 'customizations using JavaScript cannot and will not be supported by the Shift4Shop support team at all'
  - url: https://apirest.3dcart.com/v2/getting-started/index.html
    quotes:
      - 'Requests are limited to 60 per 5-minute rolling window per API key per endpoint.'
  - url: https://www.shift4shop.com/payment-processing.html
    quotes:
      - '$0 for an enterprise-grade plan with unlimited products, users, features, and bandwidth'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1078
    quotes:
      - 'The Lite Version is automatically enabled on new accounts'
---

Shift4Shop is a hosted online store: Shift4 runs the software and you design and manage the shop. By Wikipedia's account, development began in 1997 and 3dcart was released in 2001.[^1] Shift4 completed its purchase of the company on November 5, 2020 and renamed the product.[^2] The help center and the API still use 3dcart.com addresses.

## Payment and price

Shift4Shop advertises one unlimited plan at $41 a month. It also says the fee can depend on your plan and how much you process, and that it gives no refunds.[^3] Get the price for your own case in writing. Its page about Shift4 processing still shows the same kind of plan at $0,[^10] so do not budget on that figure.

Despite the name, Shift4's processing may not be open to you. The payment setup offers Shift4 and PayPal, but new Shift4 Payments accounts are for Enterprise merchants only, and only on Core themes.[^4] For most new stores that leaves PayPal.

A new store has to connect a processor by the date shown in its admin, or it is deleted.[^4]

## How it works

- The admin is called the **Online Store Manager**. New accounts start in [a reduced version](doc:shift4shop/troubleshoot/common-problems#a-menu-is-missing) of it.[^11]
- A theme is mainly one HTML file, `frame.html`, plus CSS. Templates contain code blocks, which mark off one part of the page such as the breadcrumb, and variables, which are replaced with store data.[^5]
- Core themes are the current kind. Support for the older HTML5 themes ended on December 31, 2020. They still run but get no new features.[^6]
- The order confirmation page is called **Checkout #4**.[^7] Conversion code goes there.

## When it fits

It suits a store that wants a lot built in. The plan covers unlimited staff users, abandoned cart recovery and returns without extra apps.[^3]

Look elsewhere if you need to run PHP on the server, which is not allowed. Support also refuses to help with any JavaScript you add,[^8] so you need someone who can maintain it. For large data transfers, note that the API allows 60 requests in five minutes per key and endpoint.[^9]

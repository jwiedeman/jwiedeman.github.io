---
title: Volusion
summary: Hosted ecommerce platform for small and medium stores, sold by monthly plan with sales limits.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.volusion.com/pricing
    quotes:
      - 'Personal $ 35/month'
      - 'Professional $ 79/month'
      - '$ 299*/month'
      - '*With annual payment; otherwise $399 monthly.'
      - '$50K $100k $400k Unlimited'
      - 'Max Products 100 5,000 Unlimited Unlimited'
      - 'Staff Accounts 1 5 15 Unlimited'
      - 'Free Web Hosting'
      - 'A Seamless Native Checkout Solution'
      - 'Additional fees may apply if you are not on a preferred payment gateway or use additional services.'
  - url: https://help.volusion.com/s/understandgmvforvolusionhostingplans
    quotes:
      - 'if the limit is exceeded the hosting plan will be upgraded to the next appropriate level'
      - 'It is always calculated from the previous full 12 months of transactions recorded in your store.'
      - 'This also includes any manual entries (offline payment records) added to orders during the last 12 months regardless of order date.'
      - 'all downgrades take effect at the end of the current billing cycle and no refunds are issued'
  - url: https://help.volusion.com/s/volusiontoolbar
    quotes:
      - 'If you have not upgraded to Site Designer, the Site Designer feature is replaced by access to the Themes, Navigation Menu, File Editor, and Homepage Slideshow pages.'
      - 'provides access to your stores Logos, Site Content, Site Designer, Page Text, Email Templates, Product Display Settings, and reCAPTCHA'
  - url: https://help.volusion.com/s/site-designer-themes
    quotes:
      - 'You must enable Premium Checkout in order to use Site Designer.'
      - 'we can get your store setup for Element'
      - 'For more information on Premium Checkout versus our Legacy Checkout page'
  - url: https://help.volusion.com/s/welcome-to-our-v1-platform-volt-to-v1
    quotes:
      - 'If you are transitioning from Volusion''s legacy VOLT platform, your store will need to be recreated on V1.'
  - url: https://www.volusion.com/about
    quotes:
      - 'The company is founded by 16-year-old Kevin Sproles in Simi Valley, California as a small web design agency. 1999'
      - 'launches ecommerce features as "Volusion" and disrupts the market by offering its first free trial. 2002'
      - 'piloting new ecommerce solution V2/VOLT. LEARN MORE 2017'
  - url: https://www.volusion.com/terms-of-service
    quotes:
      - 'Last Updated: October 29, 2026'
      - 'Butter Payments & Commerce, LLC, a Delaware limited liability company ("Volusion", "We", "Us" or "Our")'
  - url: https://www.trendmicro.com/en_us/research/19/j/fin6-compromised-e-commerce-platform-via-magecart-to-inject-credit-card-skimmers-into-thousands-of-online-shops.html
    quotes:
      - 'was actively operating on 3,126 online shops. Our data shows that the attack started on September 7, 2019.'
      - 'We found malicious code injected into a JavaScript library provided by Volusion to their client shops.'
      - 'Volusion has acknowledged and fixed the issue'
  - url: https://help.volusion.com/s/webscriptingsupportinvolusion
    quotes:
      - 'Currently Volusion supports HTML, ASP, JavaScript, and standard plain text'
      - 'Volusion does not provide support for PHP, CGI, Cold Fusion, Ruby, or any other scripting language not specified above'
  - url: https://help.volusion.com/s/volusion-payments-powered-by-stripe
    quotes:
      - 'Volusion Payments is currently available to US merchants only.'
  - url: https://help.volusion.com/s/thevolusionapi
    quotes:
      - 'allows merchants on Business, and Prime monthly hosting plans to connect with third-party applications'
      - 'can manage data in XML format'
---

Volusion runs the store, its hosting and its checkout for a monthly fee.[^1] The main thing to know before you follow any guide is which of its two storefront systems a store uses.

## Classic themes and Site Designer

| | Classic theme | Site Designer |
|---|---|---|
| How pages are built | HTML and CSS files in **Design → File Editor**[^3] | Blocks in **Design → Site Designer** |
| Checkout | Legacy or Premium Checkout[^4] | Premium Checkout is required[^4] |

The Design menu tells you which one you have. **File Editor**, **Themes** and **Homepage Slideshow** are there on a classic store, and **Site Designer** replaces them on an upgraded one.[^3] Volusion also calls the Site Designer storefront Element.[^4] Orders, products and **Site Content** work from the same admin in both cases.[^3]

The admin and platform are called V1. A separate system, V2 or VOLT, was piloted in 2017[^6] and is now described as legacy. A VOLT store has to be built again on V1.[^5] Ignore guides written for V2.

## Plans are limited by sales

Prices on 22 December 2026:[^1]

| Plan | Per month | Sales in 12 months | Products | Staff accounts |
|---|---|---|---|---|
| Personal | $35 | $50,000 | 100 | 1 |
| Professional | $79 | $100,000 | 5,000 | 5 |
| Business | $299 paid yearly, $399 monthly | $400,000 | Unlimited | 15 |
| Prime | Based on sales | Unlimited | Unlimited | Unlimited |

Sales are counted over the previous 12 months and never reset. A store that passes its limit is moved to the next plan. Payments you record by hand count too, even for old orders, so entering a backlog of offline payments can push you over. Moving down takes effect at the end of the billing cycle, without a refund.[^2]

The [API](doc:volusion/admin/access-overview#the-api-uses-an-administrators-login) is only for Business and Prime.[^11]

## The company

Volusion began as a web design agency in 1999 and has sold ecommerce software since 2002.[^6] The current terms of service, from October 2026, are with Butter Payments & Commerce, LLC, the company those terms call "Volusion".[^7]

In September and October 2019, attackers put a card skimmer in a script that Volusion serves to its stores. Trend Micro found it running on 3,126 shops before it was fixed.[^8] It is the usual risk of a hosted platform: store owners could neither cause nor prevent it.

## When to choose something else

- **Seasonal or fast-growing sales on thin margins.** The step from $79 to $299 or more comes at $100,000 of sales a year.
- **You sell from outside the United States** and want the built-in payments. Volusion Payments is for US merchants only.[^10] Other gateways work, but may cost extra.[^1]
- **You need your own server code.** The only server language Volusion supports is ASP. PHP, Ruby and the rest are not supported.[^9]

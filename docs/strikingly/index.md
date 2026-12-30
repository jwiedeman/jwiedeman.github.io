---
title: Strikingly
summary: A hosted builder made for one-page websites, with a small store and blog. Several features need a connected domain as well as a paid plan.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.strikingly.com/pricing
    quotes:
      - 'Unlimited free sites'
      - '500 MB total storage per site 5 GB Monthly Bandwidth Sell a single product 5% transaction fee'
      - '20 GB storage per site Unlimited bandwidth Up to 100 pages per site Sell up to 300 products'
      - '100 GB storage per site Unlimited bandwidth 2,000 Active Contacts Sell unlimited products 0% transaction fee'
      - 'Embed custom code'
      - 'Sign Up 3 Pro sites Unlimited free sites Connect custom domain'
      - 'Sign Up 5 VIP sites Everything in the Pro plan'
      - 'Restore historical version 2% transaction fee'
      - 'Pro $ 16 /mo USD, Billed yearly'
      - 'VIP $ 49 /mo USD, Billed yearly'
      - 'All Strikingly sites include our fully-managed, high performance cloud hosting.'
      - 'A Strikingly plan is required to connect your sites to a custom domain.'
      - "if you're using any paid features, you'll have to remove those features or the associated sites before being able to cancel/downgrade"
      - 'After upgrading to a plan, you can purchase additional sites from right within the dashboard.'
  - url: https://www.strikingly.com/one-page-website
    quotes:
      - 'it is designed to get the reader to keep scrolling down a page'
  - url: https://static-assets.strikinglycdn.com/webpack/5117.c37bc44e97e5fcbd3891-site-bundle.js
    quotes:
      - 'an.run("Page.didReMount"),this._logPageView()'
      - 'Pe().pageMounted(),an.init(),this._logPageView()'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - "[strong:Note:] For security reasons, since your site doesn't have a custom domain, your custom code must be reviewed by us before going live."
      - 'You must connect a custom domain to upload your own fonts!'
      - 'The product review feature is only available for sites with custom domains.'
      - 'Selling Digital Download products requires a custom domain.'
  - url: https://www.strikingly.com/website-statistics
    quotes:
      - 'The Strikingly Analytics dashboard gives you traffic data up to the last 90 days.'
---

Strikingly builds sites out of stacked sections. The typical result is one long page that the visitor scrolls.[^2] Paid plans allow more pages, and there is a simple blog and a small store. Hosting is included.[^1]

It suits a portfolio, an event, or a small business that needs one page online quickly.

## Plans

Prices as listed on 30 December 2026, per month when billed yearly:[^1]

| | Free | Pro | VIP |
|---|---|---|---|
| Price | $0 | $16 | $49 |
| Sites included on that plan | Unlimited | 3 | 5 |
| Pages per site | Not stated | 100 | 100 |
| Storage per site | 500 MB | 20 GB | 100 GB |
| Bandwidth | 5 GB a month | Unlimited | Unlimited |
| Store products | 1 | 300 | Unlimited |
| Transaction fee | 5% | 2% | 0% |
| Custom code | No | Yes | Yes |

The price list no longer shows the cheaper Limited plan, though older Strikingly texts still mention it. You can buy extra paid sites on top of the number included. You can also make any number of free sites, but connecting your own domain takes a paid plan. To cancel or downgrade, you first have to remove the paid features you use, or the sites that use them.[^1]

## A domain unlocks more than an address

Without a connected domain, custom code has to pass a review by Strikingly before it goes live. Uploading your own fonts, product reviews and digital downloads need a domain too.[^4] If you plan to use any of these, connect the domain first.

## What it means for measurement

Strikingly's front-end code logs a page view when the page opens and again when the visitor switches to another page of the site.[^3] Scrolling to a section is neither. A visitor who reads a whole one-page site therefore produces one page view, so measure clicks and form submissions instead.

[Google Analytics](doc:strikingly/with/google-analytics) and the [Meta pixel](doc:strikingly/with/meta-ads) have their own fields. Anything else is [custom code](doc:strikingly/setup/add-scripts).

Strikingly also has its own statistics dashboard, which goes back 90 days at most.[^5] Install Google Analytics early if you will want to compare one year with the next.

---
title: Events not firing
summary: Usually the site was not published, the plan has no code fields, or the code sits in the wrong one. In stores, look for an old Google Analytics ID and for PayPal.
status: proven
checked: 2026-12-22
sources:
  - url: https://swetrix.com/docs/weebly-integration
    quotes:
      - "The tracking script only runs on your published site."
      - "Changes are not live until you publish."
      - "This feature is only available on paid Weebly plans."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/troubleshooting-ssl-issues
    quotes:
      - "Each page has its own header and footer fields"
  - url: https://squareup.com/help/us/en/article/7262-manage-blog-settings
    quotes:
      - "There are also spots to add code to the header and footer of each blog post"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/ecommerce-tracking-with-google-analytics
    quotes:
      - "From the dashboard go to Settings > General and click Edit in the Tracking section."
      - "Enter your GA Tracking ID in the Google Analytics Tracking ID field."
      - "You'll find it in the Admin section of Google Analytics, under Tracking Info."
      - "updatedAt\":\"2021-02-14"
  - url: https://developers.google.com/analytics/legacy/universal-analytics?hl=en
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://squareup.com/help/us/en/article/7325-accept-payments
    quotes:
      - "Selecting Paypal will redirect the customer to Paypal to complete the transaction"
      - "Customers will enter their details on your secure checkout page and complete the transaction without leaving your website."
  - url: https://squareup.com/help/us/en/article/7346-add-and-manage-apps
    quotes:
      - "Snippets add JavaScript that runs on every published page."
  - url: https://cookiechimp.com/docs/installation/weebly
    quotes:
      - "needs to be the first script in the <head> section so it can block other scripts before they run"
      - "CookieChimp will appear on storefront and checkout pages."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/google-analytics
    quotes:
      - "there is a 24 to 48 hour delay between when you add the code to your website and when stats become available in Google Analytics"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/insights
    quotes:
      - "calculated using a front-end tracking method similar to the one used by Google Analytics"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content
    quotes:
      - "auto-upgrading image, video, and audio mixed content requests from HTTP to HTTPS, and block insecure requests for all other resource types"
  - url: https://squareup.com/help/us/en/article/8525-navigate-the-weebly-dashboard
    quotes:
      - "Go to Reports to have an in-depth look at your website and commerce statistics."
order: 2
---

These are the causes particular to Weebly. For the general method, see [events not firing](doc:concepts/tracking/events-not-firing).

## No events at all

Open the published site, view the page source and search for part of your tag.

**The code is not in the source.** Either the site was not published after you saved it, or you were looking at the editor, where tracking scripts such as Swetrix do not run.[^1] If you cannot find the code fields, the site is probably on the free plan, which according to Swetrix has none.[^1]

**The code is there but nothing is sent.** Look in the browser console. A script address that starts with `http://` is blocked on a secure page.[^11] If you use a consent banner, accept it and try again: a banner such as CookieChimp is placed first so that it can stop other scripts.[^8]

**Requests are sent but reports are empty.** Weebly says to allow 24 to 48 hours for a new Google Analytics tag.[^9]

## Events on some pages only

Weebly has separate code fields for the site, for each page[^2] and for blog posts.[^3] A tag in one page's fields will not run anywhere else. Move it to the [site-wide field](doc:weebly/setup/add-scripts#which-field-to-use), then remove the page copy so that nothing is counted twice.

## The store's Google Analytics field

Stores have a second place for Google Analytics: in the dashboard, **Settings → General → Tracking**. It asks for the "Tracking ID" found under Tracking Info in Google Analytics.[^4] That describes Universal Analytics, which Google shut down in July 2024.[^5] Weebly's instructions date from February 2021,[^4] and we found nothing from Weebly that says the field accepts a GA4 ID.

If an ID that starts with `UA-` is still there, remove it. Then install GA4 through [[fact:weebly#header_code_path]]. This gives you page views. Do not assume it also records products, carts and purchases, because Weebly documents no GA4 store events.

## Purchases are missing

Check how the customer paid. Square payments finish on your own site, but PayPal sends the customer to PayPal to complete the order.[^6] Any tag that waits for a confirmation page misses buyers who do not come back.

CookieChimp says that Header Code also runs on checkout pages.[^8] Weebly does not confirm it. Place one test order with each payment method and watch the Network panel. Then compare a week of tracked orders with the orders in the Weebly dashboard, and treat the dashboard as correct.

## Events arrive twice

The same tool may be installed in more than one place. Check the site, page and blog fields, the store's Tracking field, Embed Code elements and your apps. Some apps add their script to every published page.[^7] Keep one copy.

If you can find no copy to remove, inspect the tag itself. See [duplicate events](doc:concepts/tracking/duplicate-events).

## Weebly's own numbers differ

The dashboard's **Reports** section,[^12] called Insights in older help pages, counts visits with its own script in the browser, much as Google Analytics does.[^10] Two scripts seldom agree exactly. If Reports shows visitors and your tool shows none, the site has traffic, so look at your tag and your consent banner.

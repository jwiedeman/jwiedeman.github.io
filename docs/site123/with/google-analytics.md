---
title: Google Analytics on SITE123
summary: "Use the Google Analytics 4 plugin. SITE123's help page still describes the retired one, and some sites change pages without a reload."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/app-market/google-analytics-4
    quotes:
      - "Google Analytics 4 Review"
      - "Free package: Yes"
  - url: https://www.site123.com/app-market/google-analytics
    quotes:
      - "Google Analytics Review"
      - "Related Apps\nGoogle Analytics 4"
  - url: https://www.site123.com/support/9259491-add-the-google-analytics-plugin
    quotes:
      - "Enable the option Create a Universal Analytics property"
      - "Copy the Tracking ID, the one that starts with UA."
  - url: https://developers.google.com/analytics/devguides/reporting/core/v3?hl=en
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://www.site123.com/support/7168957-add-plugins-or-custom-code
    quotes:
      - "Select Plugins."
      - "Click Add New → Add New Plugin."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag&hl=en
    quotes:
      - "It usually starts with G-."
  - url: https://www.site123.com/support/7210798-publish-the-website
    quotes:
      - "updates saved in the Editor will not appear online until you do so"
  - url: https://www.site123.com/support/3082026-can-i-add-plugins-with-the-free-package
    quotes:
      - "it does not support the ability to connect external plugins or use custom code"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_scripts.js
    quotes:
      - "if ( $('#onepage').val() !== '0' && $('#onepage').val() !== '3') return;if ( that.pjaxSupported != '1' ) return;"
      - "elements: '.s123-fast-page-load',selectors: ['.s123-js-pjax','#s123PjaxMainContainer','#top-menu'"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_p4.js
    quotes:
      - "window.history.pushState({url:state.href,title:state.options.title"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en
    quotes:
      - "If Enhanced Measurement is enabled, Google Analytics will send page_view events based on browser history changes even if you set send_page_view: false."
      - "You can disable the \"Page changes based on browser history events\" option"
  - url: https://www.site123.com/support/2414251-set-currency-and-payment-methods
    quotes:
      - "Enter codes that will run upon order submission, such as Google Conversion tracking or Facebook Pixel."
      - "You do not need to republish your website after updating your Payment method settings"
---

SITE123's app market has two entries, **Google Analytics 4**[^1] and the older **Google Analytics**.[^2] Choose **Google Analytics 4**.

The help page for the older entry tells you to create a [Universal Analytics](doc:universal-analytics) property and copy an ID that starts with `UA`.[^3] Google shut that product down on July 1, 2024, so an old ID collects nothing.[^4]

## Add the plugin

1. In the editor, go to **Settings > Plugins**.
2. Click **Add New > Add New Plugin** and add **Google Analytics 4**.[^5]
3. Enter the Measurement ID, which usually starts with `G-`.[^6]
4. Enable the plugin, save, and publish the site. Nothing goes live before you publish.[^7]

If the older plugin is still enabled, switch it off. The app market lists the GA4 plugin as available on the free package,[^1] but the help center says free sites cannot use plugins at all.[^8]

## Keep history-based page views on

On some SITE123 sites, some links swap the page's content instead of loading a new page.[^9] The Google tag does not load again, so a page view that depends on loading the tag is not sent.

The swap does add an entry to the browser's history.[^10] GA4's enhanced measurement listens for that and sends the `page_view`.[^11] Leave **Page changes based on browser history events** on, or [send the page views yourself](doc:google-analytics/setup/single-page-apps). Doing both counts every page twice.

## Record orders and forms

SITE123's help does not describe any store or form events in the plugin. You have to add them.

- **Orders:** put code in **Conversion Code > Tracking Scripts** under **Settings > Payment Methods**. It runs when an order is submitted, and it needs no republishing.[^12] SITE123 does not list any variables for the order number or total, so do not count on sending revenue this way.
- **Forms:** use the script field in the form's own settings. Where that code runs depends on [what the form does after it is sent](doc:site123/troubleshoot/events-not-firing#form-events-are-missing).

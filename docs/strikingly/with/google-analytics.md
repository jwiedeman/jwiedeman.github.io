---
title: Google Analytics on Strikingly
summary: "The built-in field sends form and button events to GA4, but not store purchases. A cookie notification can hold the events back."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.strikingly.com/site-statistics
    quotes:
      - 'On your Strikingly website editor, go to Settings > Advanced > Services. Add the tracking ID in the “Google Analytics Tracker” field and click Save.'
      - 'Make sure to click Publish to save all the changes on your site.'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Google Analytics ID must be in format G-XXXXXXXXXX.'
      - 'Your site is using an older version of Google Analytics (UA tracker), which will stop working on July 1, 2023.'
  - url: https://static-assets.strikinglycdn.com/webpack/1946.93db1c5f1b58f929b8c9-site-bundle.js
    quotes:
      - 'Adding your Google Analytics account is only available for Pro & Limited users.'
  - url: https://static-assets.strikinglycdn.com/webpack/8869.9411b2a7320fedfde043-site-bundle.js
    quotes:
      - 'gtag("event",e,{event_category:o,event_label:g,'
      - 'z(".s-button .s-common-button").click(("Site.button.click",o={gaEventName:"ButtonClick"}'
      - 'e.trackPageEventOnGA("Action",o.gaEventName,l.text,null,'
      - 'return e.trackPageEventOnGA("Control","Bounce Rate")}),3e4)'
      - 'if(this.userUniversalAnalyticsEnabled()){if(!window.ga)return;ga("require","ecommerce")'
      - 'i.default.push(["_addTrans"'
      - 'P.log("[GA] Send page view to user GA (Classic)");var e=["_trackPageview"]'
      - 'googleAnalyticsTracker:S.getGoogleAnalyticsTracker()'
      - 'E.getIsBlog()?this._internals={user:{id:S.getUserId()'
      - 'z.cookie("__strk_cookie_notification")?e.apply(x,g):V.push({fn:e,args:g})'
  - url: https://static-assets.strikinglycdn.com/webpack/6327.ac82af2b2f16fb5ef5a4-site-bundle.js
    quotes:
      - 's.trackPageEventOnGA("Actions","EmailCollected")'
  - url: https://static-assets.strikinglycdn.com/webpack/4077.dc0f85f97fdbbeb39c0a-site-bundle.js
    quotes:
      - 'nt.trackPageEventOnGA("LiveChat","Load","Widget"'
      - 'nt.trackPageEventOnGA("LiveChat","Send","FirstMessage")'
      - 'nt.trackPageEventOnGA("LiveChat","Submit","Email")'
      - 'trackBundleKeenIOAndGA({category:"LiveChat",action:"Click",label:"LiveChatPill"'
  - url: https://www.strikingly.com/content/blog/connect-google-search-console/
    quotes:
      - '09/25/2023 / Strikingly / Updates'
      - 'Find this feature in Settings > Services.'
  - url: https://static-assets.strikinglycdn.com/webpack/1622.6cf340c1b5eddc0b5c11-site-bundle.js
    quotes:
      - 'trackBundleKeenIOAndGA({category:"Ecommerce",action:"Click Checkout at Cart",value:{siteId:'
---

In the site editor, go to **Settings > Advanced > Services**, put the Measurement ID in the **Google Analytics Tracker** field, save, and publish.[^1] The editor only accepts an ID in the form `G-XXXXXXXXXX`.[^2] One of its messages limits the field to the Limited and Pro plans,[^3] but it seems to be old, because Limited is [no longer on the price list](doc:strikingly#plans). Check a free site before you count on it.

The menu may look different. That path is from an older product page, and a 2023 update puts **Services** directly under **Settings**.[^7]

## What arrives in GA4

These names come from the code Strikingly served to live sites on 22 December 2026.

| Event | When | Useful details |
|---|---|---|
| `ButtonClick` | A click on a Strikingly button[^4] | `event_category` is `Action`, `event_label` is the button's text |
| `EmailCollected` | A contact or signup form was sent[^5] | `event_category` is `Actions`, with no label |
| `Load`, `Send`, `Submit`, `Click` | Activity in Strikingly's Live Chat[^6] | `event_category` is `LiveChat` |

The store sends checkout steps under names with spaces, such as `Click Checkout at Cart`.[^8] They carry no usable order value,[^4] and we did not check how GA4 lists them.

The same code also sends an event called `Bounce Rate` after 30 seconds on a page.[^4] It is a leftover from older versions of Analytics. Ignore it.

Because `EmailCollected` carries no label, two forms on the same page look alike. Put them on separate pages, or tell them apart by the page address. If two buttons say "Book now", their labels match as well, so word them differently.

Mark `EmailCollected` as a [key event](doc:google-analytics/setup/key-events). To report on `event_label`, first register it as a [custom dimension](doc:google-analytics/setup/custom-dimensions).

## Store purchases are missing

The function that reports an order has two branches, one for Universal Analytics and one for the still older `_gaq` version.[^4] We found none for GA4. Do not expect `purchase` events or revenue from the store. Use Strikingly's own order list for sales. The [Meta pixel](doc:strikingly/with/meta-ads) does get purchases.

## Page views

Strikingly's page view function also covers only the two old versions.[^4] GA4 page views therefore depend on the Google tag itself. On a site with several pages, keep [browser history events](doc:google-analytics/setup/single-page-apps) on, then click through the pages and check that each one is counted. On a one-page site, expect one page view per visit to the page.

Blog posts read the same tracker setting,[^4] so they need no code of their own.

## Cookie notification

If you switch on Strikingly's cookie notification, the events above wait until the visitor accepts.[^4] Numbers will drop. We could not check whether the Google tag's own page views wait too, so test that in a private window. [Events not firing](doc:strikingly/troubleshoot/events-not-firing#a-cookie-notification-is-holding-them-back) has the details.

## Avoid counting twice

Do not also paste the Google tag into custom code. An ID that starts with `UA-` collects nothing: Universal Analytics stopped on July 1, 2023.[^2] Replace it.

---
title: Install the OneTag
summary: Add Criteo's dynamic loader and a visit tag to the head of every page, through an e-commerce plugin, Google Tag Manager or code, then check the Events Tracking dashboard.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
    quotes:
      - "Partner Id is a unique ID that can be found in your Commerce Growth Url."
      - "The loader script tag is required to enable the rest of the Criteo OneTag events."
      - "//dynamic.criteo.com/js/ld/ld.js?a=YOUR_PARTNER_ID"
      - "Please fire this event on all pages where no other event is being triggered."
      - "Add this code snippet to the `<head>` section of all the web pages so it avoids being delayed by another synchronously loaded script."
  - url: https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
    quotes:
      - "From the left-hand menu of Commerce Growth, click on **Assets > Events Tracking**."
      - "you can set up the Criteo OneTag and your product catalog without having to edit your website source code"
      - "through our e-commerce platform plugin does not automatically collect user consent"
      - "What are the popular e-commerce platforms integrated with Criteo?"
      - "-   BigCommerce<br>    <br>-   Cafe24"
      - "The Event Status dashboard provides a view of the live tag events that have fired on your site over the last 24 hours"
      - "Use Accurate - Chrome extension"
  - url: https://help.criteo.com/kb/guide/en/google-tag-manager-implementation-Jllb9QtgOk.md
    quotes:
      - "Commerce Growth provides a pre-configured GTM container (JSON) aligned to this specification"
      - "go to **Admin > Import Container**, upload the JSON, and choose **Merge** (if prompted, select **Rename conflicts**)"
      - "removing the ##PLACEHOLDER##"
      - "This is Criteo’s AI‑assisted tag wizard that connects to your GTM account"
      - "'event': 'homepage_view'"
      - "'event': 'home_view'"
      - "'event': 'begin_checkout'"
      - "Use this when your website follows **Google Analytics 4 Enhanced Ecommerce** event names and objects."
      - "under **Events Tracking > Reconfigure Tags**"
  - url: https://help.criteo.com/kb/guide/en/switching-to-the-dynamic-loader-for-criteo-onetag-2khAnEokH0.md
    quotes:
      - "The new Dynamic Loader is almost the same as the Static Loader but requires a different placement on your website and a partner ID parameter."
      - "Anyone who is still using the older Criteo Static Loader on their website should update to the Dynamic Loader Script."
      - "//static.criteo.com/js/ld/ld.js"
      - "//static.criteo.net/js/ld/ld.js"
      - "Keeping the Static Loader Script executing along with the Dynamic Loader script will not cause any problems"
      - "You can check for a warning message in the Events section of your Commerce Growth account"
      - "an additional “a” parameter can be added"
  - url: https://help.criteo.com/kb/guide/en/how-do-i-know-my-score-y2rOHKuf6G.md
    quotes:
      - "This extension is only compatible with Google Chrome."
      - "you need to add your API key to the extension"
      - "Scroll down to the **Criteo Tool** section."
  - url: https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
    quotes:
      - "Open your browser Network panel and search for **ld.js.**"
      - "search for **\"event?a=\"**"
  - url: https://help.criteo.com/kb/guide/en/criteo-onetag-technical-notes-QZ3zlb5L6E.md
    quotes:
      - "The user’s browser caches this asset for 3 hours"
      - "which is used for online identification"
      - "http://gum.criteo.com/syncframe"
      - "New users will see the maximum number of calls."
      - "we only begin to tag users for publishers once the onLoad event has been reached"
      - "It is not possible to remove specific publisher calls, except if there are technical issues."
  - url: https://help.criteo.com/kb/guide/en/understand-alerts-for-abnormal-drops-in-tag-events-cxJx0MP00R.md
    quotes:
      - "We do not currently support multi-partner setups. For example, OneTag cannot fire an event with several partnerIDs in the call."
order: 1
---

The OneTag has two parts: a **loader** that fetches Criteo's script, and **events** pushed into a queue, `window.criteo_q`, that say what the visitor is doing. Both go in the `<head>` of every page. Your **partner ID** identifies the site; it is the `partnerId` number in the address bar when you are signed in to Commerce Growth.[^1]

Start in Commerce Growth at **[[fact:criteo#events_path]]**, which offers three routes.[^2] Whichever you use, sort out [consent](doc:criteo/setup/consent) first.

## A. E-commerce platform plugin

Criteo lists plugins for Shopify, WooCommerce, PrestaShop, Magento, BigCommerce and many regional platforms. A plugin sets up the tag and the product catalog without code, but it does not collect consent.[^2]

## B. Google Tag Manager

Commerce Growth gives you a container file to import with **Admin → Import Container → Merge**. Pick the version that fits your site under **Events Tracking → Reconfigure Tags**.[^3]

- **Follow Criteo standard suggestion** is for sites that already push GA4 ecommerce events. For the home page, Criteo's specification wants an event named `homepage_view`, which GA4 ecommerce tracking does not send, so you have to add it. Its filled-in example says `home_view` instead; check the trigger in the container you download. The basket event in the specification is `begin_checkout`, not GA4's `view_cart`, so visits to the cart page alone are not covered.
- **Adapt Criteo container** is for other data layers, or none. You attach your own triggers and replace each `##PLACEHOLDER##` in the tags.
- **TagOMatic** connects to your GTM account and builds the tags with AI. Read what it made before you publish.

## C. Code on the page

Put the loader in the `<head>`, as early as you can:

```html
<script type="text/javascript" src="//dynamic.criteo.com/js/ld/ld.js?a=YOUR_PARTNER_ID" async="true"></script>
```

On pages that have no other Criteo event, add the visit tag:

```html
<script type="text/javascript">
  window.criteo_q = window.criteo_q || [];
  var deviceType = /iPad/.test(navigator.userAgent) ? "t"
    : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" : "d";
  window.criteo_q.push(
    { event: "setAccount", account: YOUR_PARTNER_ID },
    { event: "setSiteType", type: deviceType },
    { event: "viewPage" }
  );
</script>
```

This is Criteo's published code with placeholders.[^1] We have not run it. Other pages use [other events](doc:criteo/setup/track-events).

## Replace the old static loader

A loader from `static.criteo.com` or `static.criteo.net` with no partner ID is the old static version. Criteo asks everyone still using it to switch to the dynamic one, and Commerce Growth shows a warning in its Events section. Only the loader changes. Running both for a while does no harm. If one page serves several partner IDs, repeat the parameter: `ld.js?a=ID_1&a=ID_2`.[^4] Criteo's [alerts for dropped events](doc:criteo/troubleshoot/common-problems#an-alert-says-events-dropped) do not support that setup.[^8]

## Check it

1. In the browser's Network tab, look for `ld.js`, then for a request containing `event?a=`. The first proves the loader ran, the second that an event was sent.[^6]
2. In Commerce Growth, open **[[fact:criteo#events_path]]**. The status table covers the last 24 hours.[^2]
3. To read the values on each page, install Criteo's **Accurate** extension for Chrome. It needs an API key: click the eye icon beside any event and scroll to **Criteo Tool**.[^5]

## What it adds to the page

The loader is asynchronous and cached for three hours. The tag also calls `gum.criteo.com` for identification and, after the page has loaded, sends image requests to Criteo's publisher partners. New visitors get the most, which is why speed tests look worse than normal visits. Criteo does not remove individual partners unless they have technical problems, so your consent text and [content security policy](doc:google-tag-manager/setup/content-security-policy) have to allow for them.[^7]

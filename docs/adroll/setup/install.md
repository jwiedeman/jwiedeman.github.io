---
title: Install the pixel
summary: Install the AdRoll pixel once through a store integration, Google Tag Manager or the site header. Verify the advertiser and pixel IDs before testing.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
    quotes:
      - "Choose only one of the following methods to connect AdRoll to your site"
      - "Scroll down to AdRoll Pixel and click View Pixel."
      - "If you haven't yet, select a cookie consent banner option and Save."
      - "Click Copy under Connect your Pixel."
      - "PrestaShop Integration"
      - "PixelPal is a Chrome extension that helps you to validate if your Pixel is implemented correctly"
  - url: https://help.adroll.com/hc/en-us/articles/360040116252-Connect-AdRoll-to-your-Site-Add-the-Pixel-to-your-Website-Header
    quotes:
      - "Paste the pixel code in the global header section, just above the closing </head> tag."
      - "click Verify Connection. This will prompt our AdRoll team to search for your pixel, which can take up to 24 hours."
      - "AdRoll will provide you with an individual Pixel code for each of your advertiser profiles"
  - url: https://gist.github.com/dennismarlowe/830a770085174b09a05be1f6b8481b72
    quotes:
      - "June 16, 2020"
      - 'adroll_version = "2.0";'
      - 'var roundtripUrl = "https://s.adroll.com/j/" + adroll_adv_id + "/roundtrip.js";'
  - url: https://help.adroll.com/hc/en-us/articles/211846028-Pixel-Troubleshooting
    quotes:
      - "It can take up to an hour for your AdRoll Pixel to activate."
      - "Altering your AdRoll Pixel, including changing formatting affects the script's ability to fire."
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/template.tpl
    quotes:
      - '"displayName": "Advertisable EID"'
      - '"displayName": "Pixel EID"'
      - "adroll.track(\"pageView\");"
  - url: https://raw.githubusercontent.com/AdRoll/gtm-smart-pixel/HEAD/README.md
    quotes:
      - 'click on "AdRoll Smart Pixel - Official"'
      - "fires on All DOM Ready Events with Page View - DOM Ready trigger type"
      - "you will start seeing traffic being tracked in AdRoll under Website Audiences within a few hours"
  - url: https://help.adroll.com/hc/en-us/articles/212675687-Connect-AdRoll-to-your-Site-Install-the-Pixel-with-GTM
    quotes:
      - "Click Allow to grant NextRoll all the permissions needed to publish and manage GTM containers."
      - "Use this option if your site is developed as a single page application (SPA)."
      - "Leave Conversion Value and Segment Name blank."
      - 'Set the Trigger Type to "History Change"'
      - "__adroll.record_user({});"
      - "The instructions in this guide only apply to you if you use the AdRoll Cookie Consent Banner, or you don't use a banner."
  - url: https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors
    quotes:
      - "the Pixel, and any third-party pixels fired through the Pixel, may be blocked"
      - "please ask your developer to add the following domains to your CSP allowlist"
      - "We recommend checking common directives like img-src, script-src"
      - "some domains are not applicable and depends on which networks have been enabled on your advertisable"
      - "a.adroll.com"
      - "x.adroll.com"
      - "d.adroll.mgr.consensu.org"
  - url: https://s.adroll.com/j/roundtrip.js
    quotes:
      - '"function"===typeof navigator.sendBeacon?navigator.sendBeacon(d):m.imgRequest(d)'
      - 'c="/uev/"+this._global("adroll_adv_id")'
      - 'return"https://d.adroll.com'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src
    quotes:
      - "Navigator.sendBeacon()"
  - url: https://apidocs.nextroll.com/guides/ecommerce-integration.html
    quotes:
      - "If you have cart and checkout pages on separate domains, be sure to render the store's Pixel there as well."
order: 1
---

Choose one method. AdRoll says to use only one,[^1] and duplicate installations risk counting the same visit twice.

| Your site | Method |
|---|---|
| Shopify, WooCommerce, BigCommerce, Wix, Squarespace or PrestaShop | AdRoll's integration for that shop[^1] |
| Uses Google Tag Manager | The **AdRoll Smart Pixel - Official** tag template[^6] |
| Anything else | Paste the code into the head of every page[^2] |

## Get the code

1. Choose a [consent option](doc:adroll/setup/consent) and save it. AdRoll asks for it first.[^1]
2. Open [[fact:adroll#pixel_path]] and click **Copy** under **Connect your Pixel**.[^1]

The code carries two IDs: `adroll_adv_id` for the advertiser profile and `adroll_pix_id` for the pixel. Version 2.0 looks like this:[^3]

```html
<script type="text/javascript">
  adroll_adv_id = "XXXXXXXXXXXXXXXXXXXXXX";
  adroll_pix_id = "YYYYYYYYYYYYYYYYYYYYYY";
  adroll_version = "2.0";
  (function(w, d, e, o, a) {
    w.__adroll_loaded = true;
    w.adroll = w.adroll || [];
    w.adroll.f = ['setProperties', 'identify', 'track'];
    var roundtripUrl = "https://s.adroll.com/j/" + adroll_adv_id + "/roundtrip.js";
    for (a = 0; a < w.adroll.f.length; a++) {
      w.adroll[w.adroll.f[a]] = w.adroll[w.adroll.f[a]] || (function(n) { return function() { w.adroll.push([n, arguments]) } })(w.adroll.f[a])
    };
    e = d.createElement('script');
    o = d.getElementsByTagName('script')[0];
    e.async = 1;
    e.src = roundtripUrl;
    o.parentNode.insertBefore(e, o);
  })(window, document);
  adroll.track("pageView");
</script>
```

This is the sample embedded in AdRoll's help page, published in June 2020,[^3] with placeholders for the IDs. We have not run it, and your code may differ. Copy yours from the dashboard, because AdRoll says that even reformatting the code can stop it firing.[^4]

## Paste it into the page

Put it in the shared header, just above `</head>`, then click **Verify Connection** in AdRoll. That check can take up to 24 hours.[^2] The pixel itself can take up to an hour to become active.[^4]

If your cart or checkout is on another domain, the pixel has to be there too.[^11] Otherwise AdRoll sees the visit and never the order.

## Google Tag Manager

1. Create a tag and choose **AdRoll Smart Pixel - Official** as its type.[^6]
2. Enter the Advertisable EID (`adroll_adv_id`) and the Pixel EID (`adroll_pix_id`). These are the template's only two fields.[^5] AdRoll's help article still tells you to leave **Conversion Value** and **Segment Name** blank;[^7] the current template no longer has them.
3. Trigger it on **DOM Ready** for all pages.[^6]
4. Submit and publish. Visitors should appear in AdRoll within a few hours.[^6]

With your own consent tool, trigger the tag only after consent. AdRoll's guide says its steps assume its own banner or none.[^7]

There is also an automatic setup, in which you sign in with Google and AdRoll publishes the tag for you. It asks for permission to publish and manage your containers.[^7] Use the manual tag if that is more access than you want to give.

### Single-page apps

AdRoll says to use the manual method for a single-page app. The base code sends one page view when it loads, so later route changes need a call of their own. AdRoll's guide adds a **History Change** trigger and a Custom HTML tag:[^7]

```html
<script type="text/javascript">
try {
    __adroll.record_user({});
} catch(err) {}
</script>
```

We have not run it.

## Several websites

AdRoll issues one pixel per advertiser profile.[^2] Create a profile for each site. If two sites share a pixel, their visitors land in the same audiences.

## Content Security Policy

A policy that restricts outside domains can block both the pixel and the partner pixels it loads. The browser console shows what was blocked. AdRoll says to allow its domains and suggests checking `script-src` and `img-src`: `s.adroll.com`, `d.adroll.com`, `a.adroll.com`, `x.adroll.com` and `d.adroll.mgr.consensu.org`. Its [CSP article](https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors) also lists partner domains. Which of them you need depends on the ad networks enabled for your profile.[^8]

AdRoll does not mention `connect-src`, but the pixel script sends some data to `d.adroll.com` with `navigator.sendBeacon`,[^9] which that directive controls.[^10] Allow the domain there as well.

## Check it

- AdRoll's **PixelPal** extension for Chrome checks whether the pixel is in place.[^1]
- In the browser's network panel, look for `roundtrip.js` from `s.adroll.com`, then for requests to `d.adroll.com`. Calls to `adroll.track()` have `/uev/` in the address.[^9]

To take it off again, see [remove the pixel](doc:adroll/troubleshoot/common-problems#remove-the-pixel).

---
title: Install the pixel
summary: Copy the pixel from Analytics → Insights → Website → View Pixel and put it in the head of every page, or let a shop integration or Google Tag Manager place it, but only one of these.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.adroll.com/hc/en-us/articles/211846018-What-is-the-AdRoll-Pixel
  - https://help.adroll.com/hc/en-us/articles/360040116252-Connect-AdRoll-to-your-Site-Add-the-Pixel-to-your-Website-Header
  - https://help.adroll.com/hc/en-us/articles/212675687-Connect-AdRoll-to-your-Site-Install-the-Pixel-with-GTM
  - https://help.adroll.com/hc/en-us/articles/360049390271-Can-I-place-one-pixel-on-multiple-websites
  - https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors
  - https://help.adroll.com/hc/en-us/articles/211846028-Pixel-Troubleshooting
  - https://gist.github.com/dennismarlowe/830a770085174b09a05be1f6b8481b72
order: 1
---

Choose one method. Two copies of the pixel count every visit twice.

| Your site | Method |
|---|---|
| Shopify, WooCommerce, BigCommerce, Wix, Squarespace, PrestaShop | Connect the store from AdRoll's integrations. It places the pixel and syncs the product feed |
| Uses Google Tag Manager | The **AdRoll Smart Pixel** tag template |
| Anything else | Paste the code into the head of every page |

## Get the code

1. Choose a [consent banner option](doc:adroll/setup/consent) first. AdRoll asks for it before it shows the code.
2. Open [[fact:adroll#pixel_path]] and click **Copy** under **Connect your Pixel**. A new account also shows a red **Pixel Setup Required** banner that leads to the same place.

The code carries two IDs: `adroll_adv_id` (the advertiser profile) and `adroll_pix_id` (the pixel). Version 2 of the pixel looks like this. Copy yours from the dashboard rather than typing it, since AdRoll says any change to the code can stop it firing.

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

This is AdRoll's published sample with the IDs replaced by placeholders. We have not run it.

## Paste it into the page

Put it in the shared header, just above `</head>`, so it is on every page. Then click **Verify Connection** in AdRoll. AdRoll says the check can take up to 24 hours and the pixel up to an hour to activate.

## Google Tag Manager

1. In GTM, click **New Tag** and choose the **AdRoll Smart Pixel** template.
2. Enter the Advertisable ID (`adroll_adv_id`) and Pixel ID (`adroll_pix_id`) from the code. Leave Conversion Value and Segment Name blank.
3. Trigger it on **DOM Ready** for all pages, as AdRoll's guide does.
4. Submit and publish.

AdRoll also offers an automatic option: from the **Pixel Setup Required** banner choose **Google Tag Manager**, sign in with Google and allow NextRoll to publish to your container. That grants it permission to manage and publish containers in that GTM account, so use the manual tag if that is too much access. AdRoll also says to use the manual tag for single-page apps or when the pixel should fire only on some pages.

AdRoll's GTM steps assume you use its own banner or none. With your own consent tool, fire the tag only after consent.

### Single-page apps

The pixel records a page view on load only. For route changes, AdRoll's guide adds a GTM **History Change** trigger and a Custom HTML tag that calls the pixel again:

```html
<script type="text/javascript">
try {
    __adroll.record_user({});
} catch(err) {}
</script>
```

This is from AdRoll's guide and was not run.

## Several websites

AdRoll gives each advertiser profile its own pixel. You can put one pixel on several sites, but AdRoll advises against it because the audiences mix and reports cannot be split. Create a profile per site instead.

## Content Security Policy

A strict `Content-Security-Policy` header blocks the pixel and the partner pixels it loads. At minimum allow `s.adroll.com`, `d.adroll.com`, `a.adroll.com` and `x.adroll.com` in `script-src`, `img-src` and `connect-src`. AdRoll's [CSP article](https://help.adroll.com/hc/en-us/articles/6964547103629-Pixel-Troubleshooting-CSP-Errors) lists about forty further partner domains, including Google, Meta, LinkedIn and several ad exchanges; which ones you need depends on the networks turned on in your account.

## Check it

- AdRoll's **PixelPal** Chrome extension shows whether the pixel fired and which audiences matched.
- In the browser's network panel, look for requests to `s.adroll.com` and `d.adroll.com`.
- Visitors appear under **Analytics → Insights → Website** after a delay.

To remove the pixel later, reverse the method you used: delete the code, delete the GTM tag and publish, or uninstall the shop app.

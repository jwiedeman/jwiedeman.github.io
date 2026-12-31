---
title: Install the pixel
summary: To install the Meta Pixel (Facebook Pixel), create a dataset in Events Manager, put its base code in the head of every page once, and confirm that a PageView arrives.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/integrations/the-facebook-pixel
    quotes:
      - "In Meta Events Manager, click Connect data, select Web, and click Connect."
      - "Enter a name for your pixel, click Create pixel, and copy the new ID."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "use the same Pixel ID for your browser and server events"
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/
    quotes:
      - "Although we recommend adding the Pixel directly to your website"
      - "the Pixel will work in most tag management and tag container solutions"
      - "tags on every page where you will be tracking website visitor actions"
      - "We recommend that you leave this function call intact"
      - "It also executes the code sooner, increasing the chance that your visitors are tracked before they leave your page."
      - "The base Pixel code contains your Pixel"
      - "If you do not see it, wait a few minutes and refresh the page."
      - "https://connect.facebook.net/en_US/fbevents.js"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "You can use these recorded URLs in the Events Manager to define visitor actions that should be tracked."
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "function on pages that have multiple Pixels initialized (either using multiple base codes or even combining it within one base code) could produce over-firing"
      - "//fire PageView for both initialized pixels"
      - "// only fire the Purchase event for Pixel A"
      - "you should allow JavaScript to load from `https://connect.facebook.net`"
      - "The Pixel load scripts from two paths: `/en_US/fbevents.js` and `/signals/config/"
      - "The Meta Pixel will send button click and page metadata (such as data structured according to Opengraph or Schema.org formats)"
      - "above the init call"
      - "Cannot be fired multiple times on each page load"
      - "Cannot track standard or custom events triggered by UI interactions (e.g., a button click)"
      - "Subject to HTTP GET limits in sending custom data or long URLs"
  - url: https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor
    quotes:
      - "Meta Ads Data Advisor (formerly Meta Pixel Helper) is a free browser extension for Google Chrome and Microsoft Edge"
      - "basic Pixel detection and troubleshooting work while you are logged out"
      - "**Read and change all your data on all websites:**"
      - "Your ad blocker disabled, so the extension can detect Pixels and events on your website."
      - "Event parameters (`value`, `currency`, `content_name`, and others)."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
    quotes:
      - "Your Pixel &gt; Test Events"
      - "Your server events appear in the Test Events window once the request is sent."
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/BusinessExtension/etc/csp_whitelist.xml
    quotes:
      - "<policy id=\"img-src\">"
      - "<policy id=\"connect-src\">"
      - "<value id=\"facebook\" type=\"host\">www.facebook.com</value>"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/advanced-matching/
    quotes:
      - "To [automatically implement advanced matching]"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/
    quotes:
      - "and the Pixel uses first-party cookies, the Pixel automatically saves a unique identifier to an `_fbp` cookie"
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/gdpr/
    quotes:
      - "capture field values unless you include them as part of [Advanced Matching]"
  - url: https://sociallyin.com/blog/meta-attribution-changes/
    quotes:
      - "the setting is on by default for eligible Meta Pixels"
      - "It does not apply to people in the EU and UK."
      - "It connects an ad view to a later purchase using information the shopper already gave your brand"
      - "the Pixel is installed directly on the page, and the site has a way to collect customer email addresses or mobile numbers"
      - "Measurement starting November 12, 2026."
order: 2
---

To install the Meta Pixel, still often called the Facebook Pixel, create a dataset in Events Manager and put its base code inside `<head>` on every page.[^3] If your site builder or shop has a Meta setting, enter the dataset ID there instead and add no code.

## 1. Create the dataset

1. Open [Events Manager](https://business.facebook.com/events_manager) in the business portfolio that should own the data.
2. Click **Connect data**, choose **Web** and click **Connect**.
3. Enter a name, click **Create pixel** and copy the numeric ID.

These labels come from Webflow's guide,[^1] because Meta's help page cannot be read without a browser. Meta calls the result a dataset in some places and a pixel in others. Both the pixel and the [Conversions API](doc:meta-ads/setup/server-side) use the same ID.[^2]

If your shop or site platform has its own Meta integration, look at that first. Some send server events and handle deduplication too.

## 2. Add the base code

Use exactly one method.

### A. Your platform has a Meta or Facebook setting

Enter the dataset ID or connect the account there, and stop. Adding the code as well can send every event twice.

### B. A tag manager

Meta prefers the page itself but says the pixel works in most tag managers.[^3] Load the base code on all pages, before any event tags, and fire it once per page load.

### C. Code on the page

Paste this inside `<head>` on every page,[^3] replacing `PIXEL_ID` in both places. It is the base code from Meta's developer guide; we have not run it against a live dataset. Copying the code from Events Manager gives you the same thing with your ID filled in.

```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=PIXEL_ID&ev=PageView&noscript=1"/></noscript>
<!-- End Meta Pixel Code -->
```

The script defines a queue named `fbq`, loads `fbevents.js`, and sends a `PageView`. Leave the `PageView` line in, as Meta recommends:[^3] [custom conversions](doc:meta-ads/setup/track-events#custom-conversions) are built from the URLs it reports.[^4] The `<noscript>` image sends a page view from browsers with JavaScript off.

The head matters because the code runs sooner there, so fewer visitors leave before they are counted.[^3]

If you need consent first, add `fbq('consent', 'revoke')` above `init`. See [Consent](doc:meta-ads/setup/consent).

### Two pixels on one page

Call `fbq('init', ...)` once for each ID. From then on, `fbq('track', ...)` sends to every initialized pixel, and Meta warns that this can over-fire. To send an event to one only, use `fbq('trackSingle', 'PIXEL_ID', 'Purchase', {...})`.[^5]

## 3. Check it

1. Open your site with ad blockers off.
2. In Events Manager, open the dataset. If no `PageView` appears, wait a few minutes and refresh.[^3]
3. For detail, install **Meta Ads Data Advisor**, a free extension for Chrome and Edge that used to be called Meta Pixel Helper. It lists the events a page sent, with their parameters, and its basic checks work without logging in. Its permissions include reading and changing data on all websites,[^6] so consider a separate browser profile.

**Test events** in Events Manager ([[fact:meta-ads#test_events_path]]) shows events as they arrive,[^7] which helps later with the [Conversions API](doc:meta-ads/setup/server-side#test-then-go-live).

## Content Security Policy

Allow scripts from `https://connect.facebook.net`. Meta says the pixel loads two: `/en_US/fbevents.js` and a second under `/signals/config/` with your pixel ID in the path,[^5] so allowing only the first file is not enough. Meta does not list the other directives. Its own Magento extension also allows `www.facebook.com` in `img-src` and `connect-src`,[^8] which is where events go. The inline base code needs a nonce or hash. More under [CSP violations](doc:concepts/security/csp-violations).

## Settings that change what the pixel sends

| Setting | What it does |
|---|---|
| Automatic advanced matching | Lets the pixel send contact details typed into your forms, which it otherwise does not capture.[^11] Turned on in Events Manager.[^9] See [match quality](doc:meta-ads/setup/match-quality) |
| First-party cookies | Lets the pixel set `_fbp` on your domain.[^10] See [click IDs and cookies](doc:meta-ads/setup/click-ids) |
| Measure conversions on customer devices | Since November 12, 2026, matches ad views to purchases on the shopper's own device, using details they gave you. On by default if the pixel is installed directly on the page and the site collects emails or phone numbers. Not used for people in the EU and UK. Turn it off in the pixel's settings. This is the agency Sociallyin's account of Meta's help pages[^12] |
| Automatic configuration | Sends button clicks and page metadata. Turn it off in code with `fbq('set', 'autoConfig', false, 'PIXEL_ID')` above `init`[^5] |

## Image-only pixel

Meta still supports a pixel made of `<img>` tags pointing at `https://www.facebook.com/tr?id=PIXEL_ID&ev=EVENT_NAME`. It cannot fire on clicks or more than once per page load, and the data it can carry is limited by the length of a URL.[^5] Use it only where scripts are not allowed.

## Next

The base code records page views only. [Add events](doc:meta-ads/setup/track-events), then add the [Conversions API](doc:meta-ads/setup/server-side).

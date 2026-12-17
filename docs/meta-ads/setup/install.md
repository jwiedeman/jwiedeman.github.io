---
title: Install the Meta Pixel
summary: Create a dataset in Events Manager, put the pixel base code in the head of every page once, and confirm the PageView in Events Manager or with the Meta Ads Data Advisor extension.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/get-started/
  - https://developers.facebook.com/docs/meta-pixel/advanced/
  - https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
order: 2
---

## 1. Create the dataset

1. Open Events Manager from Ads Manager or Meta Business Suite, in the business portfolio that should own the data.
2. Connect a new data source, choose **Web**, and give it a name. Meta now calls this a dataset; older screens and most documentation still say pixel.
3. Copy the numeric ID. Both the pixel and the [Conversions API](doc:meta-ads/setup/server-side) use it.

Events Manager also offers partner integrations for common shop and site platforms. If yours is listed, it is usually better than pasting code, because many partners send server events and handle deduplication too.

## 2. Add the base code

Use exactly one method.

### A. Your platform has a Meta or Facebook setting

Enter the dataset ID or connect the account there, and stop. Adding the code as well sends every event twice.

### B. A tag manager

Meta says the pixel works in most tag managers. Load the base code on all pages, before any event tags, and fire it once per page load.

### C. Code on the page

Paste this immediately before `</head>` on every page, replacing `PIXEL_ID` in both places. This is Meta's published base code as its developer guide shows it; we have not run it against a live dataset. Copying the code from Events Manager gives you the same thing with your ID filled in.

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

The script defines a queue named `fbq`, loads `fbevents.js` from `connect.facebook.net`, and sends a `PageView`. Leave the `PageView` line in: [custom conversions](doc:meta-ads/setup/track-events#custom-conversions) are built from the URLs it reports. The `<noscript>` image sends a page view from browsers with JavaScript off and can do nothing else.

Placing it in the head matters. Code lower down runs later, and visitors who leave quickly are not counted.

If you need consent first, add `fbq('consent', 'revoke')` above `init`. See [Consent](doc:meta-ads/setup/consent).

### Two pixels on one page

Call `fbq('init', ...)` once for each ID. From then on, `fbq('track', ...)` sends to every initialized pixel. To send an event to one only, use `fbq('trackSingle', 'PIXEL_ID', 'Purchase', {...})`.

## 3. Check it

1. Open your site with ad blockers off.
2. In Events Manager, open the dataset. A `PageView` should appear within a few minutes; Meta says to wait and refresh if it does not.
3. For detail, install Meta's Chrome extension, **Meta Ads Data Advisor**. It lists each event the page sent, with its parameters and any formatting errors.

**Test events** in Events Manager ([[fact:meta-ads#test_events_path]]) shows browser and server events live, which is the easier place to check [deduplication](doc:meta-ads/setup/deduplication) later.

## Content Security Policy

Meta does not publish a CSP list that we could find. From the base code itself, the browser needs `https://connect.facebook.net` in `script-src` and `https://www.facebook.com` in `img-src` and `connect-src`, plus a nonce or hash for the inline script. Test in your own browser console; a blocked pixel fails silently.

## Settings that change what the pixel sends

In the dataset's **Settings** tab in Events Manager:

| Setting | What it does |
|---|---|
| Automatic advanced matching | Lets the pixel read email and phone fields from forms, hash them and send them. See [match quality](doc:meta-ads/setup/match-quality) |
| First-party cookies | Lets the pixel set `_fbp` and `_fbc` on your domain. Off means fewer matched events. See [click IDs and cookies](doc:meta-ads/setup/click-ids) |
| Automatic configuration | Sends button clicks and page metadata. Turn off in code with `fbq('set', 'autoConfig', false, 'PIXEL_ID')` before `init` |

## Image-only pixel

Meta still supports a pixel made of `<img>` tags pointing at `https://www.facebook.com/tr?id=PIXEL_ID&ev=EVENT_NAME`. It cannot fire on clicks, cannot run more than once per page, and is limited by URL length. Use it only where scripts are not allowed, such as some email or affiliate pages.

## Next

The base code records page views only. [Add events](doc:meta-ads/setup/track-events), then add the [Conversions API](doc:meta-ads/setup/server-side).

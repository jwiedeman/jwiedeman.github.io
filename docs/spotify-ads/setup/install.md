---
title: Install the Spotify Pixel
summary: Create a Spotify Pixel dataset under Events, paste the generated base code before </head> on every page (or in a GTM Custom HTML tag on All Pages), allow its domains in your CSP, and check Events within about 20 minutes.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/Creating-a-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/s/article/Install-and-Verify-the-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/HelpCenter/s/article/Sample-Pixel-Implementation-Guide-US
  - https://adshelp.spotify.com/s/article/Installing-the-Spotify-Pixel-with-Google-Tag-Manager-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-FAQs-US?language=en_US
  - https://help.adanalytics.spotify.com/migration/spotify-pixel-and-your-csp
order: 1
---

## 1. Create the dataset

1. In Spotify Ads Manager, open the menu at the top left and choose **Events**.
2. Click **Connect data source** and choose **Spotify Pixel**. Choose **Spotify Pixel and Conversions API** instead if you will also send server events, so the two are deduplicated.
3. Name the dataset and enter your site's domain, such as `www.example.com`.
4. Choose which ad accounts can use it. You can change this later.
5. Click **Create**, then pick the events and parameters you want. Ads Manager generates the code, and **Copy link** shares the instructions with a developer.

## 2. Add the base code

Paste the generated code just before `</head>` on every page. **Page View** is required; Spotify says to have it on at least three pages so it can confirm the pixel works, and more pages mean more visits it can link to ads.

The generated code looks like this:

```html
<script>
  (function(w, d){
    var id='spdt-capture', n='script';
    if (!d.getElementById(id)) {
      w.spdt = w.spdt || function() { (w.spdt.q = w.spdt.q || []).push(arguments); };
      var e = d.createElement(n); e.id = id; e.async = 1;
      e.src = 'https://pixel.byspotify.com/ping.min.js';
      var s = d.getElementsByTagName(n)[0];
      s.parentNode.insertBefore(e, s);
    }
    w.spdt('conf', { key: 'YOUR_PIXEL_KEY' });
    w.spdt('view');
  })(window, document);
</script>
```

From Spotify's sample guide, which it marks as beta and as an example only. Not run by us. Use the code from your own dataset.

If visitors in your markets must consent first, add the [consent call](doc:spotify-ads/setup/consent) before `conf`.

## Or use Google Tag Manager

Spotify does not offer a client-side gallery template for the pixel; use Custom HTML.

1. **Tags → New → Custom HTML**. Paste the complete Page View script from Ads Manager.
2. Trigger: **All Pages**. Save and publish.
3. For each other event, a separate Custom HTML tag with that event's script and its own trigger, such as the order confirmation page for Purchase.

Install the pixel in GTM **or** on the page, never both; double installation is a common cause of bad data.

## Content Security Policy

Spotify's FAQ lists:

```text
script-src 'unsafe-inline' https://pixel.byspotify.com;
connect-src https://pixels.spotify.com;
```

The older Spotify Ad Analytics help center names `https://evnt.byspotify.com` for `connect-src` instead. Until Spotify reconciles the two, allow both.

## 3. Check it

Events can take up to 20 minutes to appear.

1. In Ads Manager, open **Events** and select the dataset.
2. The **Event activity** graph shows whether anything arrives; the table shows each event type and when it was last received, over the last 24 hours or 14 days.
3. Compare the daily Page View count with your own analytics. A much lower number means pages without the pixel.

To check a page by hand, open the developer tools and search the page for `spdt`. That finds code on the page, not code loaded by a tag manager.

Next, [add conversion events](doc:spotify-ads/setup/track-events).

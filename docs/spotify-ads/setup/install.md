---
title: Install the Spotify Pixel
summary: 'Create a pixel in Ads Manager, put its base code on every page (directly or in a GTM Custom HTML tag), allow two Spotify domains in your CSP, and check for events after about 20 minutes.'
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'go to Events → Connect Data Source → Conversions API'
  - url: https://ads.spotify.com/en-US/news-and-insights/introducing-spotify-ads-manager/
    quotes:
      - 'meaning you can now create pixels and reports directly on the platform'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createPixelInBusiness
    quotes:
      - 'Create a new pixel.'
      - 'The URL you would like to track. Only HTTP and HTTPS schemes are allowed.'
  - url: https://help.adanalytics.spotify.com/claim-and-generate-the-spotify-pixel
    quotes:
      - 'We recommend the main Page View script be installed on at least 3 pages of your website, though best practice would be to have the pixel placed site-wide across the domain'
      - 'is required to start tracking activity on your website'
  - url: https://help.adanalytics.spotify.com/how-does-the-alias-id-event-work
    quotes:
      - 'e.src = ''https://pixel.byspotify.com/ping.min.js'';'
      - 'w.spdt(''conf'', { key: ''5a1c965e567a45f7832cc5ba7a37faf7'' });'
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 't.on("conf",n),t.on("CONF",n)'
      - 'experiment:null,autoView:!0'
      - 'l&&(h("pushState"),h("replaceState"))'
      - '{url:o,referrer:f(),trigger_source:"auto"}'
      - 'fetch("https://pixels.spotify.com/v1/ingest"'
      - '="https://pixels.spotify.com/v1/config"'
      - 'Pixel SDK loaded more than once; ignoring the duplicate.'
      - 'pixel already configured.'
  - url: https://help.adanalytics.spotify.com/installing-the-spotify-pixel-with-google-tag-manager
    quotes:
      - 'Select the ''Custom HTML'' tag type'
      - 'you will need to include the full event script before doing so'
      - 'Select the trigger to be “all page views”'
  - url: https://help.adanalytics.spotify.com/troubleshooting-your-spotify-pixel-implementation
    quotes:
      - 'ensure that you have your pixel either installed within the tag manager or directly onto the site, not both'
  - url: https://help.adanalytics.spotify.com/migration/spotify-pixel-and-your-csp
    quotes:
      - 'script-src ''unsafe-inline'' https://pixel.byspotify.com;'
      - 'connect-src https://evnt.byspotify.com;'
  - url: https://help.adanalytics.spotify.com/testing-pixel-events-1
    quotes:
      - 'It can take up to 20 minutes for results to be reflected.'
  - url: https://help.adanalytics.spotify.com/verify-the-spotify-pixel
    quotes:
      - 'if your website typically receives 10,000 visits per day, but your graph shows 5,000 per day, then the pixel may not have been installed site-wide'
  - url: https://help.adanalytics.spotify.com/add-a-spotify-pixel-to-ads-manager
    quotes:
      - 'If you’ve already created and installed a Spotify Pixel via Ad Analytics'
      - 'the Spotify team will need up to two (2) business days to process the request'
      - 'Paste your Ads Manager ad account number in the open field'
      - 'Pixel in Ad Studio tab'
  - url: https://help.adanalytics.spotify.com/migration/technical-pixel-docs
    quotes:
      - 'connect-src https://pixels.spotify.com;'
  - url: https://help.feature.fm/articles/47261775847181-How-to-Set-Up-the-Spotify-Pixel-and-Conversions-API
    quotes:
      - 'Navigate to Connect data source.'
      - 'Select Spotify Pixel and Conversions API.'
  - url: https://help.adanalytics.spotify.com/ads-manager-frequently-asked-questions
    quotes:
      - 'pixels from Ad Analytics can only be added to one unique Ads Manager ad account'
order: 1
---

## 1. Create the pixel

Pixels are created in Spotify Ads Manager.[^2] Data sources are connected under **[[fact:spotify-ads#events_path]]**. Spotify's developer guide gives that path for the Conversions API.[^1] A music marketing tool, Feature.fm, documents the same path with a combined choice, **Spotify Pixel and Conversions API**.[^14] You will need a name and your site's address.[^3] Developers can create one with `POST /businesses/{business_id}/pixels` in the Ads API.[^3]

If you already have a pixel from Spotify Ad Analytics, connect it instead of adding a second one. In Ad Analytics open **Manage**, click the pixel ID, open the **Pixel in Ad Studio** tab and paste your ad account number. Spotify allows up to two business days for the request.[^12] Such a pixel can be added to only one ad account.[^15]

## 2. Add the base code

Use the code generated for your own pixel and put it in the `<head>` of every page. The page view is required, and Spotify wants it on at least three pages, preferably the whole site.[^4] It looks like this:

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

This is the pattern Spotify publishes in its own help center.[^5] We have not run it.

If visitors must consent first, add the [consent call](doc:spotify-ads/setup/consent) before `conf`.

### Single-page apps

Do not add a `view` call to your router. After `conf`, the script watches `pushState`, `replaceState`, back and forward, and hash changes, and sends a page view each time the address changes. A call of your own would count each page twice. To send the views yourself, turn this off with `spdt('conf', { key: 'YOUR_PIXEL_KEY', autoView: false })`. We read this from the code of version 2.6.1; Spotify's readable help pages do not mention it.[^6]

## Or use Google Tag Manager

1. Add a new tag of type **Custom HTML**.
2. Paste the whole page view script, pixel key included.
3. Set the trigger to all page views. Save and publish.
4. For each other event, add a separate Custom HTML tag with that event's full script and its own trigger.[^7]

Install the pixel in the tag manager or on the page, never both.[^8] The script ignores a second copy of itself and a second `conf`, but the second `view` still counts.[^6]

## Content Security Policy

```text
script-src 'unsafe-inline' https://pixel.byspotify.com;
connect-src https://pixels.spotify.com;
```

The script sends events to `pixels.spotify.com` and reads the pixel's settings from there,[^6] and Spotify's technical page gives the same two lines.[^13] Another Spotify help page still names `https://evnt.byspotify.com` for `connect-src`,[^9] an address that does not appear in the current script. A policy copied from that page lets the pixel load but blocks every event. `'unsafe-inline'` is for the snippet itself; a nonce or hash is the safer way to allow it.

## 3. Check it

Events can take up to 20 minutes to show.[^10] To see one at once, open the browser's network panel and look for a request to `pixels.spotify.com/v1/ingest`.[^6]

Then compare a full day of page views with your own analytics. About half the expected number suggests the pixel is missing from part of the site.[^11]

Next, [add conversion events](doc:spotify-ads/setup/track-events).

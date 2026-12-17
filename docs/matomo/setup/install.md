---
title: Install
summary: Add your website in Matomo, copy the tracking code from Administration → Websites → Tracking Code, and put it on every page; your own visit should appear in the Visits Log within seconds.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tracking-javascript-guide
  - https://developer.matomo.org/guides/tagmanager/embedding
  - https://matomo.org/faq/general/faq_20904/
  - https://matomo.org/faq/how-to-install/set-up-a-tracker-proxy-on-your-domain/
  - https://matomo.org/start-free-analytics-trial/
  - https://wordpress.org/plugins/matomo/
order: 1
---

You need a Matomo to send data to first: either a Cloud account (a [[fact:matomo#cloud_trial]] trial at matomo.org) or your own server, covered in [self-hosting](doc:matomo/setup/self-host).

## 1. Add the website

1. Open [[fact:matomo#websites_path]] and click **Add a new website** (on a new install, the setup wizard does this for you).
2. Enter the name, every address the site uses (with and without `www`, and any other domains), the time zone and the currency. Tick **Ecommerce** if it is a shop.
3. Save. Note the **ID** column; that number is the site ID.

The time zone matters more than it looks. Reports are built per day in that zone, and changing it later does not rebuild past days.

## 2. Add the code

Use one of these, not two.

### A. Plain tracking code

Open [[fact:matomo#tracking_code_path]], choose the website and copy the JavaScript. Paste it in the `<head>` of every page, or just after the opening `<body>`. A self-hosted snippet looks like this, with your own address and site ID in place of the placeholders:

```html
<!-- Matomo -->
<script>
  var _paq = window._paq = window._paq || [];
  _paq.push(['trackPageView']);
  _paq.push(['enableLinkTracking']);
  (function() {
    var u="https://matomo.example.com/";
    _paq.push(['setTrackerUrl', u+'matomo.php']);
    _paq.push(['setSiteId', 'SITE_ID']);
    var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
    g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
  })();
</script>
<!-- End Matomo Code -->
```

On Cloud, copy the snippet from the same screen rather than adapting this one. It sends hits to `https://yourname.matomo.cloud/matomo.php` and loads `matomo.js` from Matomo's CDN.

Every option is a line pushed onto `_paq` before `trackPageView`, for example `_paq.push(['disableCookies'])`. Order matters: a setting pushed after `trackPageView` does not apply to that page view. The options on the Tracking Code screen (cross-domain, cookie domain, Do Not Track) only add such lines; changing the screen later does not change code already pasted on your site.

### B. Matomo Tag Manager

If you want to manage this and other tags without editing the site, add the Tag Manager container snippet instead and create a Matomo tag inside it. See [Tag Manager and the data layer](doc:matomo/setup/data-layer). Do not also paste the plain code, or every page view counts twice.

### C. A plugin or a builder field

The official **Matomo for WordPress** plugin installs a whole Matomo inside WordPress. Matomo itself recommends against it for high-traffic sites and multisite networks; if you already have Cloud or On-Premise, use its separate **Connect Matomo** plugin instead. Other platforms have community modules that ask for the Matomo address and site ID. Whatever you use, make sure only one of them sends page views.

## 3. Check it

1. Open your site in a browser with no ad blocker.
2. In Matomo, open **Visitors → Visits Log**. Your visit should be there within seconds, because the log reads raw data.
3. Dashboards and other reports may stay empty until [archiving](doc:matomo/setup/self-host#build-the-reports-on-a-schedule) runs. On Cloud this happens automatically.

If nothing arrives, open the browser's network panel and look for a request to `matomo.php`. No request means the tag is missing or blocked; a request with an error status means the server or site ID is wrong. [Common problems](doc:matomo/troubleshoot/common-problems) goes further.

## Content Security Policy

If your site sends a `Content-Security-Policy` header, the Matomo host must be allowed in `script-src` (to load `matomo.js`), and in `connect-src` and `img-src` (the tracker sends hits with `sendBeacon`, an XHR request or an image). The inline snippet also needs a nonce or hash, or you can move it into a file of your own. Matomo's [CSP FAQ](https://matomo.org/faq/general/faq_20904/) has examples.

## Ad blockers

Common block lists include `matomo.js` and `matomo.php`, so some visitors are never counted. Hosting the tracker on your own domain through a [tracker proxy](https://matomo.org/faq/how-to-install/set-up-a-tracker-proxy-on-your-domain/) reduces this. Decide first whether that is compatible with your privacy notice and the consent you ask for.

## Next

Add [events and goals](doc:matomo/setup/track-events), and decide how you handle [consent and cookies](doc:matomo/setup/consent) before you go live in Europe.

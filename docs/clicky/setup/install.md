---
title: Install
summary: Register the site to get its numeric site ID, paste one async script tag before the closing body tag of every page, and check that your domain and Referrer-Policy let the traffic through.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/faq/setup/tracking-code
  - https://clicky.com/help/faq/tracking/no-visitors
  - https://clicky.com/help/plugins
  - https://clicky.com/help/track-adblock-visitors
  - https://clicky.com/help/custom
order: 1
---

## 1. Register the site

Create an account and add your website. Every site has a numeric **site ID**, shown in its site preferences. Enter the domain carefully, plus any mirror domains: Clicky discards traffic from any other domain. Subdomains are accepted automatically.

## 2. Add the code

Paste this directly before `</body>` on every page, usually in a shared footer template:

```html
<script async data-id="SITE_ID" src="//static.getclicky.com/js"></script>
```

Replace `SITE_ID` with your number. With a tag manager, use a Custom HTML tag that builds the same script:

```html
<script>
(function () {
  var s = document.createElement('script');
  s.type = 'text/javascript';
  s.async = true;
  s.src = '//static.getclicky.com/js';
  s.setAttribute('data-id', SITE_ID);   // your numeric site ID
  (document.head || document.body).appendChild(s);
})();
</script>
```

Both are Clicky's published code; we have not run them. Plugins for WordPress and other platforms insert the code for you, and some add goals and logged-in user tracking.

## 3. Check it

Visit your site from a browser without an ad blocker, then open the site's dashboard or Spy. If nothing appears:

- **View source** and search for `getclicky` to confirm the code and the right ID. With a tag manager, filter the Network tab for `getclicky` instead.
- **A `Referrer-Policy` of `same-origin` or `no-referrer`** breaks Clicky's domain check. Use `origin-when-cross-origin`, or turn off domain validation under **Advanced** in site preferences. Cloudflare's "security headers" option sets the strict value.
- **A content security policy** must allow `clicky.com` and `*.getclicky.com` in `script-src`.

Your own visits are ignored automatically through a cookie set when you visit your Clicky homepage, so test in a private window.

## Single-page apps

Clicky counts navigation through `history.pushState()` as page views automatically, so most single-page apps need nothing extra. Navigation through `replaceState` is not counted; log such views with `clicky.log('/path', 'Title', 'pageview')`. If you already log page views yourself, set `clicky_custom.history_disable = 1` to avoid counting them twice. See [Track events](doc:clicky/setup/track-events).

## Tracking visitors with ad blockers

Clicky can generate a reverse-proxy configuration for Nginx, Caddy, Apache, `.htaccess` or PHP, so the script and beacons load from your own domain. Clicky says its own numbers rose almost 20% when it switched. The generated code is in the tracking code section of site preferences. Combine it with [consent](doc:clicky/setup/consent), not instead of it.

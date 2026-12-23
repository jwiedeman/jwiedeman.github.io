---
title: Install
summary: "Add the site by hand to get its numeric site ID, paste one async script tag before the closing body tag of every page, and check that your domain, Referrer-Policy and content security policy let the traffic through."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/setup/tracking-code
    quotes:
      - "Your site's numeric site ID is shown on your site preferences page"
      - "Paste directly before the closing </body> tag of every page."
      - "<script async data-id=\"SITE_ID\" src=\"//static.getclicky.com/js\"></script>"
      - "some tag managers want only the raw javascript, without the <script> tags"
      - "s.setAttribute('data-id', SITE_ID);"
      - "Some have additional features like goals and tracking logged-in users."
  - url: https://clicky.com/help/agents/install
    quotes:
      - "Site registration is intentionally human-only. There is no API endpoint for it."
      - "script-src must allow static.getclicky.com (and in.getclicky.com for the beacon, which loads via XHR/img)"
      - "Double tags double-count."
      - "SPA sites: the one-liner only counts the first page load."
  - url: https://clicky.com/help/faq/tips/different/domain-validation
    quotes:
      - "Sub-domains are automatically supported, but any other domains also being tracked (e.g. a mirror) must be entered in the \"additional domains\" field."
      - "If your site sets this header to \"same-origin\" or \"no-referrer\", then you need to either disable domain validation, or set a less restrictive value."
      - "We recommend setting it to \"origin-when-cross-origin\""
      - "You can disable domain validation in your site preferences, under the \"Advanced\" section, but this should only be done as a last resort."
      - "click \"Rules\", then \"Transform Rules\""
      - "Click the \"Managed Transforms\" tab, then at the bottom there will be an \"Add security headers\" option."
  - url: https://clicky.com/help/faq/tracking/no-visitors
    quotes:
      - "search for \"getclicky\" to verify the code and the correct site ID is in there"
      - "Any traffic that does not originate from these domains is discarded"
      - "script-src 'self' *.getclicky.com clicky.com"
      - "use your browser's network inspector (in F12 developer tools) and filter for \"getclicky\""
      - "we do not currently support the Trusted Types API"
  - url: https://clicky.com/help/faq/tips/different/your-traffic
    quotes:
      - "you'll need to use a different web browser or switch your browser to private/incognito mode"
  - url: https://clicky.com/help/custom
    quotes:
      - "If your site uses HTML5 history.pushState() navigation, Clicky automatically tracks these as normal page views."
      - "we do not track history.replaceState() automatically"
      - "if you have already added custom code to log page views to Clicky within your core methods that call history.pushState()"
  - url: https://clicky.com/help/track-adblock-visitors
    quotes:
      - "Nginx , Caddy , Apache , .htaccess , and plain old PHP"
      - "These dynamic guides are built into the tracking code page in your site preferences."
      - "our numbers increased by almost 20%"
  - url: https://clicky.com/blog/proxy-tracking-cookies-caching-xff
    quotes:
      - "XFF is trusted by default"
      - "Caddy requires \"trusted proxies\" to be configured for it to forward along an incoming XFF"
      - "PHP and Nginx proxy tracking methods will override the default cookie header, and only send service-related first party cookies to our tracking servers."
      - "You will need to reinstall a fresh copy of your website's backend proxy code to get these updates."
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "The clicky.log() function, used to capture javascript events, will work with any premium account."
      - "Other options are 'download', 'outbound', and 'pageview'."
order: 1
---

## 1. Register the site

Log in and add your website by hand; there is no API for it.[^2] Enter the domain carefully, because Clicky discards traffic from any domain it does not know.[^4] Subdomains are accepted automatically. Any other domain, such as a mirror, goes in the **additional domains** field.[^3]

The numeric **site ID** is on the site preferences page.[^1]

## 2. Add the code

Paste this directly before `</body>` on every page, usually in a shared footer template:[^1]

```html
<script async data-id="SITE_ID" src="//static.getclicky.com/js"></script>
```

Replace `SITE_ID` with your number. In a tag manager, use a Custom HTML tag that builds the same script. Some tag managers want only the JavaScript, without the `<script>` tags.[^1]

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

Both are Clicky's published code; we have not run them. Plugins for WordPress and other platforms insert the code for you, and some add goals or tracking of logged-in users.[^1] Use one method only, because two copies count everything twice.[^2]

## 3. Check it

Open your site in a private window with no ad blocker, since Clicky ignores your own visits in the browser where you log in.[^5] Then look at the site's dashboard. If nothing appears:

- **View source** and search for `getclicky` to confirm the code and the right ID. With a tag manager, filter the browser's Network tab for `getclicky` instead.[^4]
- **A `Referrer-Policy` of `same-origin` or `no-referrer`** breaks the domain check. Use `origin-when-cross-origin`. On Cloudflare, the usual cause is **Rules → Transform Rules → Managed Transforms → Add security headers**. Turning off domain validation under **Advanced** in site preferences also works, but it is a last resort.[^3]
- **A content security policy** must allow `*.getclicky.com` and `clicky.com` in `script-src`.[^4] The data itself goes to `in.getclicky.com` as an XHR or image request,[^2] so if your policy sets `connect-src` and `img-src`, allow that host there too. Clicky does not support Trusted Types.[^4]

## Single-page apps

Clicky's tracking documentation says that navigation through `history.pushState()` is counted as page views automatically, and `replaceState()` is not.[^6] Its newer installation guide for AI agents contradicts this and says the tag counts only the first load.[^2] We have not tested it, so click through a few screens and check the count before adding code.

If your router uses `replaceState()`, log those views with `clicky.log('/path', 'Title', 'pageview')`, which needs a paid plan.[^9] If you already log page views yourself, set `clicky_custom.history_disable = 1` so that they are not counted twice.[^6] See [Track events](doc:clicky/setup/track-events).

## Track visitors with ad blockers

The tracking code page in site preferences generates a reverse-proxy configuration for Nginx, Caddy, Apache, `.htaccess` or PHP, so the script and its beacons load from your own domain. Clicky says its own numbers rose almost 20% when it switched.[^7]

Three things to check after installing it:[^8]

- **Visitor IP addresses.** The generated code trusts the `X-Forwarded-For` header, which a client can fake. The exception is Caddy, which forwards it only when trusted proxies are configured. If your server already works out the real address, turn the header off in the proxy code.
- **Your own cookies.** The browser sends your site's cookies to the proxy. The Nginx and PHP versions filter them out before forwarding; when Clicky announced this in January 2024, the Apache and Caddy versions did not.
- **Age.** The code lives on your server, so Clicky cannot update it. Code generated before January 2024 lacks these fixes.

Someone who blocks trackers has made a choice, so set up [consent](doc:clicky/setup/consent) before you use this.

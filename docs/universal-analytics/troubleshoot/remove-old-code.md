---
title: Find and remove old code
summary: Check first whether GA4 is being fed through the old tag. Then install GA4 directly, remove the Universal Analytics code, and repair links and forms that relied on it.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "your settings will be saved on July 1st, 2024. This snapshot of your settings will continue to be used to send data to your GA4 property"
      - "we'll automatically continue to use your Universal Analytics tagging for your Google Analytics 4 property, however only if your UA tags are still on your website"
      - "Legacy UA tags with connected site tags could lead to inconsistent data reports and could prevent access to Google tag features like enhanced measurement events"
      - "install the Google tag directly on your site or use Google Tag Manager"
  - url: https://support.google.com/analytics/answer/11091026
    quotes:
      - "This option uses a feature called connected site tags"
      - "your site will send events to both your UA and GA4 properties"
  - url: https://support.google.com/tagmanager/answer/6107124
    quotes:
      - "Click Tag Configuration and choose Universal Analytics."
  - url: https://support.google.com/tagmanager/answer/9207621
    quotes:
      - "Click Variable Configuration and select Google Analytics Settings"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "S(\"hitCallback\")"
      - "\"ga-disable-\""
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "a(\"_link\",U.prototype.link,101)"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "function urchinTracker(page)"
      - "Copyright 2007 Google, All Rights Reserved."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "_ga 2 years Used to distinguish users."
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "google-analytics.com"
  - url: https://support.google.com/analytics/answer/12326985
    quotes:
      - "Examples of tag IDs include GT-XXXXXXXXX, G-XXXXXXXXX, and AW-XXXXXXXXX. A single Google tag can have multiple tag IDs."
order: 1
---
On 23 December 2026 Google still served `urchin.js`, `ga.js` and `analytics.js`.[^5][^6][^7] A week earlier, when we last tried, its servers still answered the requests with `200`. So old code causes no visible error. It downloads a script, sets cookies and sends visitor data to Google for nothing.

Remove it, in this order.

## 1. Find it

**In the browser.** We tested this snippet on made-up page data, not on a live old site. Open the site in a private window, accept cookies, and paste this into the console:

```javascript
({
  globals: ['urchinTracker', '_gat', '_gaq', 'ga'].filter(function (n) { return typeof window[n] !== 'undefined'; }),
  cookies: document.cookie.match(/(__utm[a-z]+|_gid|_gat[^=;]*|_dc_gtm_[^=;]*)(?==)/g),
  requests: performance.getEntriesByType('resource').map(function (r) { return r.name; }).filter(function (u) {
    return /\/(urchin|ga|dc|analytics)\.js|__utm\.gif|\/(j\/|r\/)?collect\?|[?&](id|tid)=(UA|G)-/.test(u);
  })
})
```

Repeat it on a product page, the checkout and a landing page. Old tags often survive in one template.

**In the code.**

```bash
grep -rnEI --exclude-dir=node_modules --exclude-dir=.git \
  "UA-[0-9]{4,}-[0-9]+|google-analytics\.com/(urchin|ga|analytics)\.js|doubleclick\.net/dc\.js|urchinTracker|_gaq|_gat\b|pageTracker|\bga\( *['\"]|google-analytics\.com/(collect|batch)|__utm[a-z]" .
```

**Elsewhere.** Look in the tag manager for tags of type **Universal Analytics**[^3] and variables of type **Google Analytics Settings**[^4]; in the site builder's Google Analytics field; in plugins and themes; in shop, booking and email tools that ask for an analytics ID; and in [server jobs](doc:universal-analytics/setup/measurement-protocol).

Which code you have found is in [Tracking code](doc:universal-analytics/setup/tracking-code).

## 2. Check whether GA4 depends on it

Google offered **connected site tags**, which let an old `UA-` tag also send data to a GA4 property.[^2] Google says it saved those settings in July 2024 and keeps using them while the old tag is on the site.[^1] **Delete the old tag and GA4 stops too.**

You probably have this if GA4 receives data and no `G-` ID appears in the page source or the tag manager. Rule out a `GT-` or `AW-` ID first, because one Google tag can have several IDs.[^10] In the results above, look for a `G-` request on a page where the only ID in the code is `UA-`.

Google's advice is to replace it with a proper tag, because connected tags can miss features such as enhanced measurement.[^1]

## 3. Install GA4 directly

[Install the tag](doc:google-analytics/setup/install) and remove the old one in the same release. Events sent with the old gtag.js can reach both properties,[^2] so running both at once can count things twice, and leaving a gap loses data.

Then check Realtime in GA4, and compare the next full day with the same weekday before.

## 4. Links and forms that depend on it

This is where removal breaks sites. Search for these before you delete the tag:

| Pattern | What happens without the script | Fix |
|---|---|---|
| `onclick="ga(...)"`, `onclick="pageTracker..."` | An error. Any code after it in the same handler does not run, including validation and `return false` | Delete the call |
| `hitCallback: function() { document.location = ... }`[^5] | The page does not change, if the handler canceled the click first | Go to the address directly |
| `_gaq.push(['_link', url]); return false;`[^6] | Dead link, if `_gaq` is still defined somewhere. Otherwise an error, and the browser follows the plain `href` | Use an ordinary link |
| `ga(function(tracker) { ... })` | The code inside never runs. Often fills a hidden form field with the client ID | Read it with [`gtag('get', ...)`](doc:google-analytics/reference/tag-settings), or drop the field |
| Server code that reads `__utmz` | Empty source on new leads | See [Cookies](doc:universal-analytics/reference/cookies#urchinjs-and-gajs) |

If you cannot fix every page at once, put this where the old tag was. It swallows old calls, runs their callbacks and lets `_link` work. We ran it in Node with sample calls, not in every browser:

```html
<script>
window.ga = window.ga || function () {
  for (var i = 0; i < arguments.length; i++) {
    var a = arguments[i];
    if (a && typeof a.hitCallback === 'function') setTimeout(a.hitCallback, 0);
  }
};
window._gaq = window._gaq || [];
window._gaq.push = function () {
  for (var i = 0; i < arguments.length; i++) {
    var c = arguments[i];
    if (typeof c !== 'function' && /(^|\.)_link$/.test(c[0])) location.href = c[1];
  }
};
</script>
```

It is a stopgap. It does not cover `pageTracker`, plugins, or functions passed to `ga()`. Do not use it on a page that still loads the old scripts.

## 5. Remove the rest

1. Tag manager: pause the Universal Analytics tags, publish, watch for a day, then delete the tags, their triggers and the settings variable.
2. Data layer: if nothing else reads the [old ecommerce format](doc:universal-analytics/setup/ecommerce#in-the-tag-manager-data-layer), stop sending it. Check advertising tags first.
3. gtag.js: delete the `gtag('config', 'UA-...')` line. If the script's own address contains the `UA-` ID, change it to the `G-` ID.
4. Plugins: clear the old ID and turn off the plugin if it did nothing else.
5. Consent banner, cookie policy, content security policy: remove the old names. Keep `_ga` and `google-analytics.com`, which GA4 needs.[^8][^9]

## 6. Check again

Run the console test in a new private window. `globals` should be empty, or show only the names the stopgap defines. `cookies` should be `null`, and every ID in `requests` should begin with `G-`. Then click through the checkout and submit each form.

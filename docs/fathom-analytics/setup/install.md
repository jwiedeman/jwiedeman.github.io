---
title: Install
summary: Add a site in Fathom to get its Site ID, put one deferred script tag with data-site in the head of every page, and look for your own visit in the dashboard's Realtime count.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/script/embed
    quotes:
      - "Click Settings which will take you to the Sites page."
      - "To create a new site, click Add site, give it a name, and click Create. Your embed code will appear, so copy it and paste it into the <head> section of your site."
      - "The Site ID column shows its code."
  - url: https://usefathom.com/docs/script/script-advanced
    quotes:
      - "By default, our script is deferred, meaning our script loads once your HTML has finished loading."
      - "You can also swap out defer with async or just load it without either, but we don't advise this."
      - "By default, we collect a page view every time a visitor to your website loads a page with our script on it. If you don't want that functionality, you can turn it off by using data-auto=\"false\""
      - "If there's a canonical URL in place, we use it instead of the current URL."
      - "then update your code to include data-honor-dnt=\"true\""
      - "This code checks if the History API is available, and if it's not, it falls back to listening to hash changes"
      - "data-spa=\"hash\""
      - "data-spa=\"history\""
  - url: https://usefathom.com/docs/script/script-advanced
    quotes:
      - "when using this method, the canonical will not be used, as this becomes the source of truth"
      - "If you send just the referrer, the URL will be established using the default method (canonical or current URL)."
  - url: https://usefathom.com/docs/start/install
    quotes:
      - "visiting your website and seeing if your visit shows up in the \"Realtime\" count at the top of your dashboard"
  - url: https://cdn.usefathom.com/script.js
    quotes:
      - 'img.src=trackerUrl+encodeParameters(params)'
      - 'navigator.sendBeacon(trackerUrl+encodeParameters(params))'
      - 'trackerUrl="https://"+scriptUrl.hostname+"/"'
      - 'pushState=history.pushState,history.pushState=function(){var ret=pushState.apply(history,arguments)'
      - 'window.addEventListener("locationchangefathom",trackPageview)'
  - url: https://usefathom.com/docs/script/eu-isolation
    quotes:
      - "If you need to use Extreme EU Isolation, where all global traffic is routed through the EU, please use https://cdn-eu.usefathom.com/script.js instead."
  - url: https://usefathom.com/docs/integrations/wordpress
    quotes:
      - "Following the above steps will automatically place the Fathom script into the header of every page on your WordPress site."
      - "To prevent Fathom from collecting visit data for logged-in WordPress users, check the boxes for the user roles you want to exclude."
      - "To exclude our script from any of the above scenarios, add cdn.usefathom.com/script.js to the exclusions."
      - "WP Rocket SiteGround Optimizer Hummingbird W3 Total Cache WP Optimize"
      - "your dashboard has to be shared with legacy sharing, set to Passworded or Public"
  - url: https://usefathom.com/docs/integrations/gtm
    quotes:
      - "you need to use a Custom HTML tag that programmatically creates and injects the Fathom script into the page"
      - "script.dataset.site = 'YOUR-SITE-ID';"
      - "so you can't just paste the standard Fathom embed code"
  - url: https://usefathom.com/docs/troubleshooting/not-working
    quotes:
      - "Does your site use a CSP (Content Security Policy)? If so, add our script to the allowed domains."
      - "WPRocket and SiteGround Optimizer, for example, break our script until you add it to their exclusion list."
order: 1
---

## 1. Add the site

In Fathom, open **Settings**, which lands on the Sites page. Click **Add site**, name it and click **Create**. The script tag appears with your Site ID in it; the ID is also in the Sites list.[^1]

## 2. Add the script

Put it in the `<head>` of every page:[^1]

```html
<script src="https://cdn.usefathom.com/script.js" data-site="ABCDEFG" defer></script>
```

`defer` makes it wait until the HTML has loaded. Fathom advises against replacing it with `async`.[^2]

**On WordPress,** Fathom's plugin adds the tag and can leave out logged-in users by role. The reports also appear in the WordPress admin, but only if you turn on [legacy sharing](doc:fathom-analytics/admin/roles#access-without-a-login) for the site.[^7]

**In Google Tag Manager,** Fathom says you cannot paste the plain tag. Fathom's guide has a Custom HTML tag that builds the script element and sets `script.dataset.site`.[^8]

## 3. Check it

Visit the site in a browser with no blocker. Your visit should appear in the **Realtime** count at the top of the dashboard.[^4] If it does not, go to [no visits at all](doc:fathom-analytics/troubleshoot/common-problems#no-visits-at-all).

Do not stop at the home page. Open a second page and check that it appears under its own address, because a wrong canonical tag sends every view to one row.

## Script options

These are attributes on the same tag:[^2]

| Attribute | Effect | Without it |
|---|---|---|
| `data-canonical="false"` | Records the address in the browser | Records the page's [canonical URL](doc:concepts/seo/canonical-issues), if it has one |
| `data-spa="auto"` | Counts route changes in a single-page app. `history` and `hash` force one method | Counts the first load only |
| `data-auto="false"` | Sends no page view until your code calls `fathom.trackPageview()` | Sends one on every load |
| `data-honor-dnt="true"` | Skips browsers that send Do Not Track | Counts them |

With `data-spa`, the script sends a view on every `history.pushState` call.[^5] An app that writes filters or tabs into the address that way gets a view for each click. If yours does, set `data-auto="false"`, leave out `data-spa`, and send views from the router.

A manual view can carry its own address and referrer. If you give a `url`, the canonical is ignored; if you give only a `referrer`, the address is worked out as usual.[^3]

```js
fathom.trackPageview({ url: 'https://example.com/about', referrer: 'https://partner.example/link' });
```

## Process every visitor in the EU

By default only [European visitors](doc:fathom-analytics#data-location) are processed in the EU. To send everyone that way, load `https://cdn-eu.usefathom.com/script.js` instead.[^6]

## Content Security Policy

Fathom's help says only to allow the script.[^9] Its code shows more: page views go out as an image, and events and time-on-page pings go out through `sendBeacon`, all to the host the script came from.[^5] If your policy also restricts images and connections, allowing only the script records nothing. Add the host to three directives:

```text
script-src  https://cdn.usefathom.com
img-src     https://cdn.usefathom.com
connect-src https://cdn.usefathom.com
```

Use `cdn-eu.usefathom.com` if you load the script from there. We read this from the script and did not test it on a live site, so [check the console](doc:concepts/security/csp-violations#which-directive-blocked-the-tag) after you deploy.

## Keep optimizers away from it

Do not host the file yourself or let a plugin merge it with other scripts. It sends data to whatever host it was loaded from,[^5] so a copy on your own domain reports to your own server and Fathom gets nothing.

Exclude `cdn.usefathom.com/script.js` from caching, minifying and combining. Fathom's WordPress guide says this is automatic in WP Rocket, SiteGround Optimizer, Hummingbird, W3 Total Cache and WP Optimize.[^7] Check it anyway, because Fathom's troubleshooting page says two of them break the script until you exclude it.[^9]

Next, [track events](doc:fathom-analytics/setup/track-events).

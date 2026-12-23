---
title: Install
summary: Put the latest.js script on every page and add your hostname in the dashboard. There is no site ID, so a hostname that does not match is the usual reason for missing data.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/script
    quotes:
      - "Include these two lines on every page at the end of your <body> (or anywhere else)"
      - "If you want to capture data from these visitors, consider adding our noscript tag. Be aware that this may also increase traffic from bots"
      - "We automatically trigger pageviews in Single Page Apps (SPA’s) like React, Vue, and Angular."
      - "We drop data from some shared preview and proxy domains, like *.vercel.app, *.lovable.app, and *.translate.goog, unless that exact hostname is added to your dashboard."
      - "Settings in this object take precedence over data- attributes."
      - "Define it before the script loads."
      - "To test the script on localhost or a preview URL, set data-hostname to the hostname of your website."
  - url: https://docs.simpleanalytics.com/explained/domain-privacy
    quotes:
      - "Our embed script automatically detects the website name from the URL"
      - "Domain verification is unnecessary."
      - "We store a hash of any deleted website and check new additions against this list. If there’s a match, we’ll require domain verification."
  - url: https://docs.simpleanalytics.com/install.md
    quotes:
      - "find the `simple.gif` request"
      - "Thanks for sending this page view!"
      - "Website not registered in Simple Analytics, dropping request"
      - "IP in excluded IP list for website"
      - "Without it, we lock the dashboard data and API of the website after 14 days."
      - "With a custom domain, allow that domain instead of both. The Free plan badge also needs `img-src https://simpleanalyticsbadges.com`."
      - "With `'strict-dynamic'`, hosts are ignored, so give the script tag the policy's nonce instead"
      - "script-src https://scripts.simpleanalyticscdn.com;"
      - "connect-src https://queue.simpleanalyticscdn.com;"
      - "img-src https://queue.simpleanalyticscdn.com;"
      - "add `data-mode=\"hash\"`"
  - url: https://docs.simpleanalytics.com/overwrite-domain-name
    quotes:
      - "We don’t recommend adding it, because it’s mostly collecting data from robots."
  - url: https://docs.simpleanalytics.com/dnt
    quotes:
      - "by default we do not collect visits from devices that have Do Not Track enabled"
  - url: https://docs.simpleanalytics.com/allow-params
    quotes:
      - "We don’t store the values of the other query parameters."
      - "By default, we collect all UTM parameters (with and without the utm_ prefix) and the ref"
  - url: https://docs.simpleanalytics.com/ignore-pages
    quotes:
      - "If you use /search/ it will only ignore that page and still collect /search/1 and /search/2."
  - url: https://docs.simpleanalytics.com/light
    quotes:
      - "Because light.js doesn’t support events, it doesn’t define the sa_event function and doesn’t send events"
      - "It doesn’t detect reloads and back or forward navigation, so those can count as unique visits."
order: 1
---

## Add the script

Put this on every page, at the end of `<body>` or anywhere else:[^1]

```html
<script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

It counts page changes in single-page apps by itself.[^1] For routes that live after a `#`, add `data-mode="hash"`.[^3]

The docs also offer a `<noscript>` image for visitors without JavaScript.[^1] Leave it out: another page of the same docs advises against it, because most of what it collects comes from robots.[^4]

## Add the hostname

The script carries no site ID. It reads the hostname from the address of the page, and you do not have to verify the domain unless it was deleted from Simple Analytics before.[^2] The website in your dashboard must therefore have the hostname your visitors see.

On localhost or a preview address, set the real one yourself:[^1]

```html
<script async data-hostname="example.com" src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

Those test visits then count for the live website. Without the attribute, data from shared domains such as `*.vercel.app` and `*.translate.goog` is dropped, unless you added that exact hostname to the dashboard.[^1]

## Check it

Open the page, find the `simple.gif` request in the Network tab of DevTools and read its `simple-analytics-feedback` response header:[^3]

| Header says | Meaning |
|---|---|
| `Thanks for sending this page view!` | It works |
| `Website not registered in Simple Analytics, dropping request` | The hostname sent is not in your account |
| `IP in excluded IP list for website` | Your own IP address is excluded |

If there is no such request, go to [common problems](doc:simple-analytics/troubleshoot/common-problems#no-request-is-sent).

On the free plan, add the badge as well. Without it, the website's dashboard is locked after 14 days.[^3]

## Content Security Policy

Add these hosts to the directives you already have. If the policy uses `'strict-dynamic'`, hosts are ignored and the script tag needs the nonce instead. If you load the script from a custom domain, allow that domain in place of both. The free plan's badge needs `simpleanalyticsbadges.com` in `img-src`.[^3]

```
script-src https://scripts.simpleanalyticscdn.com;
connect-src https://queue.simpleanalyticscdn.com;
img-src https://queue.simpleanalyticscdn.com;
```

## Settings worth deciding on

Settings go on the script tag, or in a `window.sa_settings` object defined before the script. If you use both, the object wins.[^1]

| Attribute | Why you might want it |
|---|---|
| `data-collect-dnt="true"` | Browsers that send Do Not Track are not counted by default.[^5] See [privacy and consent](doc:simple-analytics/setup/consent#do-not-track) |
| `data-allow-params="product-id"` | Only UTM parameters, their short forms and `ref` keep their values. Name any other you need[^6] |
| `data-ignore-pages="/search/*"` | Skip pages. Without the `*`, only the page `/search/` itself is skipped[^7] |
| `data-non-unique-hostnames` | Stops a return from a payment page [counting as a new visitor](doc:simple-analytics/setup/cross-domain#stop-counting-a-move-between-your-domains-as-a-new-visitor) |

There is a smaller `light.js`. It sends no events, and it can count reloads and the back button as new visitors,[^8] so the few kilobytes saved cost you accuracy.

To keep ad blockers from hiding visits, serve the script [from your own domain](doc:simple-analytics/setup/server-side#proxy-or-custom-domain).

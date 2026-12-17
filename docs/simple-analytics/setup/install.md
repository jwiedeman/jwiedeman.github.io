---
title: Install
summary: Add your website in the dashboard, then put the latest.js script (no site ID; it reports by hostname) on every page; set data-hostname to test on localhost or preview domains.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/script
  - https://docs.simpleanalytics.com/overwrite-domain-name
  - https://docs.simpleanalytics.com/dnt
  - https://docs.simpleanalytics.com/without-javascript
  - https://docs.simpleanalytics.com/non-unique-hostnames
order: 1
---

## 1. Add the website

Sign up (a [[fact:simple-analytics#trial]] trial; there is also a free plan) and add your website's hostname in the dashboard. The script has no site ID: data is assigned by the hostname of the page, so the hostname you enter must match.

## 2. Add the script

Put it on every page, at the end of `<body>` or anywhere in the page:

```html
<!-- Simple Analytics -->
<script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
```

The `noscript` image counts visitors without JavaScript, with less detail. Single-page apps are handled automatically, including hash navigation.

## 3. Check it

The dashboard's setup wizard tests whether the script is installed. Data from shared preview and proxy domains such as `*.vercel.app` and `*.translate.goog` is dropped unless that exact hostname is in your dashboard.

## Settings

Settings go on the script tag as `data-` attributes, or in a `window.sa_settings` object defined before the script, which takes precedence.

| Attribute | Effect |
|---|---|
| `data-hostname="example.com"` | Count the page under this hostname. Use it on localhost, preview URLs or mirror domains |
| `data-collect-dnt="true"` | Also count visitors whose browser sends Do Not Track. **By default they are not counted** |
| `data-ignore-pages="/search/*,/account/*"` | Skip these paths |
| `data-mode="hash"` | Count `#/routes` as pages |
| `data-allow-params` | Keep the named query parameters (most are dropped) |

The Do Not Track default is unusual and worth deciding on deliberately: it lowers your counts by the share of visitors who still send DNT.

## Payment providers and other non-unique hostnames

Because "visitors" are page views from another hostname, a customer returning from a payment page is counted again. List such hostnames in a `data-non-unique-hostnames="checkout.stripe.com"` attribute on the script tag.

## Ad blockers

Some blockers block `simpleanalyticscdn.com`. A custom domain or a proxy serves the script from your own domain; see [server-side](doc:simple-analytics/setup/server-side#proxy-or-custom-domain).

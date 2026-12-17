---
title: Install
summary: Create a dashboard for your exact hostname, then paste the pa.js snippet with your identification code into the head of every page; Pirsch only accepts hits for that hostname.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/get-started/frontend-integration
  - https://docs.pirsch.io/get-started/troubleshooting
  - https://docs.pirsch.io/advanced/domains-rollup
  - https://docs.pirsch.io/billing
order: 1
---

## 1. Create the dashboard

Sign up (a [[fact:pirsch#trial]] trial). In the dashboard, click the plus icon, enter your site's hostname (for example `example.com`), choose a subdomain for the dashboard and a time zone, and click **Create Dashboard**.

The hostname is strict. A dashboard for `example.com` refuses page views from `sub.example.com`; add the other host as an additional domain or create another dashboard. See [several domains](doc:pirsch/setup/cross-domain).

## 2. Add the snippet

Open your preferred integration in the dashboard and copy the snippet into the `<head>` of every page. It looks like this, with your own identification code:

```html
<script defer src="https://api.pirsch.io/pa.js"
    id="pianjs"
    data-code="YOUR_IDENTIFICATION_CODE"></script>
```

The script records page views, follows URL changes in single-page apps, and tracks outbound link clicks and file downloads. If you add the script dynamically, call its init function yourself.

If you would rather not load JavaScript at all, use the [server-side integration](doc:pirsch/setup/server-side) instead of the snippet.

## 3. Check it

Visit your site and watch the dashboard. Pirsch's troubleshooting guide covers checking that the right script is installed and that requests are not blocked. Testing from a VPN or proxy may not work, because data-center IPs are filtered as bots.

## Script options

| Attribute | Effect |
|---|---|
| `data-exclude="\/admin\/.*"` | Regular expressions for pages to ignore |
| `data-include` | Regular expressions for the only pages to track |
| `data-disable-query` | Drop all query parameters, including UTM tags |
| `data-disable-referrer`, `data-disable-resolution` | Drop the referrer or screen size |
| `data-disable-history` | Do not count URL changes as page views |
| `data-disable-page-views` | No page views (events only) |
| `data-disable-outbound-links`, `data-disable-downloads` | Turn off those automatic events |
| `data-enable-sessions` | Keep sessions alive for long single pages; each extension costs a tenth of a page view |
| `data-path-prefix`, `data-path-suffix`, `data-title-prefix`, `data-title-suffix` | Change recorded paths or titles |
| `data-domain` | Also send to other dashboards (rollups) |

Escape special characters in the regular expressions and watch the browser console for errors after changing them.

## Client hints

Chromium browsers send less in the user agent than before. Forwarding client hints, which Pirsch documents separately, improves browser and device detection.

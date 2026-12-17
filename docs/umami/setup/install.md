---
title: Install
summary: Add a website in Umami, copy its tracking code (a deferred script.js with data-website-id) into the head of every page, and check that requests reach your Umami in the browser's network tab.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/add-a-website
  - https://umami.is/docs/collect-data
  - https://umami.is/docs/tracker-configuration
  - https://umami.is/docs/bypass-ad-blockers
  - https://umami.is/docs/exclude-my-own-visits
order: 1
---

You need an Umami to send to: a Cloud account (sign up free at cloud.umami.is) or [your own instance](doc:umami/setup/self-host).

## 1. Add the website

Click **Websites** in the sidebar, then **Add website**, enter a name and the domain, and save. The domain is also used to hide your own site from the referrer list. Umami gives the website an ID that looks like a UUID.

## 2. Add the tracking code

Click **Edit** on the website and copy the code under **Tracking code**. It has this shape, with your own host and website ID:

```html
<script defer src="https://cloud.umami.is/script.js" data-website-id="00000000-0000-0000-0000-000000000000"></script>
```

Self-hosted instances serve the script from their own address, for example `https://analytics.example.com/script.js`. Paste it in the `<head>` of every page. In Next.js, use the `next/script` component rather than a plain tag. Single-page apps need nothing extra: route changes are tracked automatically.

## 3. Check it

Visit the site and open the dashboard; data appears straight away. If it does not, open the browser's developer tools, look in the Network tab for the request to your Umami host, and check the script loaded without errors.

## Settings on the script tag

| Attribute | Effect |
|---|---|
| `data-host-url` | Send data to a different host than the one serving the script |
| `data-domains="example.com,www.example.com"` | Only run on these hostnames, so staging and localhost are not counted |
| `data-auto-pageview="false"` | Stop automatic page views, keep everything else; send them with `umami.track()` |
| `data-auto-track="false"` | Turn off the tracker's automatic behavior entirely |
| `data-exclude-search="true"`, `data-exclude-hash="true"` | Drop the query string or hash from recorded URLs |
| `data-do-not-track="true"` | Respect the browser's Do Not Track signal |
| `data-tag` | Label all events, for example for an A/B variant |
| `data-distinct-id` | Your user ID for a logged-in visitor |
| `data-performance="true"`, `data-errors="true"` | Collect Core Web Vitals, or uncaught JavaScript errors |
| `data-before-send` | Name of a function that can change or cancel each payload |

The same settings can be given as a `window.umamiConfig` object.

## Exclude yourself

In the browser console on your site, run `localStorage.setItem('umami.disabled', 1)`. It applies per website, so repeat it on each. Self-hosters can also list addresses in `IGNORE_IP`.

## Ad blockers

Some block lists include `script.js` on known analytics hosts. On a self-hosted instance, rename the script with `TRACKER_SCRIPT_NAME` and the collection route with `COLLECT_API_ENDPOINT`, or serve Umami from your own domain.

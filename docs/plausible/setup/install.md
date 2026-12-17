---
title: Install
summary: Add your domain at plausible.io, copy the site's own snippet (a pa-XXXXX.js script plus a short init line) into the head of every page, and check the realtime view; options are switched on in site settings, not in the code.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs/plausible-script
  - https://plausible.io/docs/script-update-guide
  - https://plausible.io/docs/script-extensions
  - https://plausible.io/docs/troubleshoot-integration
  - https://plausible.io/docs/subdomain-hostname-filter
  - https://plausible.io/docs/npm-package
  - https://plausible.io/docs/general
order: 1
---

## 1. Add the site

Register at plausible.io (a [[fact:plausible#trial]] trial) and add your domain, for example `example.com`, without `https://` or `www`. The domain is the site's name in Plausible; the snippet still works on subdomains, which are recorded under the same site. The **Reporting timezone** under **Site settings → General** sets where each day starts in reports.

## 2. Add the snippet

Plausible shows the snippet right after you add the site. Later you find it at [[fact:plausible#snippet_path]]. Since October 2025 every site has its own snippet of this shape, with your own script address in place of the placeholder:

```html
<script async src="https://plausible.io/js/pa-XXXXX.js"></script>
<script>
  window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
  plausible.init()
</script>
```

Paste it inside `<head>` on every page, usually once in a shared layout. The second script queues calls made before the first one loads, so `plausible('Signup')` works even if it runs early.

Use one method only:

| You use | Do this |
|---|---|
| Plain HTML or a static site generator | Paste the snippet in the shared head template |
| WordPress | Use the official Plausible plugin instead; it also excludes logged-in admins |
| Google Tag Manager | Use Plausible's tag from the GTM community gallery |
| A JavaScript app | Use the `@plausible-analytics/tracker` npm package, which bundles the tracker into your code |
| Something that cannot run JavaScript | Send events with the [Events API](doc:plausible/setup/server-side) |

## 3. Check it

Open your site in a browser without an ad blocker, then open the Plausible dashboard. Your visit should appear in the realtime view. Plausible also has a verification tool, reached from the same installation screen, that checks whether the snippet is on your page.

If it does not appear, the usual causes are a cached page that still has no snippet, a Content Security Policy that blocks `plausible.io`, testing on `localhost` (ignored unless you set `captureOnLocalhost: true`), or a domain in Plausible that does not match the site. [Common problems](doc:plausible/troubleshoot/common-problems) has more.

## Options

Outbound link clicks, file downloads and form submissions are switched on in **Site settings → General → Tracking**, and the change applies without touching the snippet. Other behavior is set by passing options to `plausible.init()`:

| Option | Default | Use |
|---|---|---|
| `autoCapturePageviews` | `true` | Set `false` to send page views yourself |
| `hashBasedRouting` | `false` | Count `#/path` routes as pages |
| `captureOnLocalhost` | `false` | Test on a development machine |
| `customProperties` | `{}` | Properties added to every event |
| `endpoint` | `https://plausible.io/api/event` | Send through your own [proxy](doc:plausible/setup/server-side#proxy-the-script) |
| `transformRequest` | none | Change or drop events before they are sent |

Single-page apps need nothing extra: the script listens for `history.pushState` and counts each route change.

## Content Security Policy

Allow `plausible.io` in `script-src` and `connect-src`, and allow the inline init script with a nonce or hash. If you proxy the script through your own domain, the external host is not needed.

## Sites using the old script

Snippets from before October 2025 (`script.js` with `data-domain`, or names such as `script.outbound-links.js`) still send data, but new options only reach the new snippet, and some old features are gone in it: `data-include` and `data-exclude`, and sending to several dashboards at once. Plausible's update guide maps each old extension to its new option.

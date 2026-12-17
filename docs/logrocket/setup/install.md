---
title: Install
summary: Call LogRocket.init with your app ID as early as possible in the browser, from the npm package or the script tag, before any library that wraps fetch or XHR loads.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/quickstart
  - https://docs.logrocket.com/reference/init
  - https://docs.logrocket.com/docs/troubleshooting-sessions
  - https://docs.logrocket.com/docs/google-tag-manager
  - https://docs.logrocket.com/docs/proxying-traffic-through-your-own-domain
  - https://docs.logrocket.com/docs/supported-browsers
  - https://docs.logrocket.com/reference/release
order: 1
---

## 1. Get the app ID

Sign up at [app.logrocket.com](https://app.logrocket.com). The app ID, in the form `org-slug/app-slug`, is in [[fact:logrocket#app_id_path]]. Each project has its own.

## 2. Initialize

With npm:

```bash
npm i --save logrocket
```

```js
// logrocketSetup.js — import this file first in your entry point
import LogRocket from 'logrocket';
LogRocket.init('org-slug/app-slug', {
  release: '1.4.2'
});
```

With a script tag in `<head>`:

```html
<script src="https://cdn.logr-in.com/LogRocket.min.js" crossorigin="anonymous"></script>
<script>window.LogRocket && window.LogRocket.init('org-slug/app-slug');</script>
```

The app ID and release are placeholders and we have not run these samples. `init` must run in the browser, never during server-side rendering. The second argument holds every option: masking, network sanitizers, `rootHostname`, `release` and so on. Call `init` once with all of them; a second `init` call is not the way to add options.

## Order matters

LogRocket works by wrapping `fetch`, `XMLHttpRequest`, `console` and the browser's stylesheet APIs. If another library grabs those first, its traffic and styles are invisible to LogRocket.

- Import LogRocket from its own file, before anything else. ES imports are hoisted, so `import LogRocket...; LogRocket.init(); import './app'` does **not** run `init` first.
- Initialize before axios, Apollo, `xhr` or similar.
- On a multi-page site, every page must call `init`. A page without it ends the session.

## Google Tag Manager

Use a Custom HTML tag containing both script lines from your project setup, fired on **Window Loaded** or **Page View**. A tag that fires late misses the first part of the page and any requests made before it.

## Content Security Policy

Allow `blob:` in `child-src` and `worker-src`, and LogRocket's script and ingest hosts in `script-src` and `connect-src`. The list of hosts is long and changes; copy it from LogRocket's [troubleshooting page](https://docs.logrocket.com/docs/troubleshooting-sessions#due-to-content-security-policy). Safari before 15.5 mishandles `worker-src`.

## Blocked by ad blockers or firewalls

You can proxy both the script (`cdn.logrocket.com`) and data (`r.logrocket.com`) through your own domain, set `window._lrAsyncScript` before loading, and pass `serverURL` to `init`. A CNAME is not enough, and a Cloudflare proxy is not supported; LogRocket documents a CloudFront setup.

## Check it

Open the app in a supported browser (Chrome 103+, Edge 141+, Firefox 115+, Safari 16.6+), click around, and look in **Sessions**. In unsupported browsers the SDK turns into no-ops and records nothing. Mobile apps use separate SDKs for iOS, Android, React Native and Flutter.

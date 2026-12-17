---
title: Install
summary: Get an app key and server URL from your Countly server, add the web SDK to the head of every page, call init, track_sessions and track_pageview, and check the request log.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
  - https://support.countly.com/hc/en-us/articles/360036862332-Installing-the-Countly-Server
  - https://countly.com/learn/track-custom-events
  - https://countly.com/flex
order: 1
---

You need a Countly server first: a Flex instance (sign up for the 14-day trial and choose a region), an Enterprise deployment, or [Countly Lite on your own server](#run-your-own-server). In the dashboard, create an app for your website. You then have two values: the **app key** and the **server URL**.

## Add the SDK

The asynchronous version, in the `<head>` of every page:

```html
<script>
  var Countly = Countly || {};
  Countly.q = Countly.q || [];
  Countly.app_key = 'YOUR_APP_KEY';
  Countly.url = 'https://your-countly-server.example';
  Countly.q.push(['track_sessions']);
  Countly.q.push(['track_pageview']);
  (function () {
    var cly = document.createElement('script');
    cly.type = 'text/javascript';
    cly.async = true;
    cly.src = 'https://cdn.jsdelivr.net/npm/countly-sdk-web@latest/lib/countly.min.js';
    cly.onload = function () { Countly.init(); };
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(cly, s);
  })();
</script>
```

Or with npm:

```js
import Countly from 'countly-sdk-web';

Countly.init({ app_key: 'YOUR_APP_KEY', url: 'https://your-countly-server.example' });
Countly.track_sessions();
Countly.track_pageview();
```

Both follow Countly's documentation; we have not run them. The two `track_` calls matter: without them the SDK sends no sessions or page views. `@latest` always loads the newest SDK; pin a version, or host the file yourself, if you want changes only when you choose.

## Check it

1. Add `debug: true` to `init` (or `Countly.debug = true`) and watch the console as requests go out.
2. In Countly, open **Incoming Data** for the app and find your request. It shows the query, headers and the server's reply. The log keeps only the latest 1,000 requests per app, and in its default automatic mode it pauses under heavy traffic.
3. Look at the real-time dashboard.

## Single-page apps

`track_pageview()` uses the current path. Call it again with the new name on each route change, for example `Countly.track_pageview(location.pathname + location.hash)`. Only one view is open at a time; starting a new one ends the last.

## Run your own server

Countly Lite installs on a 64-bit Linux server (Ubuntu 20 or 22, or RHEL/CentOS 8 or 9) with the one-line installer from Countly's documentation, from a GitHub release, or with Docker images. It uses MongoDB, needs ports 80 or 443 free, and takes 10 to 15 minutes to install; then open the server's address to create the first admin account. You are responsible for backups, HTTPS and upgrades.

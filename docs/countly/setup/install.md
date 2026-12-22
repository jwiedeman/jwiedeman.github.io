---
title: Install
summary: Get an app key and server URL from your Countly server, add the web SDK to the head of every page with track_sessions and track_pageview, and check the request log. Every Countly server also hosts a copy of the SDK.
status: proven
checked: 2026-12-22
sources:
  - url: https://countly.com/flex
    quotes:
      - "Yes. Flex includes a 14-day free trial."
      - "Pick a region your instance runs in"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "It is automatically hosted on your Countly server as a UMD file"
      - "https://yourdomain.com/sdk/web/countly.min.js"
      - "Track sessions and page views automatically (recommended)"
      - "only when you use automatic session tracking"
      - "SDK only provides manual views (you will need to determine when a view starts)."
      - "cly.src = 'https://cdn.jsdelivr.net/npm/countly-sdk-web@latest/lib/countly.min.js';"
      - "cdn.jsdelivr.net/npm/countly-sdk-web@26.8.1/lib/countly.min.js"
      - "npm install countly-sdk-web"
      - "option to true at the Countly initialization to enable logging"
      - "there can only be one view tracked at a time and it will end at the end of a session or when another one starts"
      - "pass the page name as a parameter to record the new page view"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/21273428876700.json
    quotes:
      - "Our guidelines are that the major version of your server should be the same or higher than the major version of the SDK you are using."
      - "The first two numbers are what we call the major version"
      - "Utilities &gt; Incoming Data Logs"
  - url: https://github.com/Countly/countly-server/blob/master/CHANGELOG.md
    quotes:
      - "## Version 25.03.62"
      - "[install] Ubuntu 26.04 support"
      - "MongoDB 9.0 is now supported and installed on clean installs"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226697504412.json
    quotes:
      - "Find your request by device ID."
      - "Open the row and read the Request query tab."
      - "the Automatic default stops logging as soon as traffic gets heavy"
      - "To the thousandth most recent request for that project"
      - "set the state to Always on for the duration of the test"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360036862332.json
    quotes:
      - "Support will now be available for Ubuntu 20 and 22, as well as CentOS/RHEL 8 and 9."
      - "it is essential to ensure that those ports are free and unblocked"
      - "Installation will take between 10-15 minutes."
      - "in order to create your admin account and login to your dashboard"
      - "To configure HTTPS, you'll need to"
      - "not enabled by default"
      - "Method 3: Installation via Docker"
      - "we only support new installations on 64-bit servers"
  - url: https://github.com/Countly/countly-server/blob/master/README.md
    quotes:
      - "wget -qO- https://c.ly/install | bash"
      - "docker compose up -d"
      - "assumes it is running on a fresh Ubuntu/CentOS/RHEL Linux"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037316931.json
    quotes:
      - "Countly requires at least 2 CPUs"
      - "it is required to install Countly on a machine with an AVX-supported CPU architecture"
      - "Countly will not work on Linux servers with less than 2 GB of RAM."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "Its timezone is consequential, because it decides where one day ends and the next begins for every chart in the product."
      - "changing it later does not re-bucket data that has already been counted"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/25255657431836.json
    quotes:
      - "Countly server may fail in modern browsers"
  - url: https://github.com/Countly/countly-server/blob/25.03.62/package-lock.json
    quotes:
      - "https://registry.npmjs.org/countly-sdk-web/-/countly-sdk-web-26.8.1.tgz"
order: 1
---

You need a Countly server first: a Flex instance (14-day trial, in a region you pick),[^1] an Enterprise deployment, or [Countly Lite on your own server](#run-your-own-server). In the dashboard, create an app for your website. Set its **time zone** with care, because it decides where each day starts, and changing it later does not move data already counted.[^9]

You then have two values: the **app key** and the **server URL**.

## Add the SDK

In the `<head>` of every page:[^2]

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

Or from npm:

```js
import Countly from 'countly-sdk-web';

Countly.init({ app_key: 'YOUR_APP_KEY', url: 'https://your-countly-server.example' });
Countly.track_sessions();
Countly.track_pageview();
```

Both follow Countly's documentation; we have not run them. The two `track_` calls matter: without them the SDK sends no sessions or page views.[^2]

## Which SDK file to load

| Source | Use it when |
|---|---|
| `countly-sdk-web@latest` on jsDelivr | You accept that the code on your site changes whenever Countly releases |
| `countly-sdk-web@26.8.1` on jsDelivr | You want to choose when to upgrade |
| `https://your-countly-server.example/sdk/web/countly.min.js` | You want no third-party host. Every Countly server hosts this copy,[^2] and it changes when you upgrade the server |

Countly's guideline is that the server's version should be the same as or higher than the SDK's, counting the first two numbers.[^3] Countly does not keep to it for Lite: server 25.03.62 itself ships web SDK 26.8.1.[^11] An older server hosts an older SDK, so if you have not upgraded for a while, its own copy is safer than `@latest`.

## Check it

1. Set `Countly.debug = true` and watch the browser console as requests go out.[^2]
2. Open **Incoming Data** for the app and find your request by device ID. **Request query** shows exactly what arrived.[^5] In the classic version the log is under **Utilities → Incoming Data Logs**.[^3]
3. If the log is empty, check that logging is on. In its default Automatic mode it stops when traffic is heavy, and it only ever holds about the latest 1,000 requests per app. Set it to **Always on** while testing, then back.[^5]

## Single-page apps

`track_pageview()` records the page once, when you call it. Call it again on each route change, for example `Countly.track_pageview(location.pathname + location.hash)`. Only one view is open at a time, and starting a new one ends the last.[^2]

## Run your own server

Countly Lite needs a 64-bit Linux server[^6] that is freshly installed, with ports 80 and 443 free. The one-line installer is:[^7]

```sh
wget -qO- https://c.ly/install | bash
```

You can also install a release from GitHub, or start the repository's containers with `docker compose up -d`.[^7]

- **System:** at least 2 CPUs with AVX support and at least 2 GB of memory.[^8]
- **Linux version:** the guide names Ubuntu 20 and 22 and RHEL/CentOS 8 and 9.[^6] The changelog has since added Ubuntu 26.04, and new installs now get MongoDB 9.0.[^4]
- **First visit:** installation takes 10 to 15 minutes. Then open the server's address and create the admin account right away, before someone else finds it.[^6]
- **HTTPS is not on by default.**[^6] Set it up before you add the SDK, because modern browsers can block an HTTPS page from sending to an HTTP server.[^10]

Backups and upgrades are yours to run.

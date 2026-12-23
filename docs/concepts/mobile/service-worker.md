---
title: "Service workers"
group: "Progressive web apps"
order: 2
terms: ["service worker"]
summary: "How a service worker takes control of a site, why visitors stay on an old version, and how to get rid of a broken one."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
    quotes:
      - "A service worker functions like a proxy server, allowing you to modify requests and responses"
      - "if index.html makes a cross-origin request to embed an image, that still goes through its service worker"
      - "Service workers are restricted to running across HTTPS for security reasons."
      - "it can only control URLs in (or nested within) the /js/ path by default"
      - "The path to your service worker points to a service worker of a different origin to your app."
      - "Browser-specific settings are enabled, such as blocking all cookies, private browsing mode"
      - "localhost is considered a secure origin by browsers as well"
      - "The scope for a service worker can be broadened (or narrowed) with the Service-Worker-Allowed header."
  - url: https://web.dev/articles/service-worker-lifecycle
    quotes:
      - "Your service worker is considered updated if it's byte-different to the one the browser already has."
      - "Even if you only have one tab open to the demo, refreshing the page isn't enough to let the new version take over."
      - "To get the update, close or navigate away from all tabs using the current service worker."
      - "skipWaiting() means that your new service worker is likely controlling pages that were loaded with an older version."
      - "the user never gets sw-v2.js, because sw-v1.js is serving the old version of index.html from its cache"
      - "By default, a page's fetches won't go through a service worker unless the page request itself went through a service worker."
      - "A navigation to an in-scope page."
      - "Most browsers, including Chrome 68 and later, default to ignoring caching headers when checking for updates of the registered service worker script."
      - "If you force-reload the page (shift-reload) it bypasses the service worker entirely."
      - "the new worker is thrown away, but the current one remains active"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Cache
    quotes:
      - "they don't expire unless deleted"
      - "The caching API doesn't honor HTTP caching headers."
  - url: https://developer.chrome.com/docs/workbox/remove-buggy-service-workers
    quotes:
      - "no-op service worker that installs and activates immediately without a fetch event handler"
      - "be certain that the service worker URL remains unchanged!"
      - "Fortunately, a helpful HTTP request header is sent with a request for a service worker script"
  - url: https://developer.chrome.com/docs/devtools/progressive-web-apps
    quotes:
      - "Update on reload checkbox forces the service worker to update on every"
      - "Bypass for network checkbox bypasses the service worker and forces the"
  - url: https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
    quotes:
      - "deleting all of a website's script-writable storage after seven days of Safari use without user interaction on the site"
      - "Service Worker registrations and cache"
---

A service worker is a script that sits between your pages and the network and can answer requests itself.[^1] It makes [offline pages](doc:concepts/mobile/offline) and most [push notifications](doc:concepts/mobile/push-notifications) possible. It also outlives your deployments: a mistake in it stays in visitors' browsers until you replace it. If you need neither feature, you may not need one.

## Where it can run

It needs HTTPS, except on `localhost`. The file must come from your own origin, so a vendor cannot host it for you. By default it controls only its own folder and what is below: `/js/sw.js` controls `/js/`. Put it at the root, or widen its reach with the `Service-Worker-Allowed` header.[^1] Site builders that do not let you place a file at the root or set headers therefore rule it out, unless they offer a way of their own.

Registration also fails in some browsers with cookies blocked or in private browsing.[^1] The site has to work without it.

```js
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(console.error);
}
```

The page that registers the worker is not under its control until the next load.[^2]

## Why visitors still see the old version

The browser looks for a new worker on each navigation to a page in its scope. A file that differs by a single byte counts as new.[^2] Most browsers ignore HTTP caching for this check. The new worker then installs but waits until every tab using the old one is closed. A reload is not enough.[^2]

Calling `self.skipWaiting()` during install ends the wait. The price is that the new worker takes over pages loaded with old code.[^2] That is harmless if the worker only serves an offline page. If it caches your scripts, prefer a "New version available" button that triggers the switch and reloads.

Two more causes of stale pages:

- **The cache never expires.** Files a worker stores ignore HTTP caching headers and stay until deleted.[^3] Give each cache a version in its name and delete old ones in the `activate` event.
- **The worker's file name changes with each build.** The old worker serves the old HTML, which asks for the old worker, so the new one is never found.[^2] Keep one fixed name such as `/sw.js`.

If one file on the list to cache at install fails to load, the whole new version is discarded and the old one carries on.[^2] A single 404 can block every later update.

## Remove a broken worker

Deleting the file from the server does not help: when the update check gets a 404, the installed worker stays active.[^2] Google's Workbox guide recommends replacing it, at the same address, with a worker that does nothing:[^4]

```js
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  );
});
```

We tested this in desktop Chrome. Without a `fetch` handler, all requests go to the network again. The `activate` part, our addition, clears every cache on the origin, so drop it if another app shares the domain. If old file names are unknown, the server can recognize requests for any worker by the `Service-Worker` request header and answer them all with this script.[^4]

Do this when you move to a new platform, too. A worker left by the old site can go on serving old pages at the same domain.

## Effects on analytics

Requests from the page to other domains, analytics included, pass through the worker.[^1] A "cache everything" rule can therefore keep an old copy of a tag, or answer a tracking request from the cache so that it never arrives. Handle only your own origin. As the first line of the `fetch` handler:

```js
if (new URL(event.request.url).origin !== self.location.origin) return;
```

Safari deletes a site's worker and its caches after seven days of browser use without a visit that includes interaction.[^6] Never keep the only copy of anything there.

## Debug it

In Chrome, open DevTools, then **Application > Service workers**. **Update on reload** installs the latest worker each time, and **Bypass for network** switches it off while you test.[^5] A forced reload with Shift also skips the worker.[^2] If a fault disappears with Shift, the worker is the likely cause.

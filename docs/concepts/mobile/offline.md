---
title: "Offline mode"
group: "Progressive web apps"
order: 4
summary: "The least you need to show a useful page without a connection, when to store more than that, and what browsers delete."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/offline-fallback-page
    quotes:
      - "pre-cache a file named offline.html that only gets served on failing navigation requests"
      - "You need to cache all resources required by your offline page."
      - "the 4xx or 5xx range, the catch() will NOT be called"
      - "Chrome will show a basic offline page if none is provided."
      - "Setting {cache: 'reload'} in the new request ensures that the"
  - url: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation
    quotes:
      - "we are more likely to return a quick response without incurring a network cost, but are more likely to return a stale response"
      - "try to fetch the resource from the server first, and fall back to the cache if the device is offline"
  - url: https://github.com/mdn/browser-compat-data/blob/main/api/SyncManager.json
    quotes:
      - '"firefox": { "version_added": false }'
      - '"safari": { "version_added": false'
      - '"chrome": { "version_added": "49" }'
  - url: https://developer.chrome.com/docs/workbox/modules/workbox-background-sync
    quotes:
      - "Note that the sync event can be delivered even if the user has left the application"
      - "Workbox Background Sync will automatically attempt a replay whenever your service worker starts up"
      - "The offline checkbox in DevTools only affects requests from the page."
      - "maxRetentionTime: 24 * 60, // Retry for max of 24 Hours (specified in minutes)"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
    quotes:
      - "If an origin has no user interaction, such as click or tap, in the last seven days of browser use, its data created from script will be deleted."
      - "Data stored this way is only evicted, or deleted, if the user chooses to"
      - "an origin can store up to 60% of the total disk size in both persistent and best-effort modes"
      - "10% of the total disk size where the profile of the user is stored."
      - "Or 10 GiB, which is the group limit that Firefox applies"
      - "automatically approve or deny the request based on the user's history of interaction with the site"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "The first-party domain of home screen web applications is exempt from ITP's 7-day cap on all script-writeable storage"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
    quotes:
      - "In general, connection to LAN is considered online, even though the LAN may not have Internet access."
  - url: https://developer.chrome.com/docs/devtools/progressive-web-apps
    quotes:
      - "Offline checkbox puts DevTools into offline mode."
---

For most sites one stored page is enough: "You are offline", with a phone number, opening hours or whatever a customer needs then. An app that people use without a connection needs a real design for its data, and a content site rarely does.

## Store one page

Save this as `/sw.js`, and [register it](doc:concepts/mobile/service-worker#where-it-can-run). It follows the approach in Google's guide,[^1] and we tested it in desktop Edge with the server switched off, before and after a change to the stored page.

```js
const CACHE = "offline-v1";
const PAGE = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(new Request(PAGE, { cache: "reload" })))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(PAGE, { cacheName: CACHE }))
  );
});
```

Online, pages come from the network as before, so nothing can go stale. The stored page appears only when the network request itself fails. An error from your server, such as a 500, does not count as a failure.[^1]

Put the CSS and images inside `offline.html`, or add their addresses to the cache and answer requests for them too. Otherwise the page appears unstyled.[^1] After editing it, change `offline-v1`, or visitors keep the old copy. Leave `cacheName` in: without it, the browser searches every cache, and in our test it went on showing the page from the old one.

## If you store more

Choose by what happens when the copy is old. The two basic choices are the cache first, which is fast but may be out of date, and the network first, with the cache as the fallback when the device is offline.[^2]

| Content | Suggestion |
|---|---|
| Scripts, styles and fonts with a version in the file name | Cache first. The name changes when the content does |
| Articles and product pages | Network first |
| Prices, stock, cart, checkout, account pages | Never store. A wrong price or another person's account page costs more than an error |

Clear stored pages at logout if any of them were personal, because the next person on that device could open them.

## Forms sent without a connection

Background sync lets the browser send a stored request once the connection returns, even after the user has left the site.[^4] It is limited to Chromium browsers. Firefox and Safari do not support it.[^3] The Workbox library fills the gap by trying again whenever the service worker next starts.[^4] That may be much later or never, so tell the person that the message is waiting, not that it was sent. Set a time limit on retries, and make the server ignore duplicates.

## What browsers delete

Stored files are not permanent. Safari deletes them after seven days of browser use without a tap or click on the site.[^5] Sites added to the Home Screen are exempt.[^6] Calling `navigator.storage.persist()` asks the browser to keep the data until the user removes it. Chrome and Safari decide without asking the user, based on past use of the site.[^5]

Space is seldom the problem. Chrome allows a site up to 60% of the disk, and Firefox the smaller of 10% or 10 GiB by default.[^5]

## Test it

In Chrome DevTools, tick **Offline** under **Application > Service workers**.[^8] Load the site once while online first. Google's Workbox guide warns that this box does not stop requests made by the worker itself,[^4] so if the normal page still appears, disconnect the computer instead. Then test on a phone in airplane mode.

Do not build on `navigator.onLine`. It can say "online" on a Wi-Fi network that has no internet access.[^7] Try the request and handle the failure.

Page views made offline are lost unless you store and resend them. See [offline tracking](doc:concepts/tracking/offline-tracking).

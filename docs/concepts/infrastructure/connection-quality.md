---
title: "Slow connections"
group: "Network"
order: 5
summary: "What a site can learn about a visitor's connection, in which browsers, and what to do with it."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/NetworkInformation.json
    quotes:
      - "\"safari\": { \"version_added\": false, \"impl_url\": \"https://webkit.org/b/185697\" }"
      - "\"firefox_android\": { \"version_added\": \"31\", \"version_removed\": \"99\" }"
      - "\"chrome\": { \"version_added\": \"61\" }"
      - "The value is never greater than 3000 ms, as a non-standard anti-fingerprinting measure."
  - url: https://wicg.github.io/netinfo/
    quotes:
      - "as captured in April 2017"
      - "slow-2g 2000 50 The network is suited for small transfers only such as text-only pages."
      - "2g 1400 70 The network is suited for transfers of small images."
      - "3g 270 700 The network is suited for transfers of large assets"
      - "4g 0 ∞ The network is suited for HD video"
  - url: https://developer.chrome.com/docs/crux/methodology/dimensions
    quotes:
      - "The Effective Connection Type dimension was removed from February 2025 and replaced with the RTT metric."
      - "the majority of visits are likely on connections faster than 3G and thus classified as 4G"
  - url: https://developer.chrome.com/docs/crux/methodology/metrics
    quotes:
      - "Provides an estimate of the HTTP (application layer) round trip time at the start of the navigation, based on recent network connections."
      - "Round trip time is a measure of the users to your site (based on their recent internet activity), and not of the site itself."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Save-Data
    quotes:
      - "A value of On indicates explicit user opt-in into a reduced data usage mode on the client."
      - "The Vary header ensures that responses should be separately cached based on the value of the Save-Data header."
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/http/headers/Save-Data.json
    quotes:
      - "\"safari\": { \"version_added\": false }"
      - "\"firefox\": { \"version_added\": false }"
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-data
    quotes:
      - "This feature is not supported by any user agent and its specifics are subject to change."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine
    quotes:
      - "It’s been available across browsers since July 2015."
      - "In general, connection to LAN is considered online, even though the LAN may not have Internet access."
  - url: https://developer.chrome.com/docs/devtools/settings/throttling
    quotes:
      - "In Throttling > Network throttling profiles, click add Add profile."
      - "Latency in milliseconds."
  - url: https://developer.chrome.com/docs/crux/release-notes
    quotes:
      - "it is proving less useful as more and more internet traffic has moved to the wide-ranging 4G bucket"
---

Make the ordinary version of the page light enough for a poor connection. Do not build a second version for slow visitors: the browser can only tell you about the connection in some browsers, and what it says is rough. Use the signals below for extras, such as whether to play a video by itself.

## What the browser can tell you

| Signal | Where it works | What it is worth |
|---|---|---|
| `navigator.connection` | Chrome, Edge and other Chromium browsers. Not Safari, and no longer Firefox[^1] | A rough class of speed |
| `Save-Data: on` request header | Chromium browsers. Not Safari or Firefox[^6] | The user asked for less data[^5] |
| `prefers-reduced-data` in CSS | No browser[^7] | Nothing yet |
| `navigator.onLine` | Everywhere | `false` is useful. `true` only means there is some network, perhaps without internet[^8] |

All iPhone visitors are missing from the first two rows. If you report connection types in analytics, label the rest "unknown" and do not count it as fast.

## Why "4g" tells you little

`navigator.connection.effectiveType` has four values. They describe measured speed and not the kind of network, so slow Wi-Fi can report `3g`. The limits were set from Chrome on Android data captured in April 2017.[^2]

| Value | Round trip of at least | Download up to |
|---|---|---|
| `slow-2g` | 2,000 ms | 50 kbps |
| `2g` | 1,400 ms | 70 kbps |
| `3g` | 270 ms | 700 kbps |
| `4g` | 0 | No limit |

Everything faster than the `3g` row counts as `4g`, from a weak signal in a train to office fiber. Google dropped this grouping from its Chrome UX Report in February 2025 and now reports the round-trip time.[^3] It had explained that most traffic had moved into the wide 4G group, which made the split less useful.[^10] Do the same in your own data: record `navigator.connection.rtt` where it exists. Chrome never reports more than 3,000 ms there.[^1]

## Reasonable uses

Honor the user's request to save data, and skip heavy extras on the slowest classes. Treat a missing value as normal:

```javascript
const c = navigator.connection;
const light = c?.saveData || ['slow-2g', '2g'].includes(c?.effectiveType);
if (!light) document.querySelector('video.hero')?.play();
```

If the server reads `Save-Data` to send smaller images, add `Vary: Save-Data`, so that a cache does not give the small version to everyone.[^5] Check that your [CDN](doc:concepts/infrastructure/cdn-configuration) respects it.

Do not hide content, prices or features. A visitor cannot see that something was left out. For images, [responsive images](doc:concepts/mobile/responsive-images) let the browser choose and need none of this.

## Find out how slow your visitors are

The Chrome UX Report gives the round-trip time of your visitors, if your site has enough traffic to be included. It describes their connections in general and not the speed of your site.[^4] A high value is a reason to cut the number of [requests that wait for each other](doc:concepts/infrastructure/request-waterfall), since each step costs one round trip, and to turn on [HTTP/3](doc:concepts/infrastructure/http3-adoption).

To feel it yourself, use the throttling menu in the **Network** panel of Chrome DevTools. You can add a profile with your visitors' speed and delay under **Settings > Throttling > Network throttling profiles**.[^9] Throttling does not reproduce a connection that drops out, so also try the site on a phone while moving.

When the connection fails altogether, a [service worker](doc:concepts/mobile/service-worker) can show saved pages. To know whether you are really online, make a small request to your own server and see if it returns.

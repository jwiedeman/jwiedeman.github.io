---
title: "Install"
summary: "Create a JavaScript source, paste its snippet in the head of every page, and check the Debugger. Covers npm, single-page apps and content security policy."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/quickstart
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/single-page-apps
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/faq
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/troubleshooting
  - https://www.twilio.com/docs/segment/guides/regional-segment
order: 2
---

The website library is called Analytics.js. Twilio publishes its source as [analytics-next](https://github.com/segmentio/analytics-next).

## 1. Create the source

1. In Segment, click **Add Source** and choose **JavaScript**.
2. Click **Add Source** again, give it a name and enter the site address.
3. Open the source's **Overview** tab and copy the snippet. It already contains your write key.

Always copy the snippet from there, not from an old page or a blog. It carries a version number, and some features need a recent one.

## 2. Add the snippet

Paste it in the `<head>` of every page, **after** the `<title>` and the canonical link. Segment reads both for the page view, so placing it above them loses the title.

The last lines of the snippet look like this:

```js
analytics.load("YOUR_WRITE_KEY");
analytics.page();
```

`load` fetches the library and any browser-side destinations. `page` records the page view. Keep it: some destinations do not start until they receive one.

The write key is public on a website. Anyone can read it and send events to your source, so treat browser data as untrusted.

## 3. Remove the old tags

If Segment will send data to Google Analytics or another tool, delete that tool's own snippet from the site. With both, every visit counts twice.

## 4. Check it

1. Open [[fact:segment#debugger_path]].
2. Load your site in a browser without an ad blocker. A Page event should appear within seconds.
3. Nothing there? Follow [Debugging](doc:segment/troubleshoot/debugging).

Then [connect a destination](doc:segment/setup/destinations). Until you do, Segment collects data but sends it nowhere.

## Install from npm

```sh
npm install @segment/analytics-next
```

```js
import { AnalyticsBrowser } from '@segment/analytics-next'

export const analytics = AnalyticsBrowser.load({ writeKey: 'YOUR_WRITE_KEY' })
analytics.page()
```

This sample follows Segment's documentation; we have not run it. The npm version does not create `window.analytics`, and some methods differ: `analytics.user()` returns a promise.

## Single-page apps

The snippet runs once per full page load, so later screens are missed. Remove the `page()` call from the snippet and call it from your router each time the view changes, after the address and title have been updated:

```js
router.afterEach(() => analytics.page())
```

The router line is an example; use your framework's equivalent. Two values need care. The browser's referrer never changes inside a single-page app, and the page address is taken from the canonical link when there is one, so a canonical link you forget to update gives every screen the same address. Pass them yourself if they matter:

```js
analytics.page({ referrer: previousUrl, url: location.href })
```

## Content security policy

| Directive | Allow |
|---|---|
| `script-src` | `https://cdn.segment.com` |
| `connect-src` | `https://cdn.segment.com https://api.segment.io` |

The inline snippet also needs a nonce or hash. Each browser-side destination needs its own domains added too. Segment lists the hosts; the split by directive is our reading of it.

## Apps and servers

Segment maintains libraries for Swift, Kotlin and React Native, and for several [server languages](doc:segment/setup/server-side). Mobile and server sources in an EU workspace must be told to use the EU address. The website library finds the right address by itself.

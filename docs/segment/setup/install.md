---
title: "Install"
summary: "Create a JavaScript source, paste its snippet in the head of every page, and check the Debugger. Covers npm, single-page apps and content security policy."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/quickstart
    quotes:
      - 'From the source catalog page, click JavaScript.'
      - 'Click Add Source again from the informational panel that appears to the right.'
      - 'Give the source a display name, and enter the URL the source will collect data from.'
      - 'You can find the latest version of the Segment snippet in the Overview tab of your JavaScript source.'
      - 'below the <title> tag and the canonical URL. This ensures that Analytics.js can capture the document.title value.'
      - 'the source''s Write Key is public'
      - 'make sure you remove the Google Analytics snippet from your site source code to prevent sending the data twice'
      - 'npm install @segment/analytics-next'
      - 'export const analytics = AnalyticsBrowser.load({ writeKey: ''YOUR_WRITE_KEY'' })'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'library is fully open source and can be viewed on GitHub'
      - 'you must be on snippet version 4.1.0 or later'
      - 'contains the code and settings needed to load your device-mode destinations'
      - 'Because some destinations require a Page call to instantiate their libraries, you must call page() at least once per page load.'
  - url: https://www.twilio.com/docs/segment/connections/sources/debugger
    quotes:
      - 'Go to Connections > Sources. Select the source that you want to debug. Click the Debugger tab.'
      - 'The Debugger displays a live stream of events arriving at your source in real time.'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Sources send data to Segment, while Destinations receive data from Segment.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
    quotes:
      - 'If you''re using the npm library, the previous call returns a promise for user().'
      - 'analytics.instance?.user().anonymousId()'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/single-page-apps
    quotes:
      - 'won''t fire again as a user navigates around your site'
      - 'you should remove the Page call and fire it whenever you''re emulating a page load'
      - 'the referrer will always be the same as it was on the first page call'
      - 'the url value is the canonical URL on the page'
      - 'you can manually set the referrer and url values in your Segment calls'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/faq
    quotes:
      - 'you''ll want to allow the following endpoints: api.segment.io cdn.segment.com'
      - 'modify the Segment script with your nonce tag'
      - 'https://cdn.segment.com/v1/projects/<WRITE_KEY>/settings'
      - 'https://cdn.segment.com/next-integrations/integrations/*'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries
    quotes:
      - 'Kotlin (Android) React Native'
      - 'Mobile Apple'
  - url: https://www.twilio.com/docs/segment/guides/regional-segment
    quotes:
      - 'You don''t need to configure a regional endpoint manually for this SDK.'
      - 'Some Segment SDKs require specific endpoint configuration to send data to the correct regional infrastructure.'
order: 2
---

The website library is called Analytics.js. Its source is public, as [analytics-next](https://github.com/segmentio/analytics-next).[^2]

## 1. Create the source

1. In Segment, click **Add Source** and choose **JavaScript**.
2. Click **Add Source** again, give it a name and enter the site address.
3. Open the source's **Overview** tab and copy the snippet.[^1]

Always copy the snippet from there, not from an old page or a blog. It carries a version number, and [load options](doc:segment/reference/load-options) need 4.1.0 or later.[^2]

## 2. Add the snippet

Paste it in the `<head>` of every page, **after** the `<title>` and the canonical link, so the library can read both.[^1]

The last lines of the snippet look like this:

```js
analytics.load("YOUR_WRITE_KEY");
analytics.page();
```

`load` fetches the library and any browser-side destinations. `page` records the page view. Keep it: some destinations do not start until they receive one.[^2]

The write key is public on a website.[^1] Anyone can read it and send events to your source, so treat browser data as untrusted.

## 3. Remove the old tags

If Segment will send data to Google Analytics or another tool, delete that tool's own snippet from the site. With both, the data is sent twice.[^1]

## 4. Check it

1. Open [[fact:segment#debugger_path]].[^3]
2. Load your site in a browser without an ad blocker. The Debugger is a live stream, so a Page event should appear at once.[^3]
3. Nothing there? Follow [Debugging](doc:segment/troubleshoot/debugging).

Then [connect a destination](doc:segment/setup/destinations). A source only sends data to Segment. Destinations are what pass it on.[^4]

## Install from npm

```sh
npm install @segment/analytics-next
```

```js
import { AnalyticsBrowser } from '@segment/analytics-next'

export const analytics = AnalyticsBrowser.load({ writeKey: 'YOUR_WRITE_KEY' })
analytics.page()
```

This sample follows Segment's documentation;[^1] we have not run it. Some methods differ from the snippet's: `analytics.user()` returns a promise, so read the anonymous ID with `analytics.instance?.user().anonymousId()`.[^5]

## Single-page apps

The snippet's `page()` runs once per full page load, so later screens are missed. Remove it from the snippet and call it from your router each time the view changes,[^6] after the address and title have been updated:

```js
router.afterEach(() => analytics.page())
```

The router line is an example; use your framework's equivalent. Two values need care. The referrer never changes inside a single-page app, and the page address is taken from the canonical link,[^6] so a canonical link you forget to update gives every screen the same address. Pass them yourself if they matter:

```js
analytics.page({ referrer: previousUrl, url: location.href })
```

## Content security policy

| Directive | Allow |
|---|---|
| `script-src` | `https://cdn.segment.com` |
| `connect-src` | `https://cdn.segment.com https://api.segment.io` |

If your policy uses nonces, add yours to the Segment script. Segment lists the two hosts;[^7] the split by directive is our reading of it. Each browser-side destination needs its own domains added too.

## Apps and servers

Segment's catalog has libraries for Apple platforms, Kotlin and React Native,[^8] and for several [server languages](doc:segment/setup/server-side). Mobile and server sources in an EU workspace must be told to use the EU address. The website library finds the right address by itself.[^9]

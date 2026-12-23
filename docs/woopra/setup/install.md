---
title: Install
summary: Paste the Woopra snippet in the head of every page, call woopra.config with your project name and woopra.track for the page view, then confirm the visit appears under People.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/reference/the-javascript-snippet
    quotes:
      - "o.src=\"https://static.woopra.com/w.js\""
      - "it will queue those calls and run them when the tracker loads"
      - "To see any data in Woopra, you need to make a call to woopra.config() to tell the tracker object the name of your project, and a call to woopra.track() to actually track an event in Woopra."
      - "The only required option to set is your project name"
      - "It's typically placed in the <head> of your document"
      - "Once installed, the snippet should never need to be changed or be updated."
      - "the snippet code loads the newest version of the tracker every time the web page is loaded"
  - url: https://docs.woopra.com/docs/tracking-snippet-and-code
    quotes:
      - "To find your snippet, you can also navigate to the configure tab and click snippets"
  - url: https://docs.woopra.com/reference/woopraconfig
    quotes:
      - "click_tracking true Automatically tracks button clicks"
      - "Track downloads on the web page"
      - "Track external links clicks on the web page"
      - "Name of the cookie used to identify the visitor"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "project: this.config(KEY_DOMAIN) || Woopra.getHostnameNoWww()"
      - "new Date().setDate(new Date().getDate() + 730)"
      - "[KEY_COOKIE_NAME]: 'wooTracker'"
      - "Woopra.loadScript(scriptUrl, onSuccess, onError);"
      - "sendBeacon(this.getEndpoint('push'), formData);"
      - "// cancel previous lifecycle page event if a new one is tracked"
      - "return `${Woopra.location('pathname')}${Woopra.location('search')}`;"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/constants.js
    quotes:
      - "[REGION_EU]: 'www.woopra.com/track/'"
  - url: https://docs.woopra.com/docs/getting-started-guide-the-woopra-essentials-mix
    quotes:
      - "Once set up, navigate to “People” in Woopra and watch as your Woopra Customer Profiles populate."
  - url: https://docs.woopra.com/docs/spas
    quotes:
      - "it will only run once at page load, and subsequent actions taken by the user in your web-app will not be automatically re-tracked"
      - "woopra.track('pv', { isPush: true, isBack: e.isBack }, { lifecycle: 'page' })"
  - url: https://docs.woopra.com/docs/estimating-total-event-count
    quotes:
      - "An event is any event tracked in Woopra, such as pageviews, downloads, property changes, and any custom events you configure."
order: 1
---

If you need consent before tracking, read [Consent and privacy](doc:woopra/setup/consent) first. The script sets a cookie as soon as it loads.

## 1. Add the snippet and config

In Woopra, open the **Configure** tab and click **Snippets** to copy your snippet.[^2] Paste it in the `<head>` of every page, with two calls under it:[^1]

```html
<script>
  /* the one-line Woopra snippet you copied goes here */

  woopra.config({
    domain: 'mybusiness.com'   // your project name
  });
  woopra.track();               // records the page view
</script>
```

The snippet alone records nothing. It loads the tracker from `static.woopra.com` and queues calls made before that arrives, so `config` and `track` can follow at once. It always loads Woopra's newest tracker, so there is no version to update or pin.[^1]

Set `domain` even if it matches your site. Without it, the tracker uses the current host name as the project,[^4] so `staging.mybusiness.com` reports to a project of that name, which probably does not exist.

## 2. Turn on automatic events

These are off until you set them:[^3]

```js
woopra.config({
  domain: 'mybusiness.com',
  click_tracking: true,      // links and buttons
  download_tracking: true,   // pdf, zip and similar files
  outgoing_tracking: true    // links to other sites
});
```

Each click then counts toward your event quota.[^8] All options are in [Tracker settings](doc:woopra/reference/events#tracker-settings).

## 3. Allow it in your Content Security Policy

Skip this if you have no policy. The tracker does not use `fetch`. It sends page views and plain `track()` calls by adding script tags from `www.woopra.com`. Automatic clicks, forms and time on page go out with `sendBeacon` where the browser supports it.[^4] A policy needs:

- `script-src`: `https://static.woopra.com` and `https://www.woopra.com`[^5]
- `connect-src`: `https://www.woopra.com`
- a nonce or hash for the inline snippet

If only `static.woopra.com` is allowed, the tracker loads and sets its cookie but page views never arrive.

## 4. Check it

Load your site without an ad blocker, then open **People** in Woopra. An anonymous profile should appear.[^6] In the browser's Network tab, filter for `woopra.com/track/`. The requests are listed as scripts, not as fetch calls.

## Single-page apps

The head runs once, so only the first screen is tracked.[^7] Keep the snippet and `config` there, and call `woopra.track()` from your router after each change of screen, once the address and title are updated. It reads both at that moment. A new page view also closes the one before it, so time on page stays right.[^4]

Woopra's help has a longer sample that wraps `history.pushState`. As printed it stops before the closing brackets,[^7] so it does not run if you paste it.

## Cookie

The tracker sets one first-party cookie, `wooTracker`, for two years, and renews it on every page load.[^4]

Next: [identify people](doc:woopra/setup/identify-users) and [track events](doc:woopra/setup/track-events).

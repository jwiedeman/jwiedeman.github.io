---
title: Install
summary: Paste the Woopra snippet in the head of every page, call woopra.config with your project name and woopra.track for the page view, then confirm the visit appears in the People view.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/the-javascript-snippet
  - https://docs.woopra.com/reference/intro-javascript-api
  - https://docs.woopra.com/reference/woopraconfig
  - https://docs.woopra.com/reference/woopratrack
  - https://docs.woopra.com/docs/tracking-snippet-and-code
  - https://docs.woopra.com/docs/spas
order: 1
---

A Woopra **project** is named after your domain, for example `mybusiness.com`. That name is the only setting the tracker cannot work without.

## 1. Add the snippet and config

Copy the snippet from **Configure → Snippets** in Woopra. Paste it in the `<head>` of every page and add two calls under it:

```html
<script>
  /* the one-line Woopra snippet you copied goes here */

  woopra.config({
    domain: 'mybusiness.com'   // your project name
  });
  woopra.track();               // records the default page view
</script>
```

The snippet loads the tracker asynchronously and queues calls made before it arrives, so `config` and `track` can follow it directly. With no arguments, `track()` sends the built-in `pv` event with the page's path and title. The structure follows Woopra's example; we have not run it.

The tracker sets a first-party cookie named `wooTracker`, valid two years by default.

## 2. Turn on what you want tracked automatically

These are off unless you set them:

```js
woopra.config({
  domain: 'mybusiness.com',
  click_tracking: true,      // links and buttons
  download_tracking: true,   // pdf, zip and similar files
  outgoing_tracking: true    // links to other sites
});
```

Each adds events, and events are what you pay for. Full options are in [Tracker settings](doc:woopra/reference/events#tracker-settings).

## 3. Check it

Open Woopra's **People** view and load your site in a browser without an ad blocker. A new anonymous profile should appear with your page view. In the browser's Network tab, look for requests to `woopra.com/track/`.

## Single-page apps

The head runs once, so only the first view is tracked. Keep the snippet and `config` in the head, and call `woopra.track('pv', { url: location.pathname, title: document.title })` from your router after each view change. Woopra's SPA guide also shows wrapping `history.pushState` to raise an event you can listen for.

Next: [Identify people](doc:woopra/setup/identify-users) and [Track events](doc:woopra/setup/track-events).

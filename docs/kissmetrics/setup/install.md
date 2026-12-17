---
title: Install
summary: Copy the JavaScript snippet from your site settings into the head of every page, then confirm requests to trk.kissmetrics.io and watch Live; reports fill in about 30 minutes later.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/installing-the-javascript-library-quickstart
  - https://support.kissmetrics.io/reference/introduction-1
  - https://support.kissmetrics.io/docs/ip-blocking-and-filtering
  - https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
  - https://support.kissmetrics.io/docs/how-to-verify-that-kissmetrics-is-working-1
  - https://support.kissmetrics.io/docs/implementing-kissmetrics-on-single-page-apps
  - https://support.kissmetrics.io/docs/installing-kissmetrics-through-google-tag-manager
  - https://support.kissmetrics.io/docs/adding-a-new-website-or-product
order: 2
---

Each Kissmetrics **site** (also called a product) has its own API key. Make two before you start: one for production and one for testing. Only an account owner can create them, from the product menu at the top left → **Create New Product**.

## 1. Add the snippet

Copy the snippet from your site settings or the **Setup** page in the app, and paste it right after the opening `<head>` tag on every page. Placing it early matters: calls queued before the library loads are kept, and visitors who leave quickly are still counted.

The snippet creates a queue, `_kmq`, and loads two scripts. Its shape, as shown in Kissmetrics' own examples, is:

```html
<script type="text/javascript">
  var _kmq = _kmq || [];
  var _kmk = _kmk || 'YOUR_API_KEY';
  function _kms(u) {
    setTimeout(function () {
      var d = document, f = d.getElementsByTagName('script')[0], s = d.createElement('script');
      s.type = 'text/javascript'; s.async = true; s.src = u;
      f.parentNode.insertBefore(s, f);
    }, 1);
  }
  _kms('//i.kissmetrics.io/i.js');
  _kms('//scripts.kissmetrics.io/' + _kmk + '.2.js');
</script>
```

Use the copy from your account rather than this one; we have not run it. Every later call is pushed onto the queue, for example `_kmq.push(['record', 'Signed Up'])`, so it works whether or not the library has loaded yet.

With Google Tag Manager, put the snippet in a Custom HTML tag on all pages. Start every other Kissmetrics tag with `var _kmq = _kmq || [];`, because Tag Manager does not guarantee the order tags run in.

## 2. Check it

1. Open **Live** in Kissmetrics and load your site. Your visit should appear within seconds.
2. In the browser's Network tab, look for requests to [[fact:kissmetrics#tracking_host]]: `/e` for events, `/s` for properties, `/a` for aliases. The `_k` parameter is the API key; make sure it is the site you are looking at.

Reports take [[fact:kissmetrics#processing_delay]] to catch up. Kissmetrics emails you when the first data arrives.

## Single-page apps

The library sees one page load, so automatic page views and URL-based rules in the Event Manager stop working after the first screen. Record an event from your router for each view you care about, such as `_kmq.push(['record', 'Viewed Pricing Page'])`, and attach click handlers in code rather than with the Event Manager.

## Hosting the script yourself

You can download `scripts.kissmetrics.io/YOUR_API_KEY.2.js` and serve it from your own server. You then lose library updates and the Event Manager, whose rules are written into the hosted file.

Next: [Identify people](doc:kissmetrics/setup/identify-users) and [Track events](doc:kissmetrics/setup/track-events).

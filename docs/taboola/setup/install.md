---
title: Install the pixel
summary: Put the Taboola base pixel, which sends page_view with your numeric account ID and loads tfa.js, in the head of every page, by plugin, by Tag Manager template or by hand.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/pixel-overview
  - https://developers.taboola.com/pixel/docs/add-the-base-pixel-manually
  - https://developers.taboola.com/pixel/docs/add-the-base-pixel-to-an-spa
  - https://developers.taboola.com/pixel/docs/verification-network-traffic
  - https://developers.taboola.com/pixel/docs/network-pixel
  - https://realize.com/help/en/articles/6248618-realize-tracking-set-up-overview
  - https://realize.com/help/en/articles/8890419-implementing-the-taboola-pixel-using-google-tag-manager
  - https://realize.com/help/en/articles/5660606-taboola-image-pixel
order: 1
---

The base pixel runs on every page load. It sends a `page_view` event and loads Taboola's script, `tfa.js`. It is enough for URL-based conversions and audiences; other conversions also need [event calls](doc:taboola/setup/track-events).

Start in Realize at [[fact:taboola#tracking_setup_path]], which offers each method:

| Your site | Method |
|---|---|
| Shopify | Taboola Pixel app for Shopify |
| WooCommerce | Taboola's WooCommerce integration |
| Other WordPress | Taboola's WordPress plugin |
| Google Tag Manager | The **Taboola Pixel** community template |
| Anything else | Paste the code by hand |

Use one. Two base pixels with the same ID double every page view.

## Find your account ID

The pixel needs your numeric account ID. In Realize, select the account at top left, open **Tracking**, and copy the ID shown at the top. Make sure it is the account that will own the conversions. If you manage several accounts under a network, decide first whether to use one network pixel or a pixel per account; see [roles and account structure](doc:taboola/admin/roles).

## Paste it by hand

Put this in the `<head>` of every page, with `<account_id>` replaced in both places:

```html
<!-- Taboola Pixel Code -->
<script type='text/javascript'>
  window._tfa = window._tfa || [];
  window._tfa.push({notify: 'event', name: 'page_view', id: <account_id>});
  !function (t, f, a, x) {
    if (!document.getElementById(x)) {
      t.async = 1;t.src = a;t.id=x;f.parentNode.insertBefore(t, f);
    }
  }(document.createElement('script'),
  document.getElementsByTagName('script')[0],
  '//cdn.taboola.com/libtrc/unip/<account_id>/tfa.js',
  'tb_tfa_script');
</script>
<!-- End of Taboola Pixel Code -->
```

This is Taboola's published code; we have not run it. Realize shows a prefilled copy under **Account Tracking Setup → Manually**.

## Google Tag Manager

1. In **Templates**, search the gallery for **Taboola Pixel** and add it.
2. Create a tag of that type, enter the account ID and choose **Base Pixel**.
3. Under **Advanced Settings → Tag firing options**, choose **Once per page**. Trigger on **All Pages**.
4. Preview, then submit and publish.

## Single-page apps

The base pixel only sees real page loads. On each route change, send another page view with the new URL:

```js
_tfa.push({notify: 'event', name: 'page_view', 'item-url': window.location.href, id: <account_id>});
```

Taboola's sample, not run. Include the hash if your app routes by hash.

## No JavaScript allowed

Where scripts cannot run, Realize can generate an image-tag version of the base pixel and of event pixels: **Account Tracking Setup → Manually**, then the image pixel option below the script.

## Check it

- **Tracking** in Realize shows **Pixel – Active** once events arrive. It can take a few hours; Taboola's GTM guide says about 20 minutes. **No Recent Activity** means nothing for 48 hours, **No Activity** nothing for 7 days, **Waiting for Pixel** or **Not Installed** nothing ever.
- Realize's **Tracking Test Tool** and the Taboola Pixel Helper Chrome extension show events live.
- In the browser's network panel, filter for `tfa.js` (the script) and `unip?` (the events). The `en` parameter carries the event name.

Test with ad blockers off and cookies accepted. Taboola's testing guide warns that Safari and private windows block the third-party cookies it uses for matching.

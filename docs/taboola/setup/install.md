---
title: Install the pixel
summary: Put the base pixel, which sends page_view with your numeric account ID and loads tfa.js, on every page through a Shopify or WordPress plugin, Google Tag Manager or a script in the head.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/pixel-overview
    quotes:
      - "for Shopify stores)"
      - "for WooCommerce stores)"
      - "(For WordPress sites that are not running WooCommerce)"
      - "if you already have GTM installed)"
      - "are triggered when a given URL is loaded"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-the-base-pixel-manually
    quotes:
      - "//cdn.taboola.com/libtrc/unip/"
      - "Add the base pixel to the"
      - "</code> on the screen (<em>top, left</em>)"
      - "you must create conversions under your"
  - url: https://realize.com/help/en/articles/6248618-realize-tracking-set-up-overview
    quotes:
      - "click on the Account Tracking Setup button at the top right"
      - "it may take a few hours post install before this status is updated"
      - "Your pixel hasn't sent events for more than 7 consecutive days"
      - "Your pixel hasn’t sent events for more than 48 hours but less than 7 days"
      - "it means that either there is something wrong with the trigger or Realize has never received events from your pixel"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-the-base-pixel-via-realize
    quotes:
      - "will set up the relevant tag in"
      - "account with <strong>publish</strong> permissions"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-the-base-pixel-in-gtm
    quotes:
      - "template, unless instructed by"
      - "you still need to <em>publish</em> them"
  - url: https://realize.com/help/en/articles/8890419-implementing-the-taboola-pixel-using-google-tag-manager
    quotes:
      - "select Once per Page under the tag firing options"
      - "select All Pages for firing"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-the-base-pixel-to-an-spa
    quotes:
      - "Since this is not the case for an SPA (Single Page Application), additional work is required"
      - "make sure to incude the hash fragment"
  - url: https://developers.taboola.com/content.json#pixel/docs/taboola-image-pixel
    quotes:
      - "if you are unable to place Javascript tag across your sites"
      - "Remember it can only be an event based conversion"
  - url: https://developers.taboola.com/content.json#pixel/docs/verification-network-traffic
    quotes:
      - "box. Then <em>reload the page</em> to capture all traffic"
      - "unip?en=complete_registration..."
  - url: https://developers.taboola.com/content.json#pixel/docs/verification-chrome-extension
    quotes:
      - ">Chrome Web Store</a>"
  - url: https://developers.taboola.com/content.json#pixel/docs/testing-tool
    quotes:
      - "Disable all ad blockers for the page that you are testing"
      - "make sure to consent to cookies"
      - "Enter the URL of the page that you want to test"
      - "As each event is triggered, it will appear in the"
order: 1
---

The base pixel runs on every page, sends a `page_view` event and loads Taboola's script, `tfa.js`. It is enough for URL-based conversions;[^1] [other conversions](doc:taboola/setup/track-events) may need event calls too.

Start in Realize at [[fact:taboola#tracking_setup_path]] (the button is at the top right of **Tracking**)[^3] and pick one method:[^1]

| Your site | Method |
|---|---|
| Shopify | Taboola Pixel app |
| WooCommerce | Taboola Pixel for WooCommerce plugin |
| Other WordPress | Taboola Pixel plugin |
| Has Google Tag Manager | Taboola Pixel template |
| Anything else | Code by hand |

## Find the account ID

Select the account at the top left of Realize, open **Tracking** and copy the numeric ID at the top left. Use the account that will own the conversions. For network-wide conversions, select the network account instead.[^2] [Accounts and access](doc:taboola/admin/roles#what-a-network-shares) explains what that changes.

## Google Tag Manager

Realize can create the tag for you: choose **Google Tag Manager** in the setup screen and sign in with a Google account that has publish rights on the container.[^4] To do it yourself:

1. In **Templates → Search Gallery**, add **Taboola Pixel**. Leave the similar **E-Commerce Taboola** template alone unless Taboola tells you to use it.[^5]
2. Create a tag of that type, enter the account ID and choose **Base Pixel**.
3. Under **Advanced Settings**, set the firing option to **Once per Page**, and trigger it on **All Pages**.[^6]
4. Submit and publish. Saving alone changes nothing on the site.[^5]

## Paste it by hand

Put this in the `<head>` of every page and replace `<account_id>` in both places:[^2]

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

This is Taboola's published code; we have not run it. Realize has a copy with your ID filled in under **Account Tracking Setup → Manually**.[^2]

## Single-page apps

The base pixel sees only real page loads. On each route change, send another page view with the new address, including the hash if your routes use one:[^7]

```js
_tfa.push({notify: 'event', name: 'page_view', 'item-url': window.location.href, id: <account_id>});
```

Taboola's sample, not run by us.

## Where scripts are not allowed

Realize also generates an image tag: **Account Tracking Setup → Manually → Continue**, then the drop-down below the script. Image conversions work only for event-based rules.[^8]

## Check it

Turn off ad blockers and accept the cookie banner first.[^11]

- In Realize, open **Tracking → Conversions → Test Events**, enter the page's address and follow the link or QR code. Each event appears as it fires, with errors marked.[^11]
- In the browser's network panel, filter for `tfa.js` (the script) and `unip?` (the events). The event name is in the `en` parameter.[^9]
- The **Taboola Pixel Helper** Chrome extension lists the events on a page.[^10]
- **Tracking** in Realize shows a status, which can take a few hours to change. **Active** means events within 48 hours, **No Recent Activity** none for 48 hours, **No Activity** none for more than 7 days. **Waiting for Pixel** or **Not Installed** means Realize has never received one, or the trigger is wrong.[^3]
